import type { Node } from 'web-tree-sitter';
import { dockerExec, dockerRun, EMPTY_WORK } from '@cyberstars-framework/sandbox/docker';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { parseC } from './c-analysis.js';
import { sandbox } from './sandbox.js';
import { inLine } from './run-waits.js';
import { withContainer } from './lesson-tests.service.js';
import { EMBEDDED_LANGUAGE } from '../runtimes/registry.js';
import type { BuildError, BuildResult } from '@cyberstars/shared/embeddedBuild';

// Builds a student's sketch for the Embedded Programming course (#750): the
// owner's container in the embedded sandbox compiles it with avr-gcc against
// the Arduino core (runtimes/embedded-sandbox), and the hex file goes back to
// the browser, whose emulated chip runs it.

// The name the compiler gives the student's text in its messages
const SKETCH = 'sketch.ino';

// What an Uno's bootloader leaves for a program, and the chip's memory
// (build-sketch.sh holds the same two numbers)
const FLASH_MAX = 32256;
const RAM_MAX = 2048;

// A build takes well under a second (26-78 ms measured), so past this the
// compiler is stuck on something and the container goes
const BUILD_TIMEOUT_MS = 15_000;
const WRITE_TIMEOUT_MS = 10_000;

// Room for the messages of a sketch with many mistakes, and no more
const MAX_ERRORS = 20;

// The function a declarator names, past the `*`s of a returned pointer
function functionDeclarator(declarator: Node): Node | null {
  let node: Node | null = declarator;
  while (node?.type === 'pointer_declarator') node = node.childForFieldName('declarator');
  return node?.type === 'function_declarator' ? node : null;
}

// A top-level function's prototype: its definition up to the body. The
// declarator keeps its own line breaks, so a `//` comment between two
// parameters still ends at its line.
function prototypeOf(fn: Node): string | null {
  const body = fn.childForFieldName('body');
  const declarator = fn.childForFieldName('declarator');
  if (!body || !declarator) return null;
  const head = fn.children.filter(
    (child): child is Node => !!child && child.id !== body.id && child.type !== 'comment',
  );
  // Only a plain function gets one. C's grammar also reads C++ it doesn't
  // know as a function: a namespace, a class with a base, a method defined
  // as `Motor::go`, a reference parameter, a template. Their heads come out
  // with no function declarator or with a mistake in them, and they get no
  // prototype: the compiler has its say on them
  if (!functionDeclarator(declarator) || head.some((child) => child.hasError)) return null;
  return `${head.map((child) => child.text).join(' ')};`;
}

// The sketch the way the Arduino IDE takes it, made into C++ the compiler
// takes: `#include <Arduino.h>` on top, and a prototype of every function
// above the first one, so a function may be called above where it's defined.
// `#line` keeps the compiler's line numbers those of the student's text: a
// mistake in a prototype points at the function it came from.
export async function prepareSketch(code: string): Promise<string> {
  const root = await parseC(code);
  const lines = code.split('\n');
  const functions = root.children.filter(
    (node): node is Node => node?.type === 'function_definition',
  );
  const prototypes = functions
    .map((fn) => ({ fn, row: fn.startPosition.row, text: prototypeOf(fn) }))
    .filter((p): p is { fn: Node; row: number; text: string } => p.text !== null);

  // The prototypes go above the first function that starts its line, below
  // the #defines, types and classes written above it, which they may need
  const first = prototypes
    .map((p) => p.fn)
    .find((fn) => /^\s*$/.test(lines[fn.startPosition.row].slice(0, fn.startPosition.column)));
  const out = ['#include <Arduino.h>', `#line 1 "${SKETCH}"`];
  if (!first || prototypes.length === 0) return [...out, code].join('\n');

  const at = first.startPosition.row;
  return [
    ...out,
    ...lines.slice(0, at),
    ...prototypes.flatMap((p) => [`#line ${p.row + 1} "${SKETCH}"`, p.text]),
    `#line ${at + 1} "${SKETCH}"`,
    ...lines.slice(at),
  ].join('\n');
}

// gcc's "file:line:column: error: message", the file being the sketch or
// anything it included
const COMPILER_ERROR = /^(.+?):(\d+):(\d+): (?:fatal )?error: (.*)$/;
// "In file included from sketch.ino:3:0:" ahead of the errors in that file,
// "                 from sketch.ino:3:" when it came through other files
const INCLUDED_FROM = /^(?:In file included from|\s+from) (.+?):(\d+)/;
// The sketch's line behind an error gcc places in a header: where the sketch
// used the header's macro, or its template
const USED_AT = /^sketch\.ino:(\d+):(\d+):\s+(?:note:\s+)?(?:in expansion of macro|required from)/;
// The linker's "...: undefined reference to `name'"
const UNDEFINED = /undefined reference to `([^']+)'/;
// The linker's word for a program past the chip's flash or memory
const OVER_FLASH = /region `text' overflowed|not within region `text'/;
const OVER_RAM = /region `data' overflowed|not within region `data'/;

function sizeMessage(flash: number | null, ram: number | null): BuildError[] {
  const errors: BuildError[] = [];
  if (flash === null || flash > FLASH_MAX) {
    errors.push({
      message:
        flash === null
          ? `The program is too big for the chip, which holds ${FLASH_MAX} bytes of program`
          : `The program is ${flash} bytes, and the chip holds ${FLASH_MAX}`,
    });
  }
  if (ram !== null && ram > RAM_MAX) {
    errors.push({
      message: `The variables take ${ram} bytes of memory, and the chip has ${RAM_MAX}`,
    });
  }
  return errors;
}

// The compiler's and the linker's messages as the student may see them:
// errors only, on the lines of their own text. Nothing names a path of the
// sandbox, and no error quotes a file the sketch included. That keeps such a
// file out of the errors only: one that compiles, inside an array's braces
// say, ends up in the hex like the rest of the program, so the image holds
// nothing a student may not read.
export function parseBuildErrors(stderr: string): BuildError[] {
  const errors: BuildError[] = [];
  const seen = new Set<string>();
  const add = (error: BuildError) => {
    const key = `${error.line}:${error.column}:${error.message}`;
    if (seen.has(key)) return;
    seen.add(key);
    errors.push(error);
  };

  const size = /^SIZE (\d+) (\d+)$/m.exec(stderr);
  if (size) return sizeMessage(Number(size[1]), Number(size[2]));

  // The sketch's line the current file's include chain goes back to
  let includedAt: number | null = null;
  // An error in a file the sketch included: a header of the core complaining
  // about how the sketch used it, or some other file. It waits for the notes
  // under it, which may name the sketch's line that used the header
  let inHeader = false;
  const endHeaderError = () => {
    if (!inHeader) return;
    inHeader = false;
    add(
      includedAt === null
        ? { message: 'A file the sketch includes does not compile' }
        : { line: includedAt, message: 'The file included here does not compile' },
    );
  };

  for (const line of stderr.split('\n')) {
    const included = INCLUDED_FROM.exec(line);
    if (included) {
      // A new chain is a new file, which the last one's line is not for
      if (line.startsWith('In file')) {
        endHeaderError();
        includedAt = null;
      }
      if (included[1] === SKETCH) includedAt = Number(included[2]);
      continue;
    }
    const usedAt = USED_AT.exec(line);
    if (usedAt) {
      if (inHeader) {
        inHeader = false;
        add({
          line: Number(usedAt[1]),
          column: Number(usedAt[2]),
          message: 'This line does not compile',
        });
      }
      continue;
    }
    const compiler = COMPILER_ERROR.exec(line);
    if (compiler) {
      endHeaderError();
      const [, file, row, column, message] = compiler;
      if (file === SKETCH) {
        add({ line: Number(row), column: Number(column), message });
        includedAt = null;
      } else {
        inHeader = true;
      }
      continue;
    }
    if (OVER_FLASH.test(line)) {
      for (const e of sizeMessage(null, null)) add(e);
      continue;
    }
    if (OVER_RAM.test(line)) {
      add({ message: `The variables take more memory than the chip has (${RAM_MAX} bytes)` });
      continue;
    }
    const undefinedRef = UNDEFINED.exec(line);
    if (undefinedRef) {
      const name = undefinedRef[1].replace(/\(.*$/, '');
      add({
        message:
          name === 'setup' || name === 'loop'
            ? `The sketch needs a ${name}() function`
            : `${name} is used but never defined`,
      });
    }
  }
  endHeaderError();
  if (errors.length === 0) add({ message: 'The sketch did not build' });
  return errors.slice(0, MAX_ERRORS);
}

// Compiles a sketch `prepareSketch` made, in a container of the embedded
// sandbox the caller holds: the hex, or the errors the student may see. The
// judge (embedded-tests.ts) builds this way too, in the container it runs in.
export async function compileIn(containerId: string, source: string): Promise<BuildResult> {
  // Nothing of an earlier run stays for the compiler to find
  await dockerExec(
    ['exec', '-i', containerId, 'sh', '-c', `${EMPTY_WORK} && cat > /work/sketch.cpp`],
    WRITE_TIMEOUT_MS,
    source,
  );
  const { stdout, stderr, status } = await dockerRun(
    ['exec', containerId, 'build-sketch'],
    BUILD_TIMEOUT_MS,
  );
  if (status === 0 && stdout.startsWith(':')) return { hex: stdout };
  if (status === 1 || status === 2) return { errors: parseBuildErrors(stderr) };
  throw new Error(`build-sketch exited with ${status}: ${stderr.slice(0, 200)}`);
}

// Builds `code` in the owner's container. It counts as a code run, since
// the program then runs in the browser: the editor's limits and a guest's
// budget (startCodeRun), the same line for a busy sandbox, one run at a time
// per owner. A guest is one without an account, `guestIp` their network. A
// sketch that doesn't compile is an answer, not a failure.
export async function buildSketch(
  ownerKey: string,
  code: string,
  isGuest: boolean,
  guestIp: string | undefined,
  waitKey: string | null,
  // Hears how long it waited and compiled once it built, or didn't compile
  onTimes?: (times: { waitMs: number; compileMs: number }) => void,
): Promise<BuildResult> {
  const askedAt = performance.now();
  // Loaded here, not at the top: ws-run.ts needs the app's config and its
  // database settings, which the judge's check-tests in CI runs without
  const { startCodeRun } = await import('./ws-run.js');
  // Refused at once rather than after waiting in line for a slot
  if (sandbox.isRunning(ownerKey)) throw new AppError(409, 'A run is already in progress');
  const gate = startCodeRun(ownerKey, isGuest, guestIp);
  if (!gate.ok) throw new AppError(429, gate.message);
  try {
    const source = await prepareSketch(code);
    const releaseSandbox = await inLine(waitKey, (onWait) => sandbox.acquireSlot({ onWait }));
    try {
      return await withContainer(
        ownerKey,
        EMBEDDED_LANGUAGE,
        guestIp,
        async (containerId) => {
          const readyAt = performance.now();
          const built = await compileIn(containerId, source);
          onTimes?.({ waitMs: readyAt - askedAt, compileMs: performance.now() - readyAt });
          return built;
        },
        'The build failed, please try again',
      );
    } finally {
      releaseSandbox();
    }
  } finally {
    gate.end();
  }
}
