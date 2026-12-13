import {
  FILE_PANEL_LIMITS as LIMITS,
  type TerminalFileEntry,
  type TerminalFileRead,
  type TerminalFileSave,
  type TerminalFilesView,
} from '@cyberstars/shared/terminal';
import { dockerExec } from '@cyberstars-framework/sandbox/docker';

// The file panel's work in the sandbox (#700): list the home folder, read a
// file, write one. Each runs as the student, like their commands, so a file
// they can't read or write stays that way. A path and a file's content reach
// the sandbox as data, an argument and stdin, never inside the script.

const HOME = '/home/student';
// Seconds a listing, a read or a write may take in the sandbox
const SECONDS = 3;

// A path as the listing gives it: from the home folder, every part a name
// (no `.`, `..` or empty part), no NUL. Anything else is refused before the
// sandbox sees it.
export function isPanelPath(path: string): boolean {
  if (!path || path.length > LIMITS.path || path.includes('\0')) return false;
  return path.split('/').every((part) => part !== '' && part !== '.' && part !== '..');
}

function run(containerId: string, script: string, args: string[], stdin?: string) {
  return dockerExec(
    [
      'exec',
      '-i',
      containerId,
      'timeout',
      '-s',
      'KILL',
      String(SECONDS),
      'bash',
      '-c',
      script,
      'bash',
      ...args,
    ],
    (SECONDS + 2) * 1000,
    stdin ?? '',
  );
}

// One record per entry, NUL after each: its type, size:mtime and path. A
// `.git` folder is pruned, its insides too; one more than the limit says
// whether the list was cut.
const LIST_SCRIPT = `cd ${HOME} && find . -mindepth 1 -name .git -prune -o -printf '%y %s:%T@ %P\\0' 2>/dev/null | head -z -n ${LIMITS.entries + 1}`;

const KINDS: Record<string, TerminalFileEntry['kind']> = { f: 'file', d: 'folder', l: 'link' };

export async function listFiles(containerId: string): Promise<TerminalFilesView> {
  let raw: string;
  try {
    raw = await run(containerId, LIST_SCRIPT, []);
  } catch {
    return { kind: 'unreadable' };
  }
  const records = raw.split('\0').filter(Boolean);
  const entries: TerminalFileEntry[] = [];
  let cut = records.length > LIMITS.entries;
  for (const record of records.slice(0, LIMITS.entries)) {
    const m = /^(\w) (\d+:[\d.]+) ([^]+)$/.exec(record);
    if (!m) continue;
    // A path past the limit couldn't be opened, so it isn't listed either
    if (m[3].length > LIMITS.path) {
      cut = true;
      continue;
    }
    entries.push({ path: m[3], kind: KINDS[m[1]] ?? 'other', version: m[2] });
  }
  return cut ? { kind: 'files', entries, cut } : { kind: 'files', entries };
}

// $1 is the path. `realpath -m` names the file with every link followed: a
// path that changes on the way (a link anywhere in it) is refused, so the
// panel opens only what it lists and never leaves the home folder.
const RESOLVE = `p=${HOME}/$1; [ "$(realpath -m -- "$p")" = "$p" ] || { echo cannotOpen; exit 0; }`;
const VERSION = `find "$p" -maxdepth 0 -printf '%s:%T@'`;

const READ_SCRIPT = [
  RESOLVE,
  `[ -e "$p" ] || { echo gone; exit 0; }`,
  `[ -f "$p" ] && [ -r "$p" ] || { echo cannotOpen; exit 0; }`,
  `v=$(${VERSION})`,
  `[ "\${v%%:*}" -gt ${LIMITS.fileBytes} ] && { echo tooBig; exit 0; }`,
  // The size was checked a moment ago; the read stops past it anyway
  `echo "text $v"; head -c ${LIMITS.fileBytes + 1} -- "$p" | base64 -w0`,
].join('\n');

export async function readFile(containerId: string, path: string): Promise<TerminalFileRead> {
  if (!isPanelPath(path)) return { kind: 'cannotOpen' };
  let raw: string;
  try {
    raw = await run(containerId, READ_SCRIPT, [path]);
  } catch {
    return { kind: 'cannotOpen' };
  }
  const nl = raw.indexOf('\n');
  const head = nl < 0 ? raw : raw.slice(0, nl);
  if (head === 'gone' || head === 'tooBig' || head === 'cannotOpen') return { kind: head };
  const m = /^text (\d+:[\d.]+)$/.exec(head);
  if (!m) return { kind: 'cannotOpen' };
  const bytes = Buffer.from(nl < 0 ? '' : raw.slice(nl + 1), 'base64');
  if (bytes.length > LIMITS.fileBytes) return { kind: 'tooBig' };
  // A NUL, or bytes that aren't UTF-8, make it a file the editor can't show
  // as it is, and saving it back would change it
  if (bytes.includes(0)) return { kind: 'binary' };
  try {
    // A byte order mark stays in the text, so a save writes it back
    const content = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
    return { kind: 'text', content, version: m[1] };
  } catch {
    return { kind: 'binary' };
  }
}

// $1 the path, $2 the version the editor started from ('' for a file that
// shouldn't be there), $3 the new content's size; the content on stdin. The
// file is written in place, `cat >` as the student, so it keeps its mode (a
// script stays runnable) and its links, and a file they made read-only is
// refused as it would be in the terminal. The room is checked first, since a
// write that runs out of it would leave the file cut short.
const WRITE_SCRIPT = [
  RESOLVE,
  `[ -e "$p" ] && [ ! -f "$p" ] && { echo cannotOpen; exit 0; }`,
  `[ -d "\${p%/*}" ] || { echo gone; exit 0; }`,
  `[ "$(${VERSION} 2>/dev/null)" = "$2" ] || { echo changed; exit 0; }`,
  `old=$(stat -c %s -- "$p" 2>/dev/null || echo 0)`,
  `room=$(df --output=avail -B1 -- "\${p%/*}" | tail -n 1)`,
  `[ -z "$room" ] || [ $((room + old)) -ge "$3" ] || { echo full; exit 0; }`,
  `if ! err=$(cat 2>&1 > "$p"); then`,
  `  case $err in *'No space'*) echo full ;; *'Permission denied'*) echo readOnly ;; *) echo failed ;; esac`,
  `  exit 0`,
  `fi`,
  `echo "saved $(${VERSION})"`,
].join('\n');

export type WriteResult =
  | { saved: true; version: string }
  | Extract<TerminalFileSave, { saved: false }>;

export async function writeFile(
  containerId: string,
  path: string,
  content: string,
  expected: string | null,
): Promise<WriteResult> {
  if (!isPanelPath(path)) return { saved: false, reason: 'cannotOpen' };
  const size = Buffer.byteLength(content, 'utf8');
  if (size > LIMITS.fileBytes) return { saved: false, reason: 'tooBig' };
  let raw: string;
  try {
    raw = await run(containerId, WRITE_SCRIPT, [path, expected ?? '', String(size)], content);
  } catch {
    return { saved: false, reason: 'failed' };
  }
  const m = /^saved (\d+:[\d.]+)$/.exec(raw);
  if (m) return { saved: true, version: m[1] };
  const reasons = ['changed', 'gone', 'cannotOpen', 'readOnly', 'full', 'failed'] as const;
  const reason = reasons.find((r) => r === raw);
  return { saved: false, reason: reason ?? 'failed' };
}
