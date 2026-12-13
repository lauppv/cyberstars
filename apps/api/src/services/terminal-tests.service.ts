import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { contentDir } from './paths.js';
import { dockerExec } from '@cyberstars-framework/sandbox/docker';
import { judgeSession, type SessionView } from './terminal-session.service.js';
import { runScripts, type ScriptRun } from './terminal-script.service.js';
import { isPanelPath } from './terminal-files.js';
import { compareOutputs } from './lesson-tests.service.js';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { findProject } from '@cyberstars/shared/projects';
import { PROJECTS_DIR } from '@cyberstars/content/paths';
import {
  SCRIPT_CHECK_LIMITS as SCRIPT_LIMITS,
  type TerminalCheck,
  type TerminalCheckResult,
  type TerminalCommandRule,
  type TerminalScriptCase,
  type TerminalTestResult,
  type TerminalTestsSpec,
} from '@cyberstars/shared/terminal';

// Server-side judge for Linux/terminal lessons. Unlike the code judge (stdin →
// stdout program + oracle), this validates the sandbox STATE: it runs assertion
// probes against the student's live session container (one docker exec) plus
// command-trace requires/forbids against session.history. See "Terminal
// judge" in CLAUDE.md.

const HOME = '/home/student';
const CHECK_TIMEOUT_MS = 12_000;

// The `git` a check's probe runs: a Git lesson's checks read the student's
// repository, whose settings are the student's too. Some of them name a
// program git would run, and a program of theirs running among the probes
// could read the rest of the script, secrets and all. So the probes' git
// turns off every setting that runs one on a read: the file monitor
// (core.fsmonitor), signatures (log.showSignature and the gpg programs), hooks,
// a pager and any transport. Diff drivers and clean filters can't be turned
// off by name, so the probes stick to the commands that never run them
// (`git-lessons.test.ts` keeps them to that list). Locks are left alone, so a
// check changes nothing.
export const PROBE_GIT =
  'git() { GIT_OPTIONAL_LOCKS=0 GIT_TERMINAL_PROMPT=0 /usr/bin/git ' +
  '-c core.fsmonitor=false -c core.untrackedCache=false -c core.hooksPath=/dev/null ' +
  '-c core.pager=cat -c log.showSignature=false -c gpg.program=/usr/bin/false ' +
  '-c gpg.ssh.program=/usr/bin/false -c gpg.x509.program=/usr/bin/false ' +
  '-c protocol.allow=never "$@"; }';

// Same ro/-subfolder fallback as terminal -setup.json / lesson markdown. A RO
// lesson with translated filenames ships ro/<slug>-tests.json whose paths match
// the RO -setup.json; English-only lessons need only the EN file.
function terminalTestsDir(courseKey: string, lessonSlug: string, lang?: string): string | null {
  const base = contentDir(courseKey);
  if (lang === 'ro' && fs.existsSync(path.join(base, 'ro', `${lessonSlug}-tests.json`))) {
    return path.join(base, 'ro');
  }
  return fs.existsSync(path.join(base, `${lessonSlug}-tests.json`)) ? base : null;
}

export function loadTerminalTestsSpec(
  courseKey: string,
  lessonSlug: string,
  lang?: string,
): TerminalTestsSpec | null {
  const dir = terminalTestsDir(courseKey, lessonSlug, lang);
  if (!dir) return null;
  return JSON.parse(
    fs.readFileSync(path.join(dir, `${lessonSlug}-tests.json`), 'utf8'),
  ) as TerminalTestsSpec;
}

function shq(s: string): string {
  return `'${s.replace(/'/g, `'\\''`)}'`;
}

function abs(p: string): string {
  return p.startsWith('/') ? p : `${HOME}/${p}`;
}

// A container-run check emits `<secret> <i> P|F` (boolean) or
// `<secret> <i> O <base64-stdout>` (command_output, compared on the server),
// `secret` being made for that one check (`judge`). cwd_is and printed are
// evaluated server-side, so they produce no script line. Every probe's stdin
// is empty: the batch's is the script itself, secret and all, which a probe
// reading a file the student made (a link to /dev/stdin) mustn't get.
function scriptLine(check: TerminalCheck, i: number, secret: string): string | null {
  const tag = `${secret} ${i}`;
  const ok = (cond: string) =>
    `if { ${cond}; } </dev/null; then echo '${tag} P'; else echo '${tag} F'; fi`;
  switch (check.kind) {
    case 'file_exists':
      return ok(`test -f ${shq(abs(check.path))}`);
    case 'dir_exists':
      return ok(`test -d ${shq(abs(check.path))}`);
    case 'path_exists':
      return ok(`test -e ${shq(abs(check.path))}`);
    case 'path_absent':
      return ok(`! test -e ${shq(abs(check.path))}`);
    case 'files_equal':
      return ok(`cmp -s ${shq(abs(check.a))} ${shq(abs(check.b))}`);
    case 'dirs_equal':
      return ok(`diff -rq ${shq(abs(check.a))} ${shq(abs(check.b))} >/dev/null 2>&1`);
    case 'file_contains':
      return ok(`grep -qF -- ${shq(check.text)} ${shq(abs(check.path))}`);
    case 'file_mode':
      return ok(`[ "$(stat -c %a ${shq(abs(check.path))} 2>/dev/null)" = ${shq(check.mode)} ]`);
    case 'command_output':
      // Run the authored probe in a subshell so its cwd changes don't leak;
      // ship stdout base64-encoded; the server decodes + compares.
      return `printf '${tag} O '; ( ${check.cmd} ) </dev/null 2>&1 | base64 -w0; echo`;
    case 'cwd_is':
    case 'printed':
    case 'script':
      return null;
  }
}

// The file a command_output probe reads, when it reads exactly one: the first
// command's words that look like a path, quoted text (a search) left out. A
// probe of several paths can list what the student had to find (the years of
// the photos), so it names none.
export function probedFile(cmd: string): string | null {
  const first = cmd.split(/\||&&|;/)[0].replace(/'[^']*'|"[^"]*"/g, ' ');
  const paths = first
    .split(/\s+/)
    .slice(1)
    .map((w) => w.replace(/^</, ''))
    .filter((w) => w && !w.startsWith('-') && (w.includes('/') || /\.\w+$/.test(w)));
  return paths.length === 1 ? paths[0] : null;
}

// A `script` check shows a line per case, each with its name only
// (`scriptCaseMessage`), never its files, arguments or expected output
type OneLineCheck = Exclude<TerminalCheck, { kind: 'script' }>;

function scriptCaseMessage(scriptCase: TerminalScriptCase): Omit<TerminalCheckResult, 'passed'> {
  return { messageKey: 'terminalTests.check.script', params: { name: scriptCase.name } };
}

export function checkMessage(check: OneLineCheck): Omit<TerminalCheckResult, 'passed'> {
  if (check.label)
    return { messageKey: 'terminalTests.check.label', params: { label: check.label } };
  const key = `terminalTests.check.${check.kind}`;
  switch (check.kind) {
    // The copy only: the original can be the file the mission asks to find
    case 'files_equal':
      return { messageKey: key, params: { b: check.b } };
    case 'dirs_equal':
      return { messageKey: key, params: { a: check.a, b: check.b } };
    // The text a file must hold and the mode it must have stay out of the
    // message: either can be the answer the mission asks the student to find.
    case 'file_contains':
    case 'file_mode':
      return { messageKey: key, params: { path: check.path } };
    // Only the command that should have printed it, never what it should have
    // printed, which is the answer
    case 'printed':
      return { messageKey: key, params: { name: ruleLabel(check.by) } };
    // Never the probe itself, whose search, count or field can be the answer
    case 'command_output': {
      const file = probedFile(check.cmd);
      return file
        ? { messageKey: key, params: { path: file } }
        : { messageKey: `${key}_plain`, params: {} };
    }
    default:
      return { messageKey: key, params: { path: check.path } };
  }
}

// What a command rule shows the student: the command's name only, never the
// pattern that pins its options and files, which would hand over the answer.
// A pattern that doesn't open with its command carries it as `name`.
export function ruleLabel(rule: TerminalCommandRule): string {
  if (rule.name) return rule.name;
  // A pattern may open with lookaheads that take the arguments in any order,
  // `^(?=.*\bhead\b)(?=.*\b5\b)`: the first word it asks for is the command.
  const pattern = (rule.pattern ?? '').replace(/^\^?(\(\?=\.\*)?(\\b)?/, '');
  return pattern.match(/^[a-z][\w-]*/i)?.[0] ?? pattern.replace(/\\/g, '');
}

function ruleRegex(rule: TerminalCommandRule): RegExp | null {
  if (rule.pattern) return new RegExp(rule.pattern);
  if (rule.name) {
    const escaped = rule.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|\\s|\\||&|;)${escaped}(\\s|$)`);
  }
  return null;
}

function ruleMatches(rule: TerminalCommandRule, history: string[]): boolean {
  const re = ruleRegex(rule);
  return re !== null && history.some((h) => re.test(h));
}

// Lines as a terminal shows them: each trimmed at both ends, the empty ones at
// the end dropped
function printedLines(text: string): string[] {
  const lines = text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim());
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

// What is wrong with a `script` check, nothing for a good one: its paths go
// into the sandbox, so each is a path from the home folder the file panel
// could open (no `..`), and a case keeps to SCRIPT_CHECK_LIMITS
export function scriptCheckProblems(check: Extract<TerminalCheck, { kind: 'script' }>): string[] {
  const problems: string[] = [];
  if (!isPanelPath(check.path)) problems.push(`the script's path ${check.path}`);
  const cases = Array.isArray(check.cases) ? check.cases : [];
  if (cases.length < 1 || cases.length > SCRIPT_LIMITS.cases) {
    problems.push(`${cases.length} cases, 1 to ${SCRIPT_LIMITS.cases} allowed`);
  }
  const names = new Set<string>();
  for (const c of cases) {
    const name = typeof c.name === 'string' ? c.name.trim() : '';
    const label = name || '(no name)';
    if (!name || name.length > SCRIPT_LIMITS.name) problems.push(`case name ${label}`);
    if (names.has(name)) problems.push(`two cases named ${label}`);
    names.add(name);
    if (typeof c.expected !== 'string') problems.push(`${label}: no expected output`);
    if (c.exit !== undefined && !(Number.isInteger(c.exit) && c.exit >= 0 && c.exit <= 255)) {
      problems.push(`${label}: exit ${c.exit}`);
    }
    const files = c.files ?? [];
    const paths = new Set<string>();
    if (files.length > SCRIPT_LIMITS.files) problems.push(`${label}: ${files.length} files`);
    for (const file of files) {
      if (!isPanelPath(file.path) || paths.has(file.path) || typeof file.content !== 'string') {
        problems.push(`${label}: file ${file.path}`);
      }
      paths.add(file.path);
    }
    const args = c.args ?? [];
    if (args.length > SCRIPT_LIMITS.args) problems.push(`${label}: ${args.length} arguments`);
    if (args.some((arg) => typeof arg !== 'string' || arg.includes('\0'))) {
      problems.push(`${label}: an argument`);
    }
    const bytes = [...files.map((f) => f.content), c.stdin ?? ''].reduce(
      (sum, text) => sum + Buffer.byteLength(String(text), 'utf8'),
      0,
    );
    if (bytes > SCRIPT_LIMITS.bytes) problems.push(`${label}: ${bytes} bytes of input`);
  }
  return problems;
}

// A case passes when its run printed `expected`, line for line as `printed`
// compares them, and ended with its exit status. Only the run's own stdout
// and status are read, here on the server: nothing the script prints can say
// it passed
function scriptCasePassed(scriptCase: TerminalScriptCase, run: ScriptRun): boolean {
  if (!run || run.status !== (scriptCase.exit ?? 0)) return false;
  const expected = printedLines(scriptCase.expected);
  const lines = printedLines(run.stdout);
  return lines.length === expected.length && lines.every((line, j) => line === expected[j]);
}

// Passes when a command of the session matching `by` printed `expected`
function printedMatches(
  check: Extract<TerminalCheck, { kind: 'printed' }>,
  history: string[],
  printed: (string | null)[],
): boolean {
  const re = ruleRegex(check.by);
  if (!re) return false;
  const expected = printedLines(check.expected);
  return history.some((command, i) => {
    const output = printed[i];
    if (output == null || !re.test(command)) return false;
    const lines = printedLines(output);
    if (check.match === 'contains') {
      const shown = new Set(lines);
      return expected.every((line) => shown.has(line));
    }
    if (check.match === 'ends') {
      return expected.every((line) => lines.some((shown) => endsWith(shown, line)));
    }
    if (check.match === 'paths') {
      if (lines.length !== expected.length) return false;
      const left = [...lines];
      return expected.every((line) => {
        const at = left.findIndex((shown) => endsWith(shown, line));
        if (at < 0) return false;
        left.splice(at, 1);
        return true;
      });
    }
    return lines.length === expected.length && lines.every((line, j) => line === expected[j]);
  });
}

// A printed line that is `end`, or ends with it right after a `/` or a space:
// `./logs/a.log` and `-rw-r--r-- 1 student student 9 Nov 2 09:00 a.log` end
// with `a.log`, `data.log` doesn't
function endsWith(line: string, end: string): boolean {
  if (line === end) return true;
  if (!end || !line.endsWith(end)) return false;
  return /[\s/]/.test(line[line.length - end.length - 1]);
}

// A lesson's checks judge only a session started for that lesson, in the
// language its files are in, which the page's language chose when it started
// (`createSession`). The request names the lesson so that a session started
// for another one is refused, as a project's is; a page switched to the other
// language starts a new session, so the language is the session's.
export async function runTerminalTests(
  ownerKey: string,
  sessionId: string,
  courseKey: string,
  lessonSlug: string,
): Promise<TerminalTestResult> {
  return checkSession(ownerKey, sessionId, ({ lesson, project }) => {
    if (
      project !== undefined ||
      lesson?.courseKey !== courseKey ||
      lesson.lessonSlug !== lessonSlug
    ) {
      return null;
    }
    const spec = loadTerminalTestsSpec(courseKey, lessonSlug, lesson.lang);
    if (!spec) throw new AppError(404, 'This lesson has no tests');
    return spec;
  });
}

// A Linux project's checks sit beside its steps
// (packages/content/projects/linux/<slug>-tests.json) and only judge a session
// started for that project, with its files.
// The checks are in the language the session's files are in, which the page's
// language chose when it started (`createProjectSession`)
export async function runProjectTerminalTests(
  ownerKey: string,
  sessionId: string,
  slug: string,
): Promise<TerminalTestResult> {
  if (!findProject('linux', slug)) throw new AppError(404, 'This project has no tests');
  return checkSession(ownerKey, sessionId, ({ project, projectLang }) => {
    if (project !== slug) return null;
    const dir = path.join(PROJECTS_DIR, 'linux', projectLang === 'ro' ? 'ro' : '');
    const file = path.join(dir, `${slug}-tests.json`);
    if (!fs.existsSync(file)) throw new AppError(404, 'This project has no tests');
    return JSON.parse(fs.readFileSync(file, 'utf8')) as TerminalTestsSpec;
  });
}

// Judges the session with the checks `specFor` gives for it, null for a
// session that wasn't started for what is judged, which is "not found" like
// someone else's. No command runs in the session meanwhile (`judgeSession`).
function checkSession(
  ownerKey: string,
  sessionId: string,
  specFor: (session: SessionView) => TerminalTestsSpec | null,
): Promise<TerminalTestResult> {
  return judgeSession(sessionId, ownerKey, (session) => {
    const spec = specFor(session);
    if (!spec) throw new AppError(404, 'Session not found');
    return judge(session, spec);
  });
}

async function judge(session: SessionView, spec: TerminalTestsSpec): Promise<TerminalTestResult> {
  const checks = spec.checks ?? [];
  // A line per check, a `script` check's a line per case
  const results: TerminalCheckResult[][] = new Array(checks.length);
  const started = Date.now();

  // Container checks batch into one docker exec; cwd_is and printed are
  // resolved here. Only a line carrying this check's secret is a verdict:
  // nothing in the sandbox can make one up, since the secret is never on a
  // command line there (the script goes in on stdin) and nothing of the
  // student's runs beside the probes (`judgeSession`).
  const secret = crypto.randomBytes(16).toString('hex');
  const containerIndexes: number[] = [];
  const scriptLines: string[] = [`cd ${shq(HOME)} 2>/dev/null || true`, PROBE_GIT];
  checks.forEach((check, i) => {
    if (check.kind === 'cwd_is') {
      const passed = session.cwd.replace(/\/+$/, '') === abs(check.path).replace(/\/+$/, '');
      results[i] = [{ passed, ...checkMessage(check) }];
      return;
    }
    if (check.kind === 'printed') {
      const passed = printedMatches(check, session.history, session.printed);
      results[i] = [{ passed, ...checkMessage(check) }];
      return;
    }
    if (check.kind === 'script') return;
    const line = scriptLine(check, i, secret);
    if (line !== null) {
      containerIndexes.push(i);
      scriptLines.push(line);
    }
  });

  if (containerIndexes.length > 0) {
    let raw: string;
    try {
      raw = await dockerExec(
        ['exec', '-i', session.containerId, 'bash', '-s'],
        CHECK_TIMEOUT_MS,
        scriptLines.join('\n') + '\n',
      );
    } catch {
      throw new AppError(500, 'Could not check your work, please try again');
    }
    // A check gets one verdict: a second line for it fails it
    const verdicts = new Map<number, { flag: string; data?: string } | 'twice'>();
    for (const line of raw.split('\n')) {
      const m = line.match(/^([0-9a-f]+) (\d+) ([PFO])(?: (.*))?$/);
      if (!m || m[1] !== secret) continue;
      const i = Number(m[2]);
      verdicts.set(i, verdicts.has(i) ? 'twice' : { flag: m[3], data: m[4] });
    }
    for (const i of containerIndexes) {
      const check = checks[i];
      const verdict = verdicts.get(i);
      let passed = false;
      if (verdict && verdict !== 'twice') {
        if (verdict.flag === 'P') passed = true;
        else if (verdict.flag === 'O' && check.kind === 'command_output') {
          const actual = Buffer.from(verdict.data ?? '', 'base64').toString('utf8');
          passed = compareOutputs(check.expected, actual, 'trimmed');
        }
      }
      results[i] = [{ passed, ...checkMessage(check as OneLineCheck) }];
    }
  }

  // The scripts run after the probes, so nothing they change reaches a probe,
  // each case in a run of its own (terminal-script.service), with what is
  // left of the check's time
  const scriptIndexes = checks.flatMap((check, i) => (check.kind === 'script' ? [i] : []));
  if (scriptIndexes.length > 0) {
    const scripts = scriptIndexes.map(
      (i) => checks[i] as Extract<TerminalCheck, { kind: 'script' }>,
    );
    for (const check of scripts) {
      const problems = scriptCheckProblems(check);
      if (problems.length) {
        console.error(`[terminal] a script check is broken: ${problems.join('; ')}`);
        throw new AppError(500, 'Could not check your work, please try again');
      }
    }
    const runs = await runScripts(session, scripts, CHECK_TIMEOUT_MS - (Date.now() - started));
    scriptIndexes.forEach((i, k) => {
      results[i] = scripts[k].cases.map((scriptCase, j) => ({
        passed: scriptCasePassed(scriptCase, runs[k][j]),
        ...scriptCaseMessage(scriptCase),
      }));
    });
  }

  const lines = results.flat();

  for (const rule of spec.requires ?? []) {
    lines.push({
      passed: ruleMatches(rule, session.history),
      messageKey: 'terminalTests.require.command',
      params: { name: ruleLabel(rule) },
    });
  }
  for (const rule of spec.forbids ?? []) {
    lines.push({
      passed: !ruleMatches(rule, session.history),
      messageKey: 'terminalTests.forbid.command',
      params: { name: ruleLabel(rule) },
    });
  }

  const status = lines.every((r) => r.passed) ? 'passed' : 'failed';
  return { status, checks: lines };
}
