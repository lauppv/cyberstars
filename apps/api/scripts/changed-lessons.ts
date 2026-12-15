// Plans the lesson-tests CI job: from the files a PR changes, which lessons
// check-tests has to grade again, split into shards per runtime. Each shard is
// one matrix entry (one runner, one judge image pulled, or built from the repo
// for the web judge); an empty plan skips the job.
//
// - A lesson's spec, reference solution, hidden part or variants changed:
//   that lesson, EN and RO.
// - A runtime's runner changed: every lesson of that language, EN only (the
//   variants are EN, and a RO spec differs from its twin only in names).
// - The judge engine shared by all three changed: every language.
// - A terminal lesson's setup, checks, solution or variants changed: that
//   lesson, EN and RO; the terminal's sessions, its judge or its image
//   changed: every terminal lesson, EN only.
// - An embedded lesson's tests, solution, starter or variants changed: that
//   lesson, EN and RO; its image, build, runner, judge or the simulation
//   package changed: every embedded lesson, EN only.
// - Only this planner or its workflow changed: one lesson per language, so
//   the job itself is exercised without paying for a whole run.
//
// --all (the workflow's manual run) grades every lesson, EN and RO.
//
//   git diff --name-only HEAD^1 HEAD | npx tsx apps/api/scripts/changed-lessons.ts
//   npx tsx apps/api/scripts/changed-lessons.ts --all
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  EMBEDDED_COURSE_KEYS,
  MULTI_LANGUAGE_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
  isMultiLanguage,
} from '@cyberstars/shared/constants';
import { contentDir } from '../src/services/paths.js';
import {
  EMBEDDED_LANGUAGE,
  LINUX_SANDBOX_IMAGE,
  WEB_LANGUAGE,
  getRuntime,
} from '../src/runtimes/registry.js';

// The terminal's lessons, graded in its own sandbox rather than a language's
const TERMINAL = 'linux';

type Runtime =
  | 'python'
  | 'c'
  | 'java'
  | typeof WEB_LANGUAGE
  | typeof TERMINAL
  | typeof EMBEDDED_LANGUAGE;

// A multi-language course counts once per language, as <course>/<language>.
const multi = (runtime: Runtime) => MULTI_LANGUAGE_COURSE_KEYS.map((key) => `${key}/${runtime}`);

const COURSES: Record<Runtime, string[]> = {
  python: ['python', 'algo-python', ...multi('python')],
  c: ['c', 'algo-c', ...multi('c')],
  java: ['java', 'algo-java', ...multi('java')],
  web: [...WEB_COURSE_KEYS],
  [TERMINAL]: [...TERMINAL_COURSE_KEYS],
  [EMBEDDED_LANGUAGE]: [...EMBEDDED_COURSE_KEYS],
};

// The web judge's image, the terminal's and the embedded one are the app's
// own: the job builds them from here
const BUILT_IMAGES: Partial<Record<Runtime, string>> = {
  web: 'apps/api/src/runtimes/web-sandbox',
  [TERMINAL]: 'apps/api/src/runtimes/linux-sandbox',
  [EMBEDDED_LANGUAGE]: 'apps/api/src/runtimes/embedded-sandbox',
};

// Seconds check-tests takes per lesson on a CI runner, from the slowest shard
// of a full run (web from 291 lessons in EN and RO, which cost about the same
// as EN alone, since the variants are EN only; linux from a local run, about
// 1.6 s a lesson for its solution and a fresh session, until a CI run says). A plan is split into as many
// shards as keep each under SHARD_SECONDS: ~10 minutes, plus a minute of setup.
export const SECONDS_PER_LESSON: Record<Runtime, number> = {
  python: 8,
  c: 6,
  java: 40,
  web: 11,
  [TERMINAL]: 3,
  // Embedded, until a CI run says: a fixture lesson at the cap of 30 simulated
  // seconds took 36 s locally (15 s its solution, 15 s an accept, a few each
  // its starter and a reject, which stop at their first failed case). A
  // lesson that runs half the cap with two variants comes to about 30 s, so
  // the 112 lessons make 6 shards; a course all at the cap would take ~17
  // minutes a shard, still inside the job's hour
  [EMBEDDED_LANGUAGE]: 30,
};
export const SHARD_SECONDS = 600;

export const RUNTIME_FILES: Record<Runtime, string[]> = {
  python: [
    'apps/api/src/services/lesson-tests.runner.py',
    'framework/sandbox/src/languages/python.ts',
  ],
  c: [
    'apps/api/src/services/lesson-tests.runner.c.py',
    'apps/api/src/services/c-analysis.ts',
    'apps/api/src/services/wasm/tree-sitter-c.wasm',
    'framework/sandbox/src/languages/c.ts',
  ],
  java: [
    'apps/api/src/services/lesson-tests.runner.java',
    'framework/sandbox/src/languages/java.ts',
  ],
  web: [
    'apps/api/src/services/lesson-tests.runner.web.cjs',
    'apps/api/src/services/web-tests.ts',
    'apps/api/src/runtimes/web-sandbox/Dockerfile',
    'packages/shared/webTests.ts',
    'packages/shared/webFiles.ts',
  ],
  [TERMINAL]: [
    'apps/api/src/services/terminal-session.service.ts',
    'apps/api/src/services/terminal-tests.service.ts',
    'apps/api/src/services/terminal-script.service.ts',
    'apps/api/src/services/terminal-files.ts',
    'apps/api/src/runtimes/linux-sandbox/Dockerfile',
    'packages/shared/terminal.ts',
  ],
  // A folder (ending in /) stands for every file in it but its tests
  [EMBEDDED_LANGUAGE]: [
    'apps/api/scripts/fix-lesson.ts',
    'apps/api/src/runtimes/embedded-sandbox/',
    'apps/api/src/services/c-analysis.ts',
    'apps/api/src/services/wasm/tree-sitter-c.wasm',
    'apps/api/src/services/web-tests.ts',
    'packages/embedded-sim/package.json',
    'apps/api/src/services/embedded-build.ts',
    'apps/api/src/services/embedded-runner.ts',
    'apps/api/src/services/embedded-tests.ts',
    'apps/api/src/services/lesson-tests.runner.embedded.ts',
    'packages/embedded-sim/src/',
    'packages/shared/embeddedBuild.ts',
    'packages/shared/embeddedTests.ts',
  ],
};

export const ENGINE_FILES = [
  'apps/api/src/services/lesson-tests.service.ts',
  'apps/api/src/services/harness.ts',
  'framework/sandbox/src/pool.ts',
  'framework/sandbox/src/docker.ts',
  'apps/api/src/services/judge-queue.ts',
  'framework/sandbox/src/slots.ts',
  'framework/sandbox/src/sandbox.ts',
  'apps/api/src/services/sandbox.ts',
  'apps/api/src/config/sandbox.ts',
  'apps/api/src/services/guest-sandboxes.ts',
  'apps/api/src/services/reference-cache.ts',
  'apps/api/src/services/paths.ts',
  'packages/content/paths.ts',
  'apps/api/src/runtimes/registry.ts',
  'framework/sandbox/src/languages/types.ts',
  'framework/sandbox/src/languages/index.ts',
  'packages/shared/tests.ts',
  'apps/api/scripts/check-tests.ts',
];

export const SELF_FILES = [
  'apps/api/scripts/changed-lessons.ts',
  '.github/workflows/lesson-tests.yml',
];

// packages/content/lessons/java/ro/hashmap-tests.json -> java/hashmap,
// packages/content/algorithms/c/binary-search-c-solution.md -> algo-c/binary-search-c,
// packages/content/variants/python/string-reverse/reject-slice-in-helper.py -> python/string-reverse,
// packages/content/lessons/web-dev/first-page-tests.json -> web-dev/first-page,
// and on a multi-language course, with the language after the course:
// packages/content/lessons/trees-graphs/c/trees-tests.json -> trees-graphs/c/trees,
// packages/content/algorithms/trees-graphs/c/max-depth-tests.json -> algo-trees-graphs/c/max-depth
// (its -harness.md too),
// packages/content/variants/trees-graphs/c/trees/reject-no-struct.c -> trees-graphs/c/trees.
const LESSON_FILE =
  /^packages\/content\/(lessons|algorithms)\/(python|c|java|web-dev)\/(?:ro\/)?([^/]+)-(?:tests\.json|solution\.md|harness\.md)$/;
// packages/content/lessons/linux/ro/awk-setup.json -> linux/awk (its
// playgrounds' git/git-status-play.json -> git/git-status too)
const TERMINAL_LESSON_FILE = new RegExp(
  `^packages/content/lessons/(${TERMINAL_COURSE_KEYS.join('|')})/(?:ro/)?([^/]+)-(?:tests\\.json|solution\\.md|setup\\.json|play\\.json)$`,
);
// packages/content/lessons/embedded/ro/blink-code.md -> embedded/blink: an
// embedded lesson's starter is graded too, since it must fail
const EMBEDDED_LESSON_FILE = new RegExp(
  `^packages/content/lessons/(${EMBEDDED_COURSE_KEYS.join('|')})/(?:ro/)?([^/]+)-(?:tests\\.json|solution\\.md|code\\.md)$`,
);
const VARIANT_FILE = /^packages\/content\/variants\/([^/]+)\/([^/]+)\/[^/]+$/;
const MULTI_LESSON_FILE =
  /^packages\/content\/(lessons|algorithms)\/([^/]+)\/(python|c|java)\/(?:ro\/)?([^/]+)-(?:tests\.json|solution\.md|harness\.md)$/;
const MULTI_VARIANT_FILE =
  /^packages\/content\/variants\/([^/]+)\/(python|c|java)\/([^/]+)\/[^/]+$/;

export interface Shard {
  name: string;
  image: string;
  // Where the job builds the image from, when it isn't pulled
  build?: string;
  targets: string;
}

function changedLesson(file: string): string | null {
  const multiLesson = MULTI_LESSON_FILE.exec(file);
  if (multiLesson) {
    const [, root, name, language, slug] = multiLesson;
    const courseKey = root === 'algorithms' ? `algo-${name}` : name;
    if (isMultiLanguage(courseKey)) return `${courseKey}/${language}/${slug}`;
  }
  const multiVariant = MULTI_VARIANT_FILE.exec(file);
  if (multiVariant && isMultiLanguage(multiVariant[1])) return multiVariant.slice(1).join('/');
  const terminalLesson = TERMINAL_LESSON_FILE.exec(file);
  if (terminalLesson) return `${terminalLesson[1]}/${terminalLesson[2]}`;
  const embeddedLesson = EMBEDDED_LESSON_FILE.exec(file);
  if (embeddedLesson) return `${embeddedLesson[1]}/${embeddedLesson[2]}`;
  const lesson = LESSON_FILE.exec(file);
  if (lesson) {
    const [, root, lang, slug] = lesson;
    return `${root === 'algorithms' ? `algo-${lang}` : lang}/${slug}`;
  }
  const variant = VARIANT_FILE.exec(file);
  return variant ? `${variant[1]}/${variant[2]}` : null;
}

// trees-graphs/c/trees -> trees-graphs/c, java/hashmap -> java.
function courseOf(lesson: string): string {
  const [courseKey, language] = lesson.split('/');
  return isMultiLanguage(courseKey) ? `${courseKey}/${language}` : courseKey;
}

// A course with no folder yet (one being built) has no lessons
function lessonsOf(courseKey: string): string[] {
  const [key, language] = courseKey.split('/');
  const dir = contentDir(key, language);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('-tests.json'))
    .map((f) => `${courseKey}/${f.slice(0, -'-tests.json'.length)}`)
    .sort();
}

export function planChecks(changed: string[], all = false): Shard[] {
  const touched = (files: string[]) =>
    changed.some((f) =>
      files.some((w) => (w.endsWith('/') ? f.startsWith(w) && !/\.test\.[jt]s$/.test(f) : f === w)),
    );
  const engine = touched(ENGINE_FILES);
  const self = touched(SELF_FILES);
  const shards: Shard[] = [];
  for (const runtime of Object.keys(COURSES) as Runtime[]) {
    const courses = COURSES[runtime];
    const whole = all || engine || touched(RUNTIME_FILES[runtime]);
    // lesson -> the one language to grade, or null for EN and RO.
    const targets = new Map<string, 'en' | null>();
    if (whole) {
      for (const lesson of courses.flatMap(lessonsOf)) targets.set(lesson, all ? null : 'en');
    } else if (self) {
      const first = lessonsOf(courses[0])[0];
      if (first) targets.set(first, 'en');
    }
    for (const lesson of changed.map(changedLesson)) {
      if (lesson && courses.includes(courseOf(lesson))) targets.set(lesson, null);
    }
    if (targets.size === 0) continue;

    const args = [...targets].sort().map(([lesson, lang]) => (lang ? `${lesson}:${lang}` : lesson));
    const perShard = Math.max(1, Math.floor(SHARD_SECONDS / SECONDS_PER_LESSON[runtime]));
    const count = Math.ceil(args.length / perShard);
    const image = runtime === TERMINAL ? LINUX_SANDBOX_IMAGE : getRuntime(runtime)!.image;
    const build = BUILT_IMAGES[runtime];
    for (let i = 0; i < count; i++) {
      shards.push({
        name: count > 1 ? `${runtime} ${i + 1}/${count}` : runtime,
        image,
        ...(build ? { build } : {}),
        targets: args.filter((_, j) => j % count === i).join(' '),
      });
    }
  }
  return shards;
}

/* v8 ignore start */
// Run as a CLI (the workflow's plan step) but stay importable by the unit test.
const invokedPath = process.argv[1] ? fs.realpathSync(process.argv[1]) : '';
if (invokedPath === fileURLToPath(import.meta.url)) {
  const all = process.argv.includes('--all');
  const changed = all ? [] : fs.readFileSync(0, 'utf8').split('\n').filter(Boolean);
  const shards = planChecks(changed, all);
  for (const s of shards) console.error(`${s.name}: ${s.targets.split(' ').length} target(s)`);
  console.log(JSON.stringify({ include: shards }));
}
/* v8 ignore stop */
