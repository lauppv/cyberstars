// Runtime check for the lesson judge's <slug>-tests.json corpus: grades every
// lesson's own reference solution through the real judge (Docker, same runner
// and containers as production) and fails unless it passes every case. Catches
// what the static validator can't: generated inputs the solution crashes or
// times out on, and nondeterministic output (the solution runs twice per case,
// once as the "student"). Also prints how long each lesson's judge run takes,
// and how much of it the programs themselves took, so bulk cases can be sized
// against the per-run budget.
//
// A lesson may also ship variants in packages/content/variants/<course>/<slug>/:
// accept-*.<ext> are other correct solutions (other names, another approach)
// that must pass, reject-*.<ext> are cheats (hardcoded output, the wrong kind
// of loop) that must fail. They prove the spec grades the behavior and the
// concept the lesson teaches, not the reference's exact shape. English only:
// a RO spec differs from its EN twin only in the identifiers.
//
// A terminal course (Linux) has no program to run: each lesson starts a real
// terminal session from its setup, as a student's does, sends the commands of
// its solution's bash block one by one, then runs the lesson's checks; it
// passes only if every check and every requires rule passes and no forbids
// rule matches. A fresh session, with no command typed, must fail them: a
// lesson already done when it opens is a bug. A block whose info string names
// a file after its language (```bash tools/find-keys.sh) is that file's text,
// saved where it comes as the file panel's editor saves it, into a file the
// commands before it made: how a script lesson's solution writes its script.
// Its variants are .sh files, one command a line, or .md files read as a
// solution is. In Romanian it is graded where it has its own ro/ setup or
// tests, with the Romanian solution.
//
// An embedded course (#757) grades the solution through the embedded judge,
// in its sandbox image, and then the lesson's starter (<slug>-code.md), which
// must build and fail: a mission can't be done by pressing Run Tests on the
// untouched editor, and a "fix it" lesson's broken program is proven broken.
// A "fix it" lesson ("fix": true in its tests) may change only a few of its
// starter's lines (fix-lesson.ts). Its variants are sketches, .ino. Like a
// web lesson, a Romanian one with no ro/ solution of its own is graded on
// the English one.
//
// A multi-language course is graded in each language, its target naming one
// the way its folders do: trees-graphs/java/trees. Without a language, all
// three; its variants sit in variants/<course>/<language>/<slug>/.
//
//   npx tsx apps/api/scripts/check-tests.ts python                      # a whole course
//   npx tsx apps/api/scripts/check-tests.ts algo-c/binary-search-c      # one lesson
//   npx tsx apps/api/scripts/check-tests.ts java --lang=ro              # only the RO specs
//   npx tsx apps/api/scripts/check-tests.ts c:en python/string-reverse  # a language per target
//   npx tsx apps/api/scripts/check-tests.ts trees-graphs/c/trees        # one lesson, in C
//   npx tsx apps/api/scripts/check-tests.ts linux/awk                   # a terminal lesson
//   npx tsx apps/api/scripts/check-tests.ts embedded/blink              # an embedded lesson
import fs from 'fs';
import path from 'path';
import {
  CODE_LANGUAGES,
  EMBEDDED_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
  isMultiLanguage,
} from '@cyberstars/shared/constants';
import { webFailureText } from '@cyberstars/shared/webTests';
import type { EmbeddedTestsSpec } from '@cyberstars/shared/embeddedTests';
import type { RunTestsResponse } from '@cyberstars/shared/tests';
import type { TerminalTestResult } from '@cyberstars/shared/terminal';
import { VARIANTS_DIR } from '@cyberstars/content/paths';
import { contentDir } from '../src/services/paths.js';
import { runLessonTests } from '../src/services/lesson-tests.service.js';
import { sandbox } from '../src/services/sandbox.js';
import {
  createSession,
  createPlaygroundSession,
  destroyAllSessions,
  destroySession,
  execCommand,
  readSessionFile,
  saveSessionFile,
} from '../src/services/terminal-session.service.js';
import { runTerminalTests } from '../src/services/terminal-tests.service.js';
import { FIX_LINES_MAX, changedLines } from './fix-lesson.js';

const TESTS_SUFFIX = '-tests.json';
const SETUP_SUFFIX = '-setup.json';

const isTerminal = (courseKey: string) =>
  (TERMINAL_COURSE_KEYS as readonly string[]).includes(courseKey);
const isEmbedded = (courseKey: string) =>
  (EMBEDDED_COURSE_KEYS as readonly string[]).includes(courseKey);

// A lesson's file from ro/ when it has one there, else the English one
function ownOrEnglish(dir: string, file: string): string {
  const own = path.join(dir, file);
  const roFallback = path.basename(dir) === 'ro' && !fs.existsSync(own);
  return roFallback ? path.join(path.dirname(dir), file) : own;
}

function solutionCode(dir: string, slug: string, courseKey: string): string {
  // A web lesson's solution is a whole site, a fenced block per file. Its
  // Romanian lesson builds the same English site, so with no ro/ solution of
  // its own it is graded on the English one (validate-tests keeps the specs
  // the same but for their words).
  if (WEB_COURSE_KEYS.includes(courseKey)) {
    return fs.readFileSync(ownOrEnglish(dir, `${slug}-solution.md`), 'utf8');
  }
  // An embedded lesson's sketch is the same in both languages but for its
  // comments, so a Romanian lesson may use the English one
  const file = isEmbedded(courseKey)
    ? ownOrEnglish(dir, `${slug}-solution.md`)
    : path.join(dir, `${slug}-solution.md`);
  const md = fs.readFileSync(file, 'utf8');
  const fenced = md.match(/```[\w-]*\n([\s\S]*?)```/);
  if (!fenced) throw new Error(`${file} has no fenced block`);
  return fenced[1];
}

// Grades an embedded lesson's starter, which must build and fail, and holds a
// "fix it" lesson's solution to a few changed lines of it. Returns how many
// of the two came out wrong.
async function checkEmbeddedStarter(
  target: Target,
  dir: string,
  slug: string,
  lang: string,
  solution: string,
): Promise<number> {
  const { courseKey } = target;
  const file = ownOrEnglish(dir, `${slug}-code.md`);
  if (!fs.existsSync(file)) {
    console.log(`  FAIL  starter  ${path.basename(file)} is missing`);
    return 1;
  }
  const starter = fs.readFileSync(file, 'utf8');
  let wrong = 0;
  try {
    const result = await runLessonTests(
      `check:${courseKey}:${process.pid}`,
      courseKey,
      slug,
      starter,
      lang,
    );
    if (result.syntaxError) {
      wrong++;
      console.log(`  FAIL  starter  doesn't build: ${result.syntaxError}`);
    } else if (result.status === 'passed' && result.passedCount === result.total) {
      wrong++;
      console.log('  FAIL  starter  passes its own tests');
    } else {
      console.log(`  ok    starter  failed (${result.passedCount}/${result.total})`);
    }
  } catch (err) {
    wrong++;
    console.log(`  FAIL  starter  run error: ${err instanceof Error ? err.message : String(err)}`);
  }
  // Whether it is a "fix it" lesson is the English tests' to say
  const base = lang === 'ro' ? path.dirname(dir) : dir;
  const spec = JSON.parse(
    fs.readFileSync(path.join(base, `${slug}${TESTS_SUFFIX}`), 'utf8'),
  ) as EmbeddedTestsSpec;
  if (spec.fix) {
    // The starter and the solution compared come from one folder, so
    // comments translated in only one of them don't count as changed lines:
    // ro/ when it has both, else the English pair
    const has = (f: string) => fs.existsSync(path.join(dir, f));
    const ownPair = has(`${slug}-code.md`) && has(`${slug}-solution.md`);
    const changed = ownPair
      ? changedLines(starter, solution)
      : changedLines(
          fs.readFileSync(path.join(base, `${slug}-code.md`), 'utf8'),
          solutionCode(base, slug, courseKey),
        );
    if (changed > FIX_LINES_MAX) {
      wrong++;
      console.log(
        `  FAIL  fix  the solution changes ${changed} lines of the starter, past ${FIX_LINES_MAX}`,
      );
    } else {
      console.log(`  ok    fix  the solution changes ${changed} line(s) of the starter`);
    }
  }
  return wrong;
}

// The lessons a folder grades: those with tests there, and in a terminal
// course's ro/ also those with only a setup there (their checks fall back to
// the English ones)
function slugsIn(dir: string, terminal = false): string[] {
  if (!fs.existsSync(dir)) return [];
  const suffixes = terminal ? [TESTS_SUFFIX, SETUP_SUFFIX] : [TESTS_SUFFIX];
  const slugs = new Set<string>();
  for (const f of fs.readdirSync(dir)) {
    const suffix = suffixes.find((s) => f.endsWith(s));
    if (suffix) slugs.add(f.slice(0, -suffix.length));
  }
  return [...slugs].sort();
}

// The commands of a terminal lesson's solution or variant, one a line, the
// empty ones dropped
function commandLines(text: string): string[] {
  return text.split('\n').filter((line) => line.trim() !== '');
}

// What a terminal solution or variant does, in order: a command typed, or a
// file's text saved through the file panel's editor
type TerminalStep = { command: string } | { file: string; content: string };

// The steps of a solution or variant in markdown: each line of a ```bash
// block a command, a block naming a file its text; other blocks (the output
// a solution shows) are passed over
function markdownSteps(md: string): TerminalStep[] {
  const steps: TerminalStep[] = [];
  for (const [, info, body] of md.matchAll(/^```([^\n]*)\n([\s\S]*?)^```$/gm)) {
    const [lang, file] = info.trim().split(/\s+/);
    if (file) steps.push({ file, content: body });
    else if (lang === 'bash') steps.push(...commandLines(body).map((command) => ({ command })));
  }
  return steps;
}

// A terminal lesson's solution, from ro/ when it has one there
function solutionSteps(dir: string, slug: string): TerminalStep[] {
  const own = path.join(dir, `${slug}-solution.md`);
  const file = fs.existsSync(own) ? own : path.join(path.dirname(dir), `${slug}-solution.md`);
  const steps = markdownSteps(fs.readFileSync(file, 'utf8'));
  if (!steps.length) throw new Error(`${file} has no bash block`);
  return steps;
}

// A variant: a .md file read as a solution is, else a command a line
function variantSteps(file: string): TerminalStep[] {
  const text = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.md')) return markdownSteps(text);
  return commandLines(text).map((command) => ({ command }));
}

// Saves a file as the file panel's editor does: over the version it opened,
// so the file must be there already, made by a command before it
async function saveAsEditor(sessionId: string, owner: string, file: string, content: string) {
  const opened = await readSessionFile(sessionId, owner, file);
  if (opened.kind !== 'text') throw new Error(`the editor can't open ${file}: ${opened.kind}`);
  const saved = await saveSessionFile(sessionId, owner, file, content, opened.version);
  if (!saved.saved) throw new Error(`the editor couldn't save ${file}: ${saved.reason}`);
}

// Starts a session for the lesson as a student's starts, types the commands
// into it and saves the files one by one, then runs the lesson's checks
async function gradeTerminal(
  courseKey: string,
  slug: string,
  steps: TerminalStep[],
  lang: string,
): Promise<TerminalTestResult> {
  const owner = `check:${courseKey}:${process.pid}`;
  const { sessionId } = await createSession(courseKey, slug, owner, lang);
  try {
    for (const step of steps) {
      if ('command' in step) await execCommand(sessionId, step.command, owner);
      else await saveAsEditor(sessionId, owner, step.file, step.content);
    }
    // Judged in the language the session started in
    return await runTerminalTests(owner, sessionId, courseKey, slug);
  } finally {
    await destroySession(sessionId, owner);
  }
}

// The checks and rules a terminal verdict failed, in the words of their keys
function failedChecks(result: TerminalTestResult): string {
  return result.checks
    .filter((c) => !c.passed)
    .map((c) => `${c.messageKey}${c.params ? ` ${JSON.stringify(c.params)}` : ''}`)
    .join('; ');
}

// Grades a terminal lesson's solution, a fresh session and its variants, and
// returns how many of them came out the wrong way
async function checkTerminalLesson(
  target: Target,
  dir: string,
  slug: string,
  lang: string,
  label: string,
): Promise<number> {
  const { courseKey } = target;
  const started = Date.now();
  let result: TerminalTestResult;
  let fresh: TerminalTestResult;
  try {
    result = await gradeTerminal(courseKey, slug, solutionSteps(dir, slug), lang);
    fresh = await gradeTerminal(courseKey, slug, [], lang);
  } catch (err) {
    console.log(`FAIL  ${label}  ${err instanceof Error ? err.message : String(err)}`);
    return 1;
  }
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  if (result.status !== 'passed') {
    console.log(`FAIL  ${label}  ${secs}s  the solution fails: ${failedChecks(result)}`);
    return 1;
  }
  if (fresh.status === 'passed') {
    console.log(`FAIL  ${label}  ${secs}s  passes before any command is typed`);
    return 1;
  }
  console.log(`ok    ${label}  ${result.checks.length} checks  ${secs}s`);
  if (lang !== 'en') return 0;

  // Its playgrounds, the same in every language, start as a student's do: a
  // setup command that fails stops one
  let wrong = 0;
  for (const name of playgroundsOf(dir, slug)) {
    const owner = `check:${courseKey}:${process.pid}`;
    try {
      const { sessionId, repo } = await createPlaygroundSession(courseKey, slug, name, owner);
      await destroySession(sessionId, owner);
      if (repo?.kind === 'unreadable') throw new Error('its repository could not be read');
      console.log(`  ok    playground ${name}`);
    } catch (err) {
      wrong++;
      console.log(
        `  FAIL  playground ${name}  ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  for (const file of variantsOf(target, slug)) {
    const name = path.basename(file);
    const shouldPass = name.startsWith('accept-');
    let variant: TerminalTestResult;
    try {
      variant = await gradeTerminal(courseKey, slug, variantSteps(file), lang);
    } catch (err) {
      wrong++;
      console.log(
        `  FAIL  ${name}  run error: ${err instanceof Error ? err.message : String(err)}`,
      );
      continue;
    }
    const passed = variant.status === 'passed';
    if (passed === shouldPass) {
      console.log(`  ok    ${name}  ${passed ? 'passed' : `failed (${failedChecks(variant)})`}`);
      continue;
    }
    wrong++;
    console.log(
      `  FAIL  ${name}  ${shouldPass ? `should pass, failed: ${failedChecks(variant)}` : 'should fail, but passed'}`,
    );
  }
  return wrong;
}

// The names of a terminal lesson's playgrounds (<slug>-play.json)
function playgroundsOf(dir: string, slug: string): string[] {
  const file = path.join(dir, `${slug}-play.json`);
  return fs.existsSync(file) ? Object.keys(JSON.parse(fs.readFileSync(file, 'utf8'))) : [];
}

interface Target {
  courseKey: string;
  // On a multi-language course, the language graded.
  language?: string;
  onlySlug?: string;
}

// <course>[/<slug>], or <course>[/<language>[/<slug>]] on a multi-language course.
function expand(target: string): Target[] {
  const [courseKey, ...rest] = target.split('/');
  if (!isMultiLanguage(courseKey)) return [{ courseKey, onlySlug: rest[0] }];
  const [language, onlySlug] = rest;
  return (language ? [language] : [...CODE_LANGUAGES]).map((l) => ({
    courseKey,
    language: l,
    onlySlug,
  }));
}

function variantsOf({ courseKey, language }: Target, slug: string): string[] {
  const dir = path.join(VARIANTS_DIR, courseKey, language ?? '', slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /^(accept|reject)-/.test(f))
    .sort()
    .map((f) => path.join(dir, f));
}

// What a web lesson's failed case says to the student
function webReason(result: RunTestsResponse): string {
  const failed = result.cases.find((c) => !c.passed);
  if (failed?.web) return `: ${failed.name}: ${webFailureText(failed.web)}`;
  return failed?.error === 'timeout' ? `: ${failed.name ?? `case ${failed.index}`}: timeout` : '';
}

// Grades each variant and returns how many came out the wrong way.
async function checkVariants(target: Target, slug: string): Promise<number> {
  const { courseKey, language } = target;
  let wrong = 0;
  for (const file of variantsOf(target, slug)) {
    const name = path.basename(file);
    const shouldPass = name.startsWith('accept-');
    let result: RunTestsResponse;
    try {
      result = await runLessonTests(
        `check:${courseKey}:${process.pid}`,
        courseKey,
        slug,
        fs.readFileSync(file, 'utf8'),
        'en',
        language,
      );
    } catch (err) {
      // A run that never finished proves nothing either way, and the
      // lesson's other variants still get graded.
      wrong++;
      console.log(
        `  FAIL  ${name}  run error: ${err instanceof Error ? err.message : String(err)}`,
      );
      continue;
    }
    const passed = result.status === 'passed' && result.passedCount === result.total;
    const why = result.syntaxError
      ? `syntax: ${result.syntaxError}`
      : result.structureFailures.length
        ? `structure: ${JSON.stringify(result.structureFailures)}`
        : `${result.passedCount}/${result.total}${webReason(result)}`;
    // A reject that doesn't compile is rejected for its typo, not its cheat.
    if (!shouldPass && result.syntaxError) {
      wrong++;
      console.log(`  FAIL  ${name}  should fail on its cheat, got ${why}`);
      continue;
    }
    if (passed === shouldPass) {
      console.log(`  ok    ${name}  ${passed ? 'passed' : `failed (${why})`}`);
      continue;
    }
    wrong++;
    const failed = result.cases.find((c) => !c.passed);
    console.log(
      `  FAIL  ${name}  ${shouldPass ? `should pass, got ${why}` : 'should fail, but passed'}` +
        (shouldPass && failed ? `\n        case ${failed.index}: ${JSON.stringify(failed)}` : ''),
    );
  }
  return wrong;
}

async function main() {
  const args = process.argv.slice(2);
  const langArg = args.find((a) => a.startsWith('--lang='))?.slice('--lang='.length);
  const targets = args.filter((a) => !a.startsWith('--'));
  if (targets.length === 0) {
    console.error(
      'usage: tsx apps/api/scripts/check-tests.ts <course>[/<slug>][:en|:ro] ... [--lang=en|ro]',
    );
    process.exit(2);
  }

  let failures = 0;
  for (const target of targets.flatMap((arg) => {
    const [name, targetLang] = arg.split(':');
    return expand(name).map((t) => ({ ...t, targetLang }));
  })) {
    const { courseKey, language, onlySlug, targetLang } = target;
    const base = contentDir(courseKey, language);
    const onlyLang = targetLang ?? langArg;
    const terminal = isTerminal(courseKey);
    for (const lang of onlyLang ? [onlyLang] : ['en', 'ro']) {
      const dir = lang === 'ro' ? path.join(base, 'ro') : base;
      const all = slugsIn(dir, terminal);
      const slugs = onlySlug ? [onlySlug].filter((s) => all.includes(s)) : all;
      for (const slug of slugs) {
        const where = language ? `${courseKey}/${language}` : courseKey;
        const label = `${where}/${lang === 'ro' ? 'ro/' : ''}${slug}`;
        if (terminal) {
          failures += await checkTerminalLesson(target, dir, slug, lang, label);
          continue;
        }
        const started = Date.now();
        try {
          const solution = solutionCode(dir, slug, courseKey);
          const result = await runLessonTests(
            `check:${courseKey}:${process.pid}`,
            courseKey,
            slug,
            solution,
            lang,
            language,
          );
          const secs = ((Date.now() - started) / 1000).toFixed(1);
          if (result.status === 'passed' && result.passedCount === result.total) {
            const timing =
              result.runtimeMs !== undefined
                ? `  (programs: ${result.runtimeMs} ms, reference ${result.referenceMs} ms)`
                : '';
            console.log(`ok    ${label}  ${result.total} cases  ${secs}s${timing}`);
            if (isEmbedded(courseKey)) {
              failures += await checkEmbeddedStarter(target, dir, slug, lang, solution);
            }
            if (lang === 'en') failures += await checkVariants(target, slug);
            if (isEmbedded(courseKey)) {
              const all = ((Date.now() - started) / 1000).toFixed(1);
              console.log(`      ${label}  ${all}s with its starter and variants`);
            }
            continue;
          }
          failures++;
          const failed = result.cases.find((c) => !c.passed);
          console.log(
            `FAIL  ${label}  ${result.passedCount}/${result.total}  ${secs}s` +
              (result.syntaxError ? `  syntax: ${result.syntaxError}` : '') +
              (result.structureFailures.length
                ? `  structure: ${JSON.stringify(result.structureFailures)}`
                : '') +
              (failed ? `\n      case ${failed.index}: ${JSON.stringify(failed)}` : ''),
          );
        } catch (err) {
          failures++;
          console.log(`FAIL  ${label}  ${err instanceof Error ? err.message : String(err)}`);
        }
      }
    }
  }

  await destroyAllSessions();
  await sandbox.drainAll();
  if (failures) {
    console.error(`\n${failures} lesson(s) failed`);
    process.exit(1);
  }
}

void main();
