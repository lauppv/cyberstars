import { randomUUID } from 'crypto';
import {
  LANIAKEA_COURSE,
  QUIZ_FORMS,
  QUIZ_IDLE_MS,
  RECAP_PLANETS,
  RECAP_QUESTIONS,
  nextRecapAt,
  type RecapAnswerResult,
  type RecapView,
  type QuizReply,
} from '@cyberstars/shared/laniakea';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import * as laniakeaRepo from '../repositories/laniakea.repository.js';
import type { RecapPlanetRow, RecapRow, StoredRecap } from '../repositories/laniakea.repository.js';
import { loadQuiz, quizPlanets, type QuizSpec } from './laniakea-quiz.js';
import {
  afterRecap,
  answerOf,
  askQuestions,
  askedAs,
  completedLessons,
  dayMs,
  drawQuestions,
  fits,
  formAt,
  onBoard,
  optionsAt,
  planetView,
  questionOf,
  questionView,
  questionsFor,
  shownAt,
  unlocked,
} from './laniakea.service.js';

// The recap: one mixed test over the planets ready to grow, RECAP_QUESTIONS
// about each. It is kept on the student, not on a planet, and a planet grows as
// soon as the last question about it is answered, if all of them were answered
// right. Every question is asked and nothing is ever taken back.

// A planet's questions: the English ones, which hold the ids and the right
// answers, and the ones the student reads.
interface Pool {
  spec: QuizSpec;
  shown: QuizSpec;
}

function poolOf(slug: string, lang: 'en' | 'ro'): Pool {
  const spec = questionsFor(slug);
  return { spec, shown: loadQuiz(slug, lang) ?? spec };
}

function poolsOf(slugs: string[], lang: 'en' | 'ro'): Map<string, Pool> {
  return new Map(slugs.map((slug) => [slug, poolOf(slug, lang)]));
}

// The planets of a new recap, out of those `ready`, each with the time its
// recap opened: the one landed on, if it is ready, then the ones ready longest.
export function pickPlanets(
  ready: { slug: string; since: Date }[],
  landed: string | null,
  max = RECAP_PLANETS,
): string[] {
  const byWait = [...ready].sort((a, b) => a.since.getTime() - b.since.getTime());
  return [...byWait.filter((p) => p.slug === landed), ...byWait.filter((p) => p.slug !== landed)]
    .slice(0, max)
    .map((p) => p.slug);
}

// The groups' items mixed: the first of each group, then the second of each,
// the groups in a random order, so two of one group stand apart.
export function interleave<T>(groups: T[][], random = Math.random): T[] {
  const order = groups
    .map((group) => ({ group, key: random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ group }) => group);
  const mixed: T[] = [];
  for (let round = 0; order.some((group) => round < group.length); round++) {
    for (const group of order) if (round < group.length) mixed.push(group[round]);
  }
  return mixed;
}

// The planets whose recap is open, among those the board shows the student.
function readyPlanets(
  rows: RecapPlanetRow[],
  done: Set<string>,
  quizzes: Set<string>,
  now: Date,
  day: number,
): { slug: string; since: Date; row: RecapPlanetRow }[] {
  return rows.flatMap((row) => {
    const since = nextRecapAt(row.level, row.passedAt, day);
    return since && since <= now && onBoard(row.lessonSlug, done, quizzes)
      ? [{ slug: row.lessonSlug, since, row }]
      : [];
  });
}

// The recap still going on, with its planets' questions: untouched for less
// than QUIZ_IDLE_MS and drawn from questions its planets still have.
function liveRecap(
  row: RecapRow,
  now: Date,
): { recap: StoredRecap; pools: Map<string, Pool> } | null {
  const { recap, recapAt } = row;
  if (!recap || !recapAt || now.getTime() - recapAt.getTime() >= QUIZ_IDLE_MS) return null;
  let pools: Map<string, Pool>;
  try {
    pools = poolsOf(recap.planets, recap.lang ?? 'en');
  } catch (err) {
    // a planet that lost its questions since
    if (err instanceof AppError) return null;
    throw err;
  }
  const whole = recap.ids.every((id, i) => questionOf(pools.get(recap.slugs[i])!.spec, id));
  return whole ? { recap, pools } : null;
}

function recapView(recap: StoredRecap, pools: Map<string, Pool>): RecapView {
  const at = (i: number) => pools.get(recap.slugs[i])!;
  return {
    key: recap.key,
    planets: recap.planets,
    grown: recap.grown,
    questions: recap.ids.map((_, i) => ({
      ...questionView(recap.slugs[i], recap, i, at(i).spec, at(i).shown),
      planet: recap.slugs[i],
    })),
    answers: recap.answers.map((reply, i) => answerOf(recap, i, reply, at(i).spec, at(i).shown)),
  };
}

// Opens a recap over the planets ready to grow, or the one already going on,
// which picks up where it was. `landed` is the planet the student landed on to
// start it: when it is ready it is in the recap for sure, so a recap going on
// without it is drawn again, unless a question of it was answered already. It
// asks only in the ways of `known`, those the page can show.
export async function startRecap(
  userId: number,
  lang: 'en' | 'ro',
  landed: string | null,
  now = new Date(),
  known: readonly string[] = QUIZ_FORMS,
): Promise<RecapView> {
  const done = await completedLessons(userId);
  if (!unlocked(done)) throw new AppError(403, 'Laniakea is still locked');
  const quizzes = new Set(quizPlanets());
  const day = dayMs();

  return laniakeaRepo.withRecap(userId, LANIAKEA_COURSE, (row) => {
    const ready = readyPlanets(row.planets, done, quizzes, now, day);
    const live = liveRecap(row, now);
    const left = ready.some((p) => p.slug === landed) && !live?.recap.planets.includes(landed!);
    if (live && (live.recap.answers.length > 0 || !left)) {
      const recap = askedAs(live.recap, known, (i) => {
        const { spec, shown } = live.pools.get(live.recap.slugs[i])!;
        return shownAt(live.recap, i, spec, shown);
      });
      return {
        change: recap === live.recap ? null : { recap: { recap, recapAt: row.recapAt } },
        result: recapView(recap, live.pools),
      };
    }
    if (ready.length === 0) throw new AppError(409, 'No planet is ready to grow');

    const planets = pickPlanets(ready, landed);
    const pools = poolsOf(planets, lang);
    const rows = new Map(ready.map((p) => [p.slug, p.row]));
    // Each planet's questions through its own rotation, then all of them mixed
    const draws = planets.map((slug) => ({
      slug,
      ...drawQuestions(pools.get(slug)!.spec.questions, rows.get(slug)!.seen, RECAP_QUESTIONS),
    }));
    const drawn = interleave(draws.map(({ slug, ids }) => ids.map((id) => ({ slug, id }))));
    const asked = askQuestions(
      drawn.map(({ slug, id }) => {
        const { spec, shown } = pools.get(slug)!;
        const q = questionOf(spec, id)!;
        return { q, shown: questionOf(shown, id) ?? q };
      }),
      known,
    );
    const recap: StoredRecap = {
      key: randomUUID(),
      planets,
      grown: [],
      slugs: asked.from.map((i) => drawn[i].slug),
      ids: asked.from.map((i) => drawn[i].id),
      orders: asked.orders,
      answers: [],
      forms: asked.forms,
      lang,
    };
    return {
      change: {
        recap: { recap, recapAt: now },
        planets: draws.map(({ slug, seen }) => ({ lessonSlug: slug, seen })),
      },
      result: recapView(recap, pools),
    };
  });
}

// Answers the recap's next question. The right answer comes back at once, and
// with the last answer about a planet, the planet as it now stands: a step up
// when all of its questions were answered right, as it was otherwise. The
// recap is done after its last question. The same answer sent again gets the
// same reply, and each new answer counts for its question.
export async function answerRecap(
  userId: number,
  key: string,
  index: number,
  reply: QuizReply,
  now = new Date(),
): Promise<RecapAnswerResult> {
  const day = dayMs();

  return laniakeaRepo.withRecap<RecapAnswerResult>(userId, LANIAKEA_COURSE, (row) => {
    const live = liveRecap(row, now);
    if (!live || live.recap.key !== key) throw new AppError(404, 'This test is over');
    const { recap, pools } = live;
    if (index > recap.answers.length) throw new AppError(409, 'Answer the questions in order');
    const slug = recap.slugs[index];
    const { spec, shown } = pools.get(slug)!;
    const planet = row.planets.find((p) => p.lessonSlug === slug)!;
    // The questions about this planet, and whether the answers given are right
    const own = recap.slugs.flatMap((s, i) => (s === slug ? [i] : []));
    const correct = (answers: QuizReply[], i: number) => {
      const pool = pools.get(recap.slugs[i])!;
      return answerOf(recap, i, answers[i], pool.spec, pool.shown).correct;
    };
    const view = (p: Pick<RecapPlanetRow, 'level' | 'passedAt' | 'retryAt'>) =>
      planetView(slug, p, true, true, now, day);

    if (index < recap.answers.length) {
      const decided = own.every((i) => i < recap.answers.length);
      return {
        change: null,
        result: {
          ...answerOf(recap, index, recap.answers[index], spec, shown),
          status: 'active',
          planet: decided && index === Math.max(...own) ? view(planet) : null,
          grew: index === Math.max(...own) && recap.grown.includes(slug),
        },
      };
    }
    const q = shownAt(recap, index, spec, shown);
    if (!fits(recap, index, reply, q))
      throw new AppError(400, "This answer doesn't fit the question");

    const answers = [...recap.answers, reply];
    const answer = answerOf(recap, index, reply, spec, shown);
    const seen = planet.seen.includes(recap.ids[index])
      ? planet.seen
      : [...planet.seen, recap.ids[index]];
    const decided = own.every((i) => i < answers.length);
    const step =
      decided && own.every((i) => correct(answers, i))
        ? afterRecap(planet.level, planet.passedAt, now, day)
        : null;
    // Growing also ends the hold a failed practice left on the planet
    const moved = step && { ...step, retryAt: null };
    const grown = moved ? [...recap.grown, slug] : recap.grown;
    const done = answers.length === recap.ids.length;
    return {
      change: {
        recap: done
          ? { recap: null, recapAt: null }
          : { recap: { ...recap, answers, grown }, recapAt: now },
        planets: [{ lessonSlug: slug, seen, ...moved }],
        // Counted once, here, since an answer sent again comes back above.
        counted: {
          lessonSlug: slug,
          questionId: recap.ids[index],
          pick:
            formAt(recap, index, q) === 'choose'
              ? optionsAt(recap, index, q)[reply as number]
              : null,
          correct: answer.correct,
        },
        grew: moved ? [{ lessonSlug: slug, passedAt: now }] : [],
      },
      result: {
        ...answer,
        status: done ? 'done' : 'active',
        planet: decided ? view({ ...planet, ...moved }) : null,
        grew: moved !== null,
      },
    };
  });
}
