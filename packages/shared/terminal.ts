// Shared types for the Linux (terminal) course.

interface TerminalFile {
  path: string;
  content: string;
}

// A program that runs in the sandbox from the start, for the process lessons:
// `cmd` is what ps shows, `memoryMb` how much memory it holds, and a
// `stubborn` one ignores a polite stop, so only a forced kill ends it.
interface TerminalProcess {
  cmd: string;
  memoryMb?: number;
  stubborn?: boolean;
}

// The starting filesystem materialised into a fresh sandbox container.
export interface TerminalSetup {
  cwd: string;
  files: TerminalFile[];
  dirs: string[];
  processes?: TerminalProcess[];
  // Shell commands run once as the session starts, after the files are in
  // place, in `cwd`, as the student, with a fixed author and date for git:
  // a lesson's prepared repository. They are not the student's: never in the
  // session's history, nor seen by the judge's command rules
  commands?: string[];
  intro?: string;
  // A file panel beside the terminal, whose files open in an editor (#700).
  // Off by default: a list of the files would give away the lessons that ask
  // the student to find them with `ls -a` or `find`
  filePanel?: boolean;
}

// A playground in a lesson's text: a sandbox of its own, with its own
// prepared files, to try a command on before the mission, never judged. A
// lesson's playgrounds sit beside it in `<slug>-play.json`, one setup per
// name, shared by every language (the Git course's repositories are English
// everywhere). The name is what the lesson's ```playground fence holds.
export const PLAYGROUND_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const PLAYGROUND_NAME_MAX = 40;
export type PlaygroundSetups = Record<string, TerminalSetup>;

export interface TerminalSessionInfo {
  sessionId: string;
  cwd: string;
  intro?: string;
  // The home folder's files as the session starts, when it has a file panel
  files?: TerminalFilesView;
}

// ---------------------------------------------------------------------------
// The file panel (#700): the files of the sandbox's home folder, listed after
// every command and save, and a text file opened in an editor and saved back.
// A save is not a command: it never enters the session's history.
// ---------------------------------------------------------------------------

export const FILE_PANEL_LIMITS = {
  // Entries listed; the rest are left out and `cut` says so
  entries: 500,
  // Characters of a path from the home folder; a longer one isn't listed and
  // can't be opened
  path: 255,
  // Bytes of a file that opens in the editor, and of one saved
  fileBytes: 100 * 1024,
} as const;

export interface TerminalFileEntry {
  // From the home folder, `/` between folders
  path: string;
  // A link is listed but not opened; `other` is a pipe or a socket
  kind: 'file' | 'folder' | 'link' | 'other';
  // Its size and when it last changed: a different one means the file did
  version: string;
}

// `unreadable`: listing failed or took too long. The `.git` folders are never
// listed; other hidden files are
export type TerminalFilesView =
  | { kind: 'files'; entries: TerminalFileEntry[]; cut?: boolean }
  | { kind: 'unreadable' };

// A file opened: its text and version, or why it can't be. `gone`: there is
// no such file; `cannotOpen`: a folder, a link, a file the student can't read
// or a path the panel never lists
export type TerminalFileRead =
  | { kind: 'text'; content: string; version: string }
  | { kind: 'tooBig' | 'binary' | 'gone' | 'cannotOpen' };

// A save: the file's new version and, as after a command, the home folder's
// files and whether a project kept its files; or
// why it wasn't saved. `changed`: the file isn't the version the editor
// started from (a command changed or removed it); `gone`: its folder isn't
// there any more; `readOnly`: the student took away the right to write it;
// `full`: the home folder has no room for it
export type TerminalFileSave =
  | {
      saved: true;
      version: string;
      files: TerminalFilesView;
      notKept?: TerminalExecResult['notKept'];
    }
  | {
      saved: false;
      reason: 'changed' | 'gone' | 'cannotOpen' | 'readOnly' | 'full' | 'tooBig' | 'failed';
    };

// ---------------------------------------------------------------------------
// The Git course's picture of the repository the student is in, read in the
// sandbox after every command, for the tutor. It all comes from the student's repository, so
// names, messages and paths are shown as text only, and the server cuts them
// and their number (GIT_VIEW_LIMITS).
// ---------------------------------------------------------------------------

export const GIT_VIEW_LIMITS = {
  commits: 200,
  // The remote's picture is the smaller one
  remoteCommits: 100,
  labels: 100,
  files: 50,
  // Characters of a branch, tag or remote name, a message's first line, a path
  name: 60,
  subject: 72,
  path: 120,
} as const;

export interface GitCommit {
  id: string;
  parents: string[];
  // The first line of its message
  subject: string;
}

// A branch, a tag, or a remote branch (`origin/main`), on its commit
export interface GitLabel {
  name: string;
  kind: 'branch' | 'tag' | 'remote';
  commit: string;
}

export interface GitFile {
  path: string;
  change: 'added' | 'modified' | 'deleted' | 'renamed' | 'typechange' | 'untracked' | 'conflict';
}

// A file Git looks after. `pushed`: its last committed version is on the
// remote too; left out when the repository has no remote.
export interface GitTrackedFile {
  path: string;
  pushed?: boolean;
}

export interface GitRepo {
  kind: 'repo';
  // `branch` unless HEAD is detached; no `commit` before the first one
  head: { branch?: string; commit?: string };
  // Newest first, every parent after its children
  commits: GitCommit[];
  labels: GitLabel[];
  // The three places of a change: none of them for a repository without a
  // working folder (the student is in .git or in a bare one)
  staged: GitFile[];
  changed: GitFile[];
  // Every file Git looks after, changed or not
  tracked?: GitTrackedFile[];
  // The repository's folder from the home folder ('' for the home folder
  // itself), which its files' paths start at; left out when it is elsewhere
  root?: string;
  stashes: number;
  // What the remote itself holds (`origin`, or else the first one), when it
  // is a folder the sandbox can read
  remote?: { name: string; commits: GitCommit[]; labels: GitLabel[]; cut?: boolean };
  // What the limits left out
  cut?: { commits?: boolean; labels?: boolean; files?: boolean };
}

// `none`: the folder isn't in a repository; `unreadable`: reading it failed or
// took too long
export type GitRepoView = { kind: 'none' } | { kind: 'unreadable' } | GitRepo;

// A signed-in student's Linux project keeps its files after every command, up
// to this much gzipped
export const MAX_KEPT_FILES_BYTES = 512 * 1024;

// How long a typed command may run before it is stopped
export const COMMAND_SECONDS = 5;

export interface TerminalExecResult {
  // What the command printed, up to where it was stopped if it was
  output: string;
  cwd: string;
  // Why the command didn't run to its end: past `COMMAND_SECONDS`, printed
  // more than a command may, its shell was killed (out of memory, most often),
  // or the sandbox couldn't run it
  stopped?: 'time' | 'output' | 'killed' | 'failed';
  // A signed-in student's Linux project couldn't keep its files after this
  // command: past the size kept, a file the student can't read, a newer
  // session of the project (another tab) keeping them, or the save failed
  notKept?: 'tooBig' | 'unreadable' | 'elsewhere' | 'failed';
  // The home folder's files after the command, when it has a file panel
  files?: TerminalFilesView;
}

// ---------------------------------------------------------------------------
// Terminal (Linux) judge: validates sandbox STATE, not stdout. A lesson opts
// in by shipping a <slug>-tests.json next to its markdown (server-side only).
// See "Terminal judge" in CLAUDE.md.
// ---------------------------------------------------------------------------

/**
 * A state check runs in the live session container; a `cwd_is` check runs on
 * the server against the session's tracked cwd, a `printed` check against
 * what the session's commands printed, and a `script` check runs the student's
 * script on each of its cases, a run apart (terminal-script.service). All are junk-tolerant (assert presence
 * of the target state, not absence of exploration artifacts) except
 * `path_absent`, which is for explicit delete missions.
 */
export type TerminalCheck = (
  | { kind: 'file_exists' | 'dir_exists' | 'path_exists' | 'path_absent'; path: string }
  | { kind: 'files_equal' | 'dirs_equal'; a: string; b: string }
  | { kind: 'file_contains'; path: string; text: string }
  | { kind: 'file_mode'; path: string; mode: string }
  | { kind: 'command_output'; cmd: string; expected: string }
  | { kind: 'cwd_is'; path: string }
  | {
      kind: 'printed';
      // The command that must have printed it, so `echo` with the same words
      // doesn't pass
      by: TerminalCommandRule;
      expected: string;
      // exact (default): the same lines, each trimmed at both ends, empty
      // lines at the end ignored. contains: every line of `expected` is among
      // the printed lines. The two others take a line that ends with the
      // expected one, after a `/` or a space, so the path a student typed
      // (`./logs/a.log`, `~/halvenor/logs/a.log`) or the columns before a
      // name (`ls -l`, `ps`) don't matter: paths, as many lines as
      // `expected`, in any order, each ending with one of its lines (`find`,
      // `grep -r`); ends, every line of `expected` ends one of the printed
      // ones
      match?: 'exact' | 'contains' | 'paths' | 'ends';
    }
  | {
      kind: 'script';
      // The student's script, run with `bash`, so it needs no `chmod +x`
      path: string;
      cases: TerminalScriptCase[];
    }
) & {
  // What the student reads for it, in the spec's language, in place of the
  // kind's own words: a Git lesson's probes say nothing a student can read
  // ("The result is what the mission asks for") without one
  label?: string;
};

// One run of a `script` check (#711): the judge writes `files` into a folder
// of its own, runs the script there with `args` and `stdin`, and compares
// what it printed on stdout (as `printed` does with `exact`; stderr isn't
// read) and its exit status with `expected` and `exit` (0 by default). The
// student only ever sees `name`
export interface TerminalScriptCase {
  name: string;
  files?: TerminalFile[];
  args?: string[];
  stdin?: string;
  expected: string;
  exit?: number;
}

// A `script` check runs the student's code once per case, each run in the
// sandbox apart, so a spec keeps few and small
export const SCRIPT_CHECK_LIMITS = {
  cases: 8,
  name: 80,
  files: 20,
  args: 20,
  // Bytes of a case's files and stdin together
  bytes: 64 * 1024,
} as const;

/**
 * Command-trace rule matched against session.history: `name` matches a command
 * used as a word; `pattern` is a raw regex on a history line (pin the args).
 * With both, the pattern decides and `name` is the command the student is told
 * to use: needed when the pattern doesn't open with that command.
 */
export interface TerminalCommandRule {
  kind: 'command';
  name?: string;
  pattern?: string;
}

export interface TerminalTestsSpec {
  checks?: TerminalCheck[];
  requires?: TerminalCommandRule[];
  forbids?: TerminalCommandRule[];
}

export interface TerminalCheckResult {
  passed: boolean;
  /** i18n key, e.g. 'terminalTests.check.file_exists' or 'terminalTests.require.command'. */
  messageKey: string;
  /** Interpolation params for the message (paths, command name/pattern). */
  params?: Record<string, string>;
}

export interface TerminalTestResult {
  status: 'passed' | 'failed';
  checks: TerminalCheckResult[];
}
