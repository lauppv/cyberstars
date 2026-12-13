import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { contentDir } from './paths.js';
import { dockerExec } from '@cyberstars-framework/sandbox/docker';
import { judgeSession, type SessionView } from './terminal-session.service.js';
import { compareOutputs } from './lesson-tests.service.js';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { findProject } from '@cyberstars/shared/projects';
import { PROJECTS_DIR } from '@cyberstars/content/paths';
import type {
  TerminalCheck,
  TerminalCheckResult,
  TerminalCommandRule,
  TerminalTestResult,
  TerminalTestsSpec,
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

export function checkMessage(check: TerminalCheck): Omit<TerminalCheckResult, 'passed'> {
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
    return lines.length === expected.length && lines.every((line, j) => line === expected[j]);
  });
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
  const results: TerminalCheckResult[] = new Array(checks.length);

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
      results[i] = { passed, ...checkMessage(check) };
      return;
    }
    if (check.kind === 'printed') {
      const passed = printedMatches(check, session.history, session.printed);
      results[i] = { passed, ...checkMessage(check) };
      return;
    }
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
      results[i] = { passed, ...checkMessage(check) };
    }
  }

  for (const rule of spec.requires ?? []) {
    results.push({
      passed: ruleMatches(rule, session.history),
      messageKey: 'terminalTests.require.command',
      params: { name: ruleLabel(rule) },
    });
  }
  for (const rule of spec.forbids ?? []) {
    results.push({
      passed: !ruleMatches(rule, session.history),
      messageKey: 'terminalTests.forbid.command',
      params: { name: ruleLabel(rule) },
    });
  }

  const status = results.every((r) => r.passed) ? 'passed' : 'failed';
  return { status, checks: results };
}
