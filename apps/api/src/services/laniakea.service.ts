import {
  DAY_MS,
  FOREVER_LEVEL,
  LANIAKEA_COURSE,
  QUIZ_FORMS,
  QUIZ_IDLE_MS,
  QUIZ_LENGTH,
  QUIZ_RETRY_MS,
  QUIZ_SAME_TEXT,
  nextRecapAt,
  questionOwner,
  quizOut,
  quizSources,
  type LaniakeaPlanet,
  type LaniakeaState,
  type QuizAnswer,
  type QuizAnswerResult,
  type QuizForm,
  type QuizMode,
  type QuizQuestion,
  type QuizReply,
  type QuizView,
} from '@cyberstars/shared/laniakea';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import * as progressRepo from '../repositories/progress.repository.js';
import * as laniakeaRepo from '../repositories/laniakea.repository.js';
import type { PlanetRow, StoredQuiz } from '../repositories/laniakea.repository.js';
import { config } from '../config/index.js';
import { loadQuiz, quizPlanets, type PoolQuestion, type QuizSpec } from './laniakea-quiz.js';
import { PLANET_LIST } from './laniakea-planets.js';
import {
  assignForms,
  claimOf,
  closestOrder,
  formsOf,
  lineOf,
  orderRight,
  puzzleOf,
  showable,
  shownOrder,
  shuffle,
  spreadForms,
  typedAnswer,
  typedRight,
} from './laniakea-forms.js';

const PLANETS = new Map(PLANET_LIST.map((p) => [p.slug, p.lessons]));
const PLANET_ORDER = PLANET_LIST.map((p) => p.slug);
const FIRST_STEPS = PLANET_LIST[0].lessons;

// A shorter day lets a recap be tried out on dev without waiting for it; prod
// always counts real days.
export function dayMs(): number {
  const override = Number(process.env.LANIAKEA_DAY_MS);
  return !config.isProduction && override > 0 ? override : DAY_MS;
}

type Drawable = Pick<PoolQuestion, 'id' | 'template' | 'text'>;

function counter(questions: Drawable[], key: (q: Drawable) => string) {
  const counts = new Map<string, number>();
  for (const q of questions) counts.set(key(q), (counts.get(key(q)) ?? 0) + 1);
  return (q: Drawable) => counts.get(key(q)) ?? 0;
}

// The planet a question of a borrowed pool comes from. A planet's own
// questions all come from one.
const sourceOf = (q: Drawable) => questionOwner('', q.id).planet;

// Fills a test of `n` with questions of `from` after those `taken`: no two
// from one template and at most QUIZ_SAME_TEXT with the same text. The limits are
// spread over the `round` the questions belong to: a template or a text with
// more questions in it than the round has tests takes its share of each one.
// The questions whose template and text have the most in the round tend to
// come first, so the round's last tests aren't left with several of one. A
// borrowed pool's test also takes an even share from each planet the round
// still has questions of, so it spreads over them. When the limits can't fill
// the test, that share gives way, then the text one, then the template one.
function fillTest(from: Drawable[], taken: Drawable[], n: number, round: Drawable[]): Drawable[] {
  const tests = Math.max(1, Math.ceil(round.length / n));
  const inTemplate = counter(round, (q) => q.template);
  const withText = counter(round, (q) => q.text);
  const share = Math.ceil(n / new Set(round.map(sourceOf)).size);
  // A random order, each question weighted by how much its template and its
  // text hold (Efraimidis and Spirakis' weighted sampling)
  const order = from
    .map((q) => ({ q, key: Math.random() ** (1 / (inTemplate(q) * withText(q))) }))
    .sort((a, b) => b.key - a.key)
    .map(({ q }) => q);

  const test: Drawable[] = [];
  const templates = new Map<string, number>();
  const texts = new Map<string, number>();
  const sources = new Map<string, number>();
  const add = (q: Drawable) => {
    test.push(q);
    templates.set(q.template, (templates.get(q.template) ?? 0) + 1);
    texts.set(q.text, (texts.get(q.text) ?? 0) + 1);
    sources.set(sourceOf(q), (sources.get(sourceOf(q)) ?? 0) + 1);
  };
  taken.forEach(add);
  const templateFull = (q: Drawable) =>
    (templates.get(q.template) ?? 0) >= Math.ceil(inTemplate(q) / tests);
  const textFull = (q: Drawable) =>
    (texts.get(q.text) ?? 0) >= Math.max(QUIZ_SAME_TEXT, Math.ceil(withText(q) / tests));
  const sourceFull = (q: Drawable) => (sources.get(sourceOf(q)) ?? 0) >= share;
  for (const limits of [
    [templateFull, textFull, sourceFull],
    [templateFull, textFull],
    [templateFull],
    [],
  ]) {
    for (const q of order) {
      if (test.length >= n) break;
      if (!test.includes(q) && !limits.some((full) => full(q))) add(q);
    }
  }
  return test;
}

// The questions of a new test: `n` the student hasn't seen in this round of the
// pool, as fillTest chooses them. When fewer are left, the round starts over:
// those left come first and the rest are drawn from the others, so no question
// shows twice in a test.
export function drawQuestions(
  pool: Drawable[],
  seen: string[],
  n: number,
): { ids: string[]; seen: string[] } {
  const ids = new Set(pool.map((q) => q.id));
  const seenSet = new Set(seen.filter((id) => ids.has(id)));
  const unseen = pool.filter((q) => !seenSet.has(q.id));
  const goesOn = unseen.length >= n;
  const test = goesOn
    ? fillTest(unseen, [], n, unseen)
    : fillTest(
        pool.filter((q) => seenSet.has(q.id)),
        unseen,
        n,
        pool,
      );
  return { ids: shuffle(test).map((q) => q.id), seen: goesOn ? [...seenSet] : [] };
}

// Where a pass leaves the planet: conquered, a step up once its recap is open,
// or as it was for practice and for a planet kept for good.
export function afterPass(
  level: number,
  passedAt: Date | null,
  now: Date,
  day = DAY_MS,
): { level: number; passedAt: Date | null; leveledUp: boolean } {
  if (level < 1) return { level: 1, passedAt: now, leveledUp: true };
  const opens = nextRecapAt(level, passedAt, day);
  if (opens && opens <= now) return { level: level + 1, passedAt: now, leveledUp: true };
  return { level, passedAt, leveledUp: false };
}

export function quizMode(level: number, passedAt: Date | null, now: Date, day = DAY_MS): QuizMode {
  if (level < 1) return 'conquer';
  if (level >= FOREVER_LEVEL) return 'practice';
  const opens = nextRecapAt(level, passedAt, day);
  return opens && opens <= now ? 'recap' : 'practice';
}

export function planetView(
  slug: string,
  row: Pick<PlanetRow, 'level' | 'passedAt' | 'retryAt'> | undefined,
  lessonDone: boolean,
  hasQuiz: boolean,
  now: Date,
  day = DAY_MS,
): LaniakeaPlanet {
  const level = row?.level ?? 0;
  const passedAt = row?.passedAt ?? null;
  const retryAt = row?.retryAt && row.retryAt > now ? row.retryAt : null;
  return {
    slug,
    lessonDone,
    hasQuiz,
    level,
    passedAt: passedAt?.toISOString() ?? null,
    nextRecapAt: nextRecapAt(level, passedAt, day)?.toISOString() ?? null,
    retryAt: retryAt?.toISOString() ?? null,
  };
}

function questionOf(spec: QuizSpec, id: string) {
  return spec.questions.find((q) => q.id === id);
}

// How the test asks its question at `index`, `q` as the student reads it: the
// way it was drawn with, unless the question can no longer be asked so, or
// what the test kept to show isn't what that way shows.
function formAt(quiz: StoredQuiz, index: number, q: PoolQuestion): QuizForm {
  const form = quiz.forms?.[index] ?? 'choose';
  return formsOf(q).includes(form) && showable(q, form, quiz.orders[index]) ? form : 'choose';
}

// The places of the question's options in the order the test shows them: as
// the file has them when the test kept its lines' places instead and the
// question can no longer be put in order.
function optionsAt(quiz: StoredQuiz, index: number, q: PoolQuestion): number[] {
  const order = quiz.orders[index];
  return showable(q, 'choose', order) ? order : q.options.map((_, k) => k);
}

// The question at `index` in the language the test is read in.
function shownAt(quiz: StoredQuiz, index: number, spec: QuizSpec, shown: QuizSpec) {
  return questionOf(shown, quiz.ids[index]) ?? questionOf(spec, quiz.ids[index])!;
}

// The right reply to the test's question at `index`, given as `reply` is, and
// whether `reply` is it.
function answerOf(
  quiz: StoredQuiz,
  index: number,
  reply: QuizReply,
  spec: QuizSpec,
  shown: QuizSpec,
): QuizAnswer {
  const q = shownAt(quiz, index, spec, shown);
  const form = formAt(quiz, index, q);
  const rightText = q.options[q.answer];
  if (form === 'type') {
    const correct = typeof reply === 'string' && typedRight(typedAnswer(q)!, reply, rightText);
    return { reply, correct, right: rightText };
  }
  if (form === 'order') {
    // The lines' places in the program, as shown and as the reply puts them
    const puzzle = puzzleOf(q)!;
    const lines = quiz.orders[index];
    const placed = showable(q, form, reply) ? reply.map((place) => lines[place]) : [];
    // Another order may print the same, so a right reply is its own right one
    if (orderRight(puzzle, placed)) return { reply, correct: true, right: reply };
    const right = closestOrder(puzzle, placed).map((line) => lines.indexOf(line));
    return { reply, correct: false, right };
  }
  if (form === 'true-false') {
    // True when the option the question was made with is the right one
    const right = optionsAt(quiz, index, q)[0] === questionOf(spec, quiz.ids[index])!.answer;
    return { reply, correct: reply === right, right };
  }
  const right =
    form === 'click-line'
      ? lineOf(q.code!, rightText)
      : optionsAt(quiz, index, q).indexOf(questionOf(spec, quiz.ids[index])!.answer);
  return { reply, correct: reply === right, right };
}

// A test going on, for a page that can ask only in the ways of `known`: each
// question still to answer that another page drew in a way this one can't show
// is asked with its options instead. The same test when there is none.
function askedAs(
  quiz: StoredQuiz,
  known: readonly string[],
  spec: QuizSpec,
  shown: QuizSpec,
): StoredQuiz {
  const unknown = (form: QuizForm, i: number) =>
    i >= quiz.answers.length && form !== 'choose' && !known.includes(form);
  if (!quiz.forms?.some(unknown)) return quiz;
  return {
    ...quiz,
    forms: quiz.forms.map((form, i) => (unknown(form, i) ? 'choose' : form)),
    orders: quiz.orders.map((order, i) =>
      unknown(quiz.forms![i], i) ? shownOrder(shownAt(quiz, i, spec, shown), 'choose') : order,
    ),
  };
}

// A reply that fits the question at `index`: an option's place, a line's
// place in the code, a text, the shown lines' places in another order, or
// true or false.
function fits(quiz: StoredQuiz, index: number, reply: QuizReply, q: PoolQuestion): boolean {
  const form = formAt(quiz, index, q);
  if (form === 'type') return typeof reply === 'string';
  if (form === 'order') return showable(q, form, reply);
  if (form === 'true-false') return typeof reply === 'boolean';
  const count = form === 'click-line' ? q.code!.split('\n').length : q.options.length;
  return typeof reply === 'number' && Number.isInteger(reply) && reply >= 0 && reply < count;
}

// The test as the student sees it: each question in the test's language, asked
// as drawn, its options or its lines shuffled as drawn, and the answers so far.
function quizView(
  slug: string,
  mode: QuizMode,
  quiz: StoredQuiz,
  spec: QuizSpec,
  shown: QuizSpec,
): QuizView {
  // A test of borrowed questions says where they come from, and each one the
  // planet it belongs to, for a report about it
  const owners = quiz.ids.map((id) => questionOwner(slug, id).planet);
  const from = owners.some((owner) => owner !== slug)
    ? quizSources(PLANET_ORDER, slug)?.from
    : undefined;
  return {
    slug,
    mode,
    ...(from && { from }),
    questions: quiz.ids.map((_, i): QuizQuestion => {
      const q = shownAt(quiz, i, spec, shown);
      const base = {
        text: q.text,
        code: q.code,
        output: q.output,
        ...(owners[i] !== slug && { owner: owners[i] }),
      };
      const form = formAt(quiz, i, q);
      if (form === 'type') return { ...base, form, typed: typedAnswer(q)! };
      if (form === 'click-line') return { ...base, form };
      if (form === 'order') {
        const { lines, output } = puzzleOf(q)!;
        return {
          ...base,
          code: null,
          output,
          form,
          lines: quiz.orders[i].map((k) => lines[k]),
        };
      }
      if (form === 'true-false') {
        return { ...base, ...claimOf(q, optionsAt(quiz, i, q)[0]), form };
      }
      return { ...base, form, options: optionsAt(quiz, i, q).map((k) => q.options[k]) };
    }),
    answers: quiz.answers.map((reply, i) => answerOf(quiz, i, reply, spec, shown)),
  };
}

// A test still going on: untouched for less than QUIZ_IDLE_MS and drawn from
// questions the lesson still has.
function liveQuiz(row: PlanetRow, spec: QuizSpec, now: Date): StoredQuiz | null {
  const { quiz, quizAt } = row;
  if (!quiz || !quizAt || now.getTime() - quizAt.getTime() >= QUIZ_IDLE_MS) return null;
  return quiz.ids.every((id) => questionOf(spec, id)) ? quiz : null;
}

async function completedLessons(userId: number): Promise<Set<string>> {
  const rows = await progressRepo.getByCourse(userId, LANIAKEA_COURSE);
  return new Set(rows.filter((r) => r.completed).map((r) => r.lessonSlug));
}

// The planet's lessons are all completed, so it can be conquered.
function lessonsDone(slug: string, done: Set<string>): boolean {
  return PLANETS.get(slug)!.every((lesson) => done.has(lesson));
}

function unlocked(done: Set<string>): boolean {
  return FIRST_STEPS.every((lesson) => done.has(lesson));
}

// The board can show the planet's recap to the student: the game is open, the
// slug is still a planet and the planet can be flown to.
export function onBoard(slug: string, done: Set<string>, quizzes: Set<string>): boolean {
  return PLANETS.has(slug) && unlocked(done) && lessonsDone(slug, done) && quizzes.has(slug);
}

export async function getState(userId: number, now = new Date()): Promise<LaniakeaState> {
  const [done, rows] = await Promise.all([
    completedLessons(userId),
    laniakeaRepo.listPlanets(userId, LANIAKEA_COURSE),
  ]);
  const quizzes = new Set(quizPlanets());
  const bySlug = new Map(rows.map((r) => [r.lessonSlug, r]));
  const day = dayMs();
  return {
    courseKey: LANIAKEA_COURSE,
    unlocked: unlocked(done),
    lessonsDone: FIRST_STEPS.filter((lesson) => done.has(lesson)).length,
    unlockAt: FIRST_STEPS.length,
    nextLesson: FIRST_STEPS.find((lesson) => !done.has(lesson)) ?? null,
    serverNow: now.toISOString(),
    planets: PLANET_LIST.map(({ slug }) =>
      planetView(slug, bySlug.get(slug), lessonsDone(slug, done), quizzes.has(slug), now, day),
    ),
  };
}

// The planet's questions, its lesson's own or the ones it borrows, the English
// ones holding the ids and right answers every language shares.
function questionsFor(slug: string): QuizSpec {
  const spec = PLANETS.has(slug) ? loadQuiz(slug, 'en') : null;
  if (!spec) throw new AppError(404, 'This planet has no questions yet');
  return spec;
}

// Opens a test on a planet, or the one already going on there, which picks up
// where it was. The planet must be the student's to reach: the game unlocked and
// its lessons completed. It asks only in the ways of `known`, those the page can
// show.
export async function startQuiz(
  userId: number,
  slug: string,
  lang: 'en' | 'ro',
  now = new Date(),
  known: readonly string[] = QUIZ_FORMS,
): Promise<QuizView> {
  if (!PLANETS.has(slug)) throw new AppError(404, 'Planet not found');
  const done = await completedLessons(userId);
  if (!unlocked(done)) throw new AppError(403, 'Laniakea is still locked');
  if (!lessonsDone(slug, done)) throw new AppError(403, 'Finish this lesson to reach its planet');
  const spec = questionsFor(slug);
  const day = dayMs();

  return laniakeaRepo.withPlanet(userId, LANIAKEA_COURSE, slug, (row) => {
    const mode = quizMode(row.level, row.passedAt, now, day);
    const live = liveQuiz(row, spec, now);
    // A test goes on in the language it started in, since a typed answer is
    // checked in it
    if (live) {
      const shown = loadQuiz(slug, live.lang ?? lang) ?? spec;
      const quiz = askedAs(live, known, spec, shown);
      return {
        change: quiz === live ? null : { quiz },
        result: quizView(slug, mode, quiz, spec, shown),
      };
    }
    if (row.retryAt && row.retryAt > now) {
      throw new AppError(409, 'This planet opens for another try soon');
    }
    const shown = loadQuiz(slug, lang) ?? spec;
    const drawn = drawQuestions(spec.questions, row.seen, QUIZ_LENGTH);
    const ways = drawn.ids.map((id) => {
      const q = questionOf(spec, id)!;
      const forms = formsOf(q, questionOf(shown, id) ?? q);
      return forms.filter((form) => form === 'choose' || known.includes(form));
    });
    const forms = assignForms(ways);
    const order = spreadForms(forms);
    const ids = order.map((i) => drawn.ids[i]);
    const asked = order.map((i) => forms[i]);
    const quiz: StoredQuiz = {
      ids,
      orders: ids.map((id, i) =>
        shownOrder(questionOf(shown, id) ?? questionOf(spec, id)!, asked[i]),
      ),
      answers: [],
      forms: asked,
      lang,
    };
    return {
      change: { quiz, quizAt: now, seen: drawn.seen, retryAt: null },
      result: quizView(slug, mode, quiz, spec, shown),
    };
  });
}

// Answers the test's next question. The right answer comes back at once; the
// test ends once it can no longer be passed (quizOut of its own length, so a
// test drawn when tests were longer ends by the rule it began under), a failure
// that holds the planet for QUIZ_RETRY_MS, or after its last question, a pass.
// The same answer sent again gets the same reply. Each new answer also counts
// for its question, for the admin's list of the most missed ones.
export async function answerQuiz(
  userId: number,
  slug: string,
  index: number,
  reply: QuizReply,
  now = new Date(),
): Promise<QuizAnswerResult> {
  const spec = questionsFor(slug);
  const day = dayMs();

  return laniakeaRepo.withPlanet<QuizAnswerResult>(userId, LANIAKEA_COURSE, slug, (row) => {
    const quiz = liveQuiz(row, spec, now);
    if (!quiz) throw new AppError(404, 'This test is over');
    const shown = loadQuiz(slug, quiz.lang ?? 'en') ?? spec;
    if (index < quiz.answers.length) {
      const again = answerOf(quiz, index, quiz.answers[index], spec, shown);
      return {
        change: null,
        result: { ...again, status: 'active', planet: null, leveledUp: false },
      };
    }
    if (index !== quiz.answers.length) throw new AppError(409, 'Answer the questions in order');
    const q = shownAt(quiz, index, spec, shown);
    if (!fits(quiz, index, reply, q))
      throw new AppError(400, "This answer doesn't fit the question");

    const answers = [...quiz.answers, reply];
    const answer = answerOf(quiz, index, reply, spec, shown);
    const wrong = answers.filter((r, i) => !answerOf(quiz, i, r, spec, shown).correct).length;
    const seen = row.seen.includes(quiz.ids[index]) ? row.seen : [...row.seen, quiz.ids[index]];
    const ended = { quiz: null, quizAt: null, seen };
    // Counted once, here, since an answer sent again comes back above.
    const counted = {
      questionId: quiz.ids[index],
      pick: formAt(quiz, index, q) === 'choose' ? optionsAt(quiz, index, q)[reply as number] : null,
      correct: answer.correct,
    };

    if (wrong >= quizOut(quiz.ids.length)) {
      const retryAt = new Date(now.getTime() + QUIZ_RETRY_MS);
      const planet = planetView(slug, { ...row, retryAt }, true, true, now, day);
      return {
        change: { ...ended, retryAt },
        counted,
        result: { ...answer, status: 'failed', planet, leveledUp: false },
      };
    }
    if (answers.length === quiz.ids.length) {
      const moved = afterPass(row.level, row.passedAt, now, day);
      const planet = planetView(
        slug,
        { level: moved.level, passedAt: moved.passedAt, retryAt: null },
        true,
        true,
        now,
        day,
      );
      return {
        change: { ...ended, level: moved.level, passedAt: moved.passedAt, retryAt: null },
        counted,
        // Practice moves nothing, so the activity doesn't count it
        passedAt: moved.leveledUp ? now : undefined,
        result: { ...answer, status: 'passed', planet, leveledUp: moved.leveledUp },
      };
    }
    return {
      change: { quiz: { ...quiz, answers }, quizAt: now, seen },
      counted,
      result: { ...answer, status: 'active', planet: null, leveledUp: false },
    };
  });
}
