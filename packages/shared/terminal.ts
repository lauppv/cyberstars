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
}

export interface TerminalSessionInfo {
  sessionId: string;
  cwd: string;
  intro?: string;
}

// A signed-in student's Linux project keeps its files after every command, up
// to this much gzipped
export const MAX_KEPT_FILES_BYTES = 512 * 1024;

export interface TerminalExecResult {
  output: string;
  cwd: string;
  // A signed-in student's Linux project couldn't keep its files after this
  // command: past the size kept, a file the student can't read, a newer
  // session of the project (another tab) keeping them, or the save failed
  notKept?: 'tooBig' | 'unreadable' | 'elsewhere' | 'failed';
}

// ---------------------------------------------------------------------------
// Terminal (Linux) judge: validates sandbox STATE, not stdout. A lesson opts
// in by shipping a <slug>-tests.json next to its markdown (server-side only).
// See "Terminal judge" in CLAUDE.md.
// ---------------------------------------------------------------------------

/**
 * A state check runs in the live session container; a `cwd_is` check runs on
 * the server against the session's tracked cwd, and a `printed` check against
 * what the session's commands printed. All are junk-tolerant (assert presence
 * of the target state, not absence of exploration artifacts) except
 * `path_absent`, which is for explicit delete missions.
 */
export type TerminalCheck =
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
      // the printed lines
      match?: 'exact' | 'contains';
    };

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
