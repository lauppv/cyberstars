import crypto from 'crypto';
import { dockerExec, dockerRun } from '@cyberstars-framework/sandbox/docker';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import type { TerminalScriptCase } from '@cyberstars/shared/terminal';
import { killLeftoversBut, type SessionView } from './terminal-session.service.js';
import { sandbox } from './sandbox.js';

// The terminal judge's `script` check (#711): it runs the student's script
// itself, on inputs the page never shows them (the script runs as the
// student, so it could copy them into the home folder; a student who can
// write that can write the tool). Each case is a run of its own in the
// sandbox, never inside the batch of state probes, and what the run printed
// and how it ended come back to the server, which alone decides the verdict
// (terminal-tests.service). Everything here runs as the student.

const HOME = '/home/student';
// As long as a typed command may run (COMMAND_SECONDS in shared/terminal.ts)
const CASE_SECONDS = 5;
// What a case needs besides its run: writing its files, stopping what the
// script left running and removing its folder. With less of the check's time
// left than this and a second, a case isn't started, and fails
const CASE_SPARE_MS = 500;
// Seconds the judge's own steps in the sandbox may take
const STEP_MS = 5_000;
// The status of a run `timeout` killed: 128 + SIGKILL
const KILLED = 137;
// Like a typed command's output: past it the run fails
const OUTPUT_MAX = 1024 * 1024;

// What one case's run printed on stdout and its exit status; null when it
// gave no answer to judge (out of time, or past the output limit)
export type ScriptRun = { stdout: string; status: number } | null;

const failed = () => new AppError(500, 'Could not check your work, please try again');

// $1 the case's folder, made new; its files on stdin, a line each: the path
// and the content, both in base64, so neither is ever read as a command
const WRITE_CASE = [
  'mkdir -m 700 -- "$1" && cd -- "$1" || exit 1',
  'while read -r p c; do',
  '  p=$(printf %s "$p" | base64 -d) || exit 1',
  '  case $p in */*) mkdir -p -- "${p%/*}" || exit 1 ;; esac',
  '  printf %s "$c" | base64 -d > "$p" || exit 1',
  'done',
].join('\n');

// The script runs with bash, by its path from the home folder, in the case's
// folder; `timeout` kills it, and its stderr goes nowhere, so anything on the
// exec's own stderr is docker's. Its stdout goes to a file beside the folder,
// read once it ended: a job it left running holds that file, not the exec's
// stdout, which docker would wait on. The exec prints the file's size on a
// line first, then the file only when it is within the limit
const RUN_CASE = [
  'o="$PWD.out"',
  'timeout -s KILL "$0" bash "$@" > "$o" 2>/dev/null',
  's=$?',
  'n=$(wc -c < "$o") || exit 1',
  'echo "$n"',
  `[ "$n" -gt ${OUTPUT_MAX} ] || cat -- "$o" || exit 1`,
  'exit $s',
].join('\n');

// What the script left in the folder may be made unreadable; the links in it
// aren't followed
const REMOVE_CASE =
  'chmod -R u+rwx -- "$1" 2>/dev/null; rm -rf -- "$1" "$1.out" && ! test -e "$1" && ! test -e "$1.out"';

const b64 = (text: string) => Buffer.from(text, 'utf8').toString('base64');

// Runs every case of the session's `script` checks, in order, while holding a
// sandbox slot like a typed command. Each check's runs come back in its
// cases' order. `budgetMs` is the time they may take together, counted once
// the slot is held, so a busy server never fails a student's case.
export async function runScripts(
  session: SessionView,
  scripts: { path: string; cases: TerminalScriptCase[] }[],
  budgetMs: number,
): Promise<ScriptRun[][]> {
  const release = await sandbox.acquireSlot();
  try {
    const deadline = Date.now() + budgetMs;
    const runs: ScriptRun[][] = [];
    for (const { path, cases } of scripts) {
      const own: ScriptRun[] = [];
      for (const scriptCase of cases) {
        own.push(await runCase(session, path, scriptCase, deadline - Date.now()));
      }
      runs.push(own);
    }
    return runs;
  } finally {
    release();
  }
}

async function runCase(
  session: SessionView,
  path: string,
  scriptCase: TerminalScriptCase,
  leftMs: number,
): Promise<ScriptRun> {
  const ms = Math.min(CASE_SECONDS * 1000, leftMs - CASE_SPARE_MS);
  if (ms < 1000) return null;
  const { containerId } = session;
  const dir = `/tmp/.case-${crypto.randomBytes(8).toString('hex')}`;
  let run: ScriptRun = null;
  let error: unknown = null;
  try {
    run = await writeAndRun(containerId, dir, path, scriptCase, ms);
  } catch (err) {
    error = err;
  }
  // Whatever the script started is stopped before its folder goes, so
  // nothing writes there again, and nothing of it runs beside the next case
  try {
    await killLeftoversBut(containerId, session.keep);
    await dockerExec(['exec', containerId, 'sh', '-c', REMOVE_CASE, 'sh', dir], STEP_MS);
  } catch {
    throw failed();
  }
  if (error) throw error;
  return run;
}

async function writeAndRun(
  containerId: string,
  dir: string,
  path: string,
  scriptCase: TerminalScriptCase,
  ms: number,
): Promise<ScriptRun> {
  const records = (scriptCase.files ?? [])
    .map((file) => `${b64(file.path)} ${b64(file.content)}\n`)
    .join('');
  try {
    await dockerExec(
      ['exec', '-i', containerId, 'bash', '-c', WRITE_CASE, 'bash', dir],
      STEP_MS,
      records,
    );
  } catch {
    throw failed();
  }
  const script = path.startsWith('/') ? path : `${HOME}/${path}`;
  let answer: { stdout: string; stderr: string; status: number };
  try {
    answer = await dockerRun(
      [
        'exec',
        '-i',
        '-w',
        dir,
        containerId,
        'sh',
        '-c',
        RUN_CASE,
        (ms / 1000).toFixed(1),
        script,
        ...(scriptCase.args ?? []),
      ],
      ms + 2_000,
      scriptCase.stdin ?? '',
      OUTPUT_MAX + 64,
    );
  } catch {
    // `timeout` ends the script in time and the output is read only within
    // its limit, so this is docker failing to start, or too slow
    throw failed();
  }
  // The script's own stderr goes nowhere, so this is docker failing
  if (answer.stderr.trim()) throw failed();
  // Killed: `timeout` stopped it at the limit, or the script sent a KILL to
  // itself or to everything of the student's, the exec's own shell too
  if (answer.status === KILLED) return null;
  const newline = answer.stdout.indexOf('\n');
  const size = Number(answer.stdout.slice(0, newline));
  if (newline < 0 || !Number.isInteger(size)) throw failed();
  if (size > OUTPUT_MAX) return null;
  return { stdout: answer.stdout.slice(newline + 1), status: answer.status };
}
