// Laniakea, the explorer game: every lesson of a course is a planet. A student
// conquers a planet by passing a test of questions on its lesson, then grows it
// through recaps after longer and longer breaks, until it is theirs for good. Shared by client and server so the rules shown
// and the rules enforced can never disagree.

// The course whose lessons are the planets.
export const LANIAKEA_COURSE = 'python';

// The course's first lessons are too short for a pool of questions each, so
// they make one planet, First steps, and completing them, those and not any
// others, opens the game. It keeps the first lesson's slug, so a student's
// planet and its questions stay where that lesson's were.
export const FIRST_STEPS_LESSONS = 6;

// The planets of a course's lessons, given in their order: First steps, then
// one for each lesson after it.
export function planetLessons(slugs: string[]): { slug: string; lessons: string[] }[] {
  const first = slugs.slice(0, FIRST_STEPS_LESSONS);
  return [
    ...(first.length ? [{ slug: first[0], lessons: first }] : []),
    ...slugs.slice(FIRST_STEPS_LESSONS).map((slug) => ({ slug, lessons: [slug] })),
  ];
}

// A course's chapters, which the game draws as constellations: the planets up
// to each recap and the recap's own, named by the recap's planet. The planets
// after the last recap close no chapter, so they are in none.
const RECAP_PREFIX = 'recap-';

export function planetChapters(planets: string[]): { slug: string; planets: string[] }[] {
  const chapters: { slug: string; planets: string[] }[] = [];
  let open: string[] = [];
  for (const slug of planets) {
    open.push(slug);
    if (slug.startsWith(RECAP_PREFIX)) {
      chapters.push({ slug, planets: open });
      open = [];
    }
  }
  return chapters;
}

// A recap lesson teaches nothing new and a project uses what came before it.
// So a planet of either that has no questions of its own asks other planets':
// a recap those of its chapter's other planets, a project those of every planet
// before it. Any other planet asks only its own, so it has no sources.
const PROJECT_PREFIX = 'project-';

export type QuizSource = 'chapter' | 'before';

export function quizSources(
  planets: string[],
  slug: string,
): { from: QuizSource; planets: string[] } | null {
  const at = planets.indexOf(slug);
  if (at < 0) return null;
  if (slug.startsWith(RECAP_PREFIX)) {
    const chapter = planetChapters(planets).find((c) => c.slug === slug)!;
    return { from: 'chapter', planets: chapter.planets.filter((p) => p !== slug) };
  }
  if (slug.startsWith(PROJECT_PREFIX)) return { from: 'before', planets: planets.slice(0, at) };
  return null;
}

// In a pool borrowed from other planets a question is named by the planet that
// owns it and its id there, so it keeps one name for good wherever it is
// asked, and ids that repeat from lesson to lesson (q1) stay apart.
const OWNER_MARK = '/';

export function borrowedId(planet: string, id: string): string {
  return planet + OWNER_MARK + id;
}

// The planet a question asked on `planet` belongs to, and its id there.
export function questionOwner(planet: string, id: string): { planet: string; id: string } {
  const at = id.indexOf(OWNER_MARK);
  return at < 0 ? { planet, id } : { planet: id.slice(0, at), id: id.slice(at + 1) };
}

// The ranks a student climbs by conquering planets, each with the number of
// planets that brings it. A planet is never lost, so neither is a rank.
const RANKS = [
  { key: 'cadet', planets: 0 },
  { key: 'pilot', planets: 1 },
  { key: 'captain', planets: 5 },
  { key: 'commander', planets: 15 },
  { key: 'admiral', planets: 30 },
] as const;

export type Rank = (typeof RANKS)[number]['key'];

// The rank `owned` planets bring, and the next one with how many planets are
// still to conquer for it, or null at the last rank.
export function rankOf(owned: number): { rank: Rank; next: { rank: Rank; left: number } | null } {
  let at = 0;
  while (at + 1 < RANKS.length && RANKS[at + 1].planets <= owned) at++;
  const next = RANKS[at + 1];
  return {
    rank: RANKS[at].key,
    next: next ? { rank: next.key, left: next.planets - owned } : null,
  };
}

// A test: QUIZ_LENGTH questions drawn from the lesson's pool, four options
// each. It ends as soon as QUIZ_OUT answers are wrong, since it can no longer
// reach QUIZ_PASS right ones; otherwise every question is asked.
export const QUIZ_LENGTH = 6;
export const QUIZ_OPTIONS = 4;

// The rule comes from a test's own length, so a test drawn when tests were
// longer still ends as it began: three fifths of its questions pass it, rounded
// up (4 of 6, 6 of 10), and it is out once that can no longer be reached (3
// wrong of 6, 5 of 10).
export function quizPass(length: number): number {
  return Math.ceil((length * 3) / 5);
}

export function quizOut(length: number): number {
  return length - quizPass(length) + 1;
}

export const QUIZ_PASS = quizPass(QUIZ_LENGTH);
export const QUIZ_OUT = quizOut(QUIZ_LENGTH);

// A test takes at most QUIZ_SAME_TEXT questions with the same text, when its
// planet's pool lets it. So a pool holds no text on more than that share of
// it, 33 of 100, and every test of a round can keep the limit.
export const QUIZ_SAME_TEXT = 2;

// The ways a question can be asked: picking one of its four options, typing
// the answer, clicking the line of the code the question asks for, putting a
// program's lines in order, or saying whether a program prints what is shown.
// A test mixes them, as far as its questions allow. The page names these when
// it opens a test, so a page from before a way existed is never asked that way.
export const QUIZ_FORMS = ['choose', 'type', 'click-line', 'order', 'true-false'] as const;
export type QuizForm = (typeof QUIZ_FORMS)[number];

// What a typed answer is: what the code prints, the value a variable holds at
// the end, or the name of the error that stops the code.
export type TypedAnswer = 'output' | 'value' | 'error';

// A failed test opens the next try this much later. A test left untouched this
// long is dropped, so it never holds the planet.
export const QUIZ_RETRY_MS = 5 * 60 * 1000;
export const QUIZ_IDLE_MS = 30 * 60 * 1000;

// The days a conquered planet waits before each recap. Once the wait is over
// the planet is ready to grow, and the recap moves it one step up; a test on
// the planet itself is practice and changes nothing. A planet whose last recap
// is passed is the student's for good.
export const RECAP_DAYS: readonly number[] = [1, 2, 4, 8, 16, 32, 64];

// The recap is one mixed test over the planets ready to grow: RECAP_QUESTIONS
// from each of at most RECAP_PLANETS planets, the ones ready longest first.
// A planet grows when every question about it is answered right; otherwise it
// stays ready, with nothing lost and no wait. Every question is asked: a recap
// has no failing.
export const RECAP_PLANETS = 5;
export const RECAP_QUESTIONS = 2;

// A planet's level counts the tests that moved it: 0 not conquered yet, 1 just
// conquered, FOREVER_LEVEL once every recap is passed.
export const FOREVER_LEVEL = RECAP_DAYS.length + 1;

export const DAY_MS = 24 * 60 * 60 * 1000;

// When the planet's next recap opens, or null when there is none to wait for:
// not conquered yet, or kept for good.
export function nextRecapAt(level: number, passedAt: Date | null, dayMs = DAY_MS): Date | null {
  if (!passedAt || level < 1 || level >= FOREVER_LEVEL) return null;
  return new Date(passedAt.getTime() + RECAP_DAYS[level - 1] * dayMs);
}

export interface LaniakeaPlanet {
  slug: string;
  // Its lessons are completed, so the planet can be conquered.
  lessonDone: boolean;
  // The lesson has questions; without them the planet waits.
  hasQuiz: boolean;
  level: number;
  // ISO times: the last pass that moved the planet, when its next recap opens,
  // and, after a failed test, when the next try opens (null once it has).
  passedAt: string | null;
  nextRecapAt: string | null;
  retryAt: string | null;
}

export interface LaniakeaState {
  courseKey: string;
  unlocked: boolean;
  // First steps' lessons completed, against the number that opens the game.
  lessonsDone: number;
  unlockAt: number;
  // The first of those lessons still to do, where the locked game leads, or
  // null once they are all done.
  nextLesson: string | null;
  // The server's clock, so countdowns don't follow a wrong one on the device.
  serverNow: string;
  // Every planet of the course, in its lessons' order.
  planets: LaniakeaPlanet[];
}

// What a planet's test is for: the first conquest, or practice, which changes
// nothing.
export type QuizMode = 'conquer' | 'practice';

interface QuizQuestionBase {
  text: string;
  // A snippet the question is about, shown as code.
  code: string | null;
  // What a program prints, shown under the code: the output the student has to
  // get with a line, a value or a whole program.
  output: string | null;
  // The planet the question belongs to, when the planet tested borrowed it.
  owner?: string;
}

// A question as the test asks it: with its options, in the order shown, which
// is shuffled for each test; to be answered by typing; by clicking a line of
// its code; by putting `lines`, a program's lines shuffled for each test, in
// the order that prints `output`; or by saying whether `code` prints exactly
// `output`, which it does in about half the tests that ask it so.
export type QuizQuestion =
  | (QuizQuestionBase & { form: 'choose'; options: string[] })
  | (QuizQuestionBase & { form: 'type'; typed: TypedAnswer })
  | (QuizQuestionBase & { form: 'click-line' })
  | (QuizQuestionBase & { form: 'order'; lines: string[] })
  | (QuizQuestionBase & { form: 'true-false' });

// What the student gives for a question: the place of the option or of the
// code's line picked, as shown, the text typed, the places of the shown lines
// in the order they were put, or true or false.
export type QuizReply = number | string | number[] | boolean;

export interface QuizAnswer {
  reply: QuizReply;
  correct: boolean;
  // The right one, given the same way.
  right: QuizReply;
}

export interface QuizView {
  slug: string;
  mode: QuizMode;
  // Where the questions come from, when the planet has none of its own.
  from?: QuizSource;
  questions: QuizQuestion[];
  // The questions answered so far, in order: a test opened again picks up where
  // it was.
  answers: QuizAnswer[];
}

type QuizStatus = 'active' | 'passed' | 'failed';

export interface QuizAnswerResult extends QuizAnswer {
  status: QuizStatus;
  // Once the test is over, the planet as it now stands, and whether the test
  // moved it up.
  planet: LaniakeaPlanet | null;
  leveledUp: boolean;
}

// A question of the recap, with the planet it is about.
type RecapQuestion = QuizQuestion & { planet: string };

export interface RecapView {
  // Names this test, so an answer meant for an earlier one is told apart.
  key: string;
  // The planets in the test, in the order they were picked, and those of them
  // that have grown in it so far.
  planets: string[];
  grown: string[];
  questions: RecapQuestion[];
  // The questions answered so far, in order: a recap opened again picks up
  // where it was.
  answers: QuizAnswer[];
}

export interface RecapAnswerResult extends QuizAnswer {
  // Done after the last question.
  status: 'active' | 'done';
  // Once the last question about its planet is answered, the planet as it now
  // stands, and whether it grew.
  planet: LaniakeaPlanet | null;
  grew: boolean;
}
