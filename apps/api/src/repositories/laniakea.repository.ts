import { Prisma } from '@prisma/client';
import {
  QUIZ_OPTIONS,
  questionOwner,
  type QuizForm,
  type QuizReply,
} from '@cyberstars/shared/laniakea';
import { prisma } from '../config/db.js';

// The test going on, as kept on the planet: its questions by id, each one's
// options in the order shown (positions in the file's list; for a question
// asked by putting its lines in order, the lines' places in the program
// instead; one asked as true or false is made with the first of its options),
// how each is asked, the replies so far (an option or a line as its position
// shown, the text typed, the shown lines' places as put in order, or true or
// false) and the language the student reads it in. A test from before the ways
// of asking and the language were kept has neither: every question chosen from
// its options, in English.
export interface StoredQuiz {
  ids: string[];
  orders: number[][];
  answers: QuizReply[];
  forms?: QuizForm[];
  lang?: 'en' | 'ro';
}

export interface PlanetRow {
  lessonSlug: string;
  level: number;
  passedAt: Date | null;
  retryAt: Date | null;
  seen: string[];
  quiz: StoredQuiz | null;
  quizAt: Date | null;
}

export type PlanetChange = Partial<Omit<PlanetRow, 'lessonSlug'>>;

// One new answer to a question of the planet's pool, by its id there, counted
// without who gave it: `pick` is the option's place in the question's file,
// null when the question wasn't asked with its options.
export interface CountedAnswer {
  questionId: string;
  pick: number | null;
  correct: boolean;
}

const columns = {
  lessonSlug: true,
  level: true,
  passedAt: true,
  retryAt: true,
  seen: true,
  quiz: true,
  quizAt: true,
} as const;

export async function listPlanets(userId: number, courseKey: string): Promise<PlanetRow[]> {
  const rows = await prisma.laniakeaPlanet.findMany({
    where: { userId, courseKey },
    select: columns,
  });
  return rows.map((r) => ({ ...r, quiz: r.quiz as unknown as StoredQuiz | null }));
}

// Runs `decide` on the student's planet, made first if it is new, with the row
// locked for the transaction, so two tabs answering at once take turns. It says
// what to change, if anything, the answer to count, if any, when the planet
// moved, if it did, and what to hand back; it throws to change nothing.
export function withPlanet<T>(
  userId: number,
  courseKey: string,
  lessonSlug: string,
  decide: (row: PlanetRow) => {
    change: PlanetChange | null;
    counted?: CountedAnswer;
    passedAt?: Date;
    result: T;
  },
): Promise<T> {
  return prisma.$transaction(async (tx) => {
    await tx.laniakeaPlanet.createMany({
      data: [{ userId, courseKey, lessonSlug }],
      skipDuplicates: true,
    });
    const [row] = await tx.$queryRaw<
      {
        level: number;
        passed_at: Date | null;
        retry_at: Date | null;
        seen: string[] | null;
        quiz: StoredQuiz | null;
        quiz_at: Date | null;
      }[]
    >`
      SELECT level, passed_at, retry_at, seen, quiz, quiz_at FROM laniakea_planets
      WHERE user_id = ${userId} AND course_key = ${courseKey} AND lesson_slug = ${lessonSlug}
      FOR UPDATE`;
    const { change, counted, passedAt, result } = decide({
      lessonSlug,
      level: row.level,
      passedAt: row.passed_at,
      retryAt: row.retry_at,
      seen: row.seen ?? [],
      quiz: row.quiz,
      quizAt: row.quiz_at,
    });
    if (change) {
      const { quiz, ...rest } = change;
      await tx.laniakeaPlanet.update({
        where: { userId_courseKey_lessonSlug: { userId, courseKey, lessonSlug } },
        data: {
          ...rest,
          ...(quiz !== undefined && {
            quiz: quiz === null ? Prisma.DbNull : (quiz as unknown as Prisma.InputJsonValue),
          }),
        },
      });
    }
    if (counted) await countAnswer(tx, courseKey, lessonSlug, counted);
    if (passedAt)
      await tx.laniakeaPass.create({ data: { userId, courseKey, lessonSlug, passedAt } });
    return result;
  });
}

// Adds the answer to its question's counts, the question's row made by its
// first answer. A question the planet borrowed counts for the planet that owns
// it, so a question has one row wherever it was asked. Postgres counts the
// array from 1.
async function countAnswer(
  tx: Prisma.TransactionClient,
  courseKey: string,
  askedOn: string,
  { questionId: asked, pick, correct }: CountedAnswer,
): Promise<void> {
  const { planet: lessonSlug, id: questionId } = questionOwner(askedOn, asked);
  const picks = Array.from({ length: QUIZ_OPTIONS }, (_, k) => (k === pick ? 1 : 0));
  if (pick === null) {
    await tx.$executeRaw`
      INSERT INTO laniakea_question_stats (course_key, lesson_slug, question_id, answered, wrong, picks)
      VALUES (${courseKey}, ${lessonSlug}, ${questionId}, 1, ${correct ? 0 : 1}, ${picks}::int[])
      ON CONFLICT (course_key, lesson_slug, question_id) DO UPDATE SET
        answered = laniakea_question_stats.answered + 1,
        wrong = laniakea_question_stats.wrong + EXCLUDED.wrong`;
    return;
  }
  const at = pick + 1;
  await tx.$executeRaw`
    INSERT INTO laniakea_question_stats (course_key, lesson_slug, question_id, answered, wrong, picks)
    VALUES (${courseKey}, ${lessonSlug}, ${questionId}, 1, ${correct ? 0 : 1}, ${picks}::int[])
    ON CONFLICT (course_key, lesson_slug, question_id) DO UPDATE SET
      answered = laniakea_question_stats.answered + 1,
      wrong = laniakea_question_stats.wrong + EXCLUDED.wrong,
      picks[${at}::int] = laniakea_question_stats.picks[${at}::int] + 1`;
}

// The recap going on, as kept on the student: a test like a planet's, each
// question with the planet it is about, since it mixes the planets ready to
// grow. `key` names it, so an answer meant for an earlier recap is told apart;
// `planets` are the planets it is about, in the order they were picked, and
// `grown` those of them that grew in it so far.
export interface StoredRecap extends StoredQuiz {
  key: string;
  slugs: string[];
  planets: string[];
  grown: string[];
}

export interface RecapRow {
  recap: StoredRecap | null;
  recapAt: Date | null;
  // Every planet the student has a row for.
  planets: RecapPlanetRow[];
}

export type RecapPlanetRow = Pick<
  PlanetRow,
  'lessonSlug' | 'level' | 'passedAt' | 'retryAt' | 'seen'
>;

// What a step of the recap changes: the test itself (left as it is when not
// given), planets by slug, the answer to count for its planet's question and
// the planets that grew at `passedAt`.
export interface RecapChange {
  recap?: { recap: StoredRecap | null; recapAt: Date | null };
  planets?: (Pick<PlanetRow, 'lessonSlug'> & Partial<Omit<RecapPlanetRow, 'lessonSlug'>>)[];
  counted?: CountedAnswer & { lessonSlug: string };
  grew?: { lessonSlug: string; passedAt: Date }[];
}

// Runs `decide` on the student's recap, with the student's row locked for the
// transaction (made first if it is new), so two tabs take turns, and the
// student's planets locked after it, so a test on one of them can't write its
// questions seen in between. It says what to change and what to hand back; it
// throws to change nothing.
export function withRecap<T>(
  userId: number,
  courseKey: string,
  decide: (row: RecapRow) => { change: RecapChange | null; result: T },
): Promise<T> {
  return prisma.$transaction(async (tx) => {
    await tx.laniakeaPlayer.createMany({ data: [{ userId }], skipDuplicates: true });
    const [player] = await tx.$queryRaw<{ recap: StoredRecap | null; recap_at: Date | null }[]>`
      SELECT recap, recap_at FROM laniakea_players WHERE user_id = ${userId} FOR UPDATE`;
    const planets = await tx.$queryRaw<
      {
        lesson_slug: string;
        level: number;
        passed_at: Date | null;
        retry_at: Date | null;
        seen: string[] | null;
      }[]
    >`
      SELECT lesson_slug, level, passed_at, retry_at, seen FROM laniakea_planets
      WHERE user_id = ${userId} AND course_key = ${courseKey}
      ORDER BY lesson_slug
      FOR UPDATE`;
    const { change, result } = decide({
      recap: player.recap,
      recapAt: player.recap_at,
      planets: planets.map((p) => ({
        lessonSlug: p.lesson_slug,
        level: p.level,
        passedAt: p.passed_at,
        retryAt: p.retry_at,
        seen: p.seen ?? [],
      })),
    });
    if (!change) return result;
    if (change.recap) {
      const { recap, recapAt } = change.recap;
      await tx.laniakeaPlayer.update({
        where: { userId },
        data: {
          recap: recap === null ? Prisma.DbNull : (recap as unknown as Prisma.InputJsonValue),
          recapAt,
        },
      });
    }
    for (const { lessonSlug, ...data } of change.planets ?? []) {
      await tx.laniakeaPlanet.update({
        where: { userId_courseKey_lessonSlug: { userId, courseKey, lessonSlug } },
        data,
      });
    }
    if (change.counted) {
      const { lessonSlug, ...counted } = change.counted;
      await countAnswer(tx, courseKey, lessonSlug, counted);
    }
    for (const { lessonSlug, passedAt } of change.grew ?? []) {
      await tx.laniakeaPass.create({ data: { userId, courseKey, lessonSlug, passedAt } });
    }
    return result;
  });
}

// When each of the student's planets moved, for the activity heatmap and the streak
export async function listPasses(userId: number): Promise<Date[]> {
  const rows = await prisma.laniakeaPass.findMany({
    where: { userId },
    select: { passedAt: true },
  });
  return rows.map((r) => r.passedAt);
}

export interface RecapPlanet {
  userId: number;
  lessonSlug: string;
  level: number;
  passedAt: Date;
}

// Every planet of the course with a recap still ahead of it: conquered, not
// kept for good.
export async function listRecapPlanets(courseKey: string, below: number): Promise<RecapPlanet[]> {
  const rows = await prisma.laniakeaPlanet.findMany({
    where: { courseKey, level: { gte: 1, lt: below }, passedAt: { not: null } },
    select: { userId: true, lessonSlug: true, level: true, passedAt: true },
  });
  return rows.map((r) => ({ ...r, passedAt: r.passedAt! }));
}

export interface PlayerRow {
  userId: number;
  seenAt: Date | null;
  notifiedAt: Date | null;
}

export function listPlayers(userIds: number[]): Promise<PlayerRow[]> {
  return prisma.laniakeaPlayer.findMany({
    where: { userId: { in: userIds } },
    select: { userId: true, seenAt: true, notifiedAt: true },
  });
}

export async function markSeen(userId: number, at: Date): Promise<void> {
  await prisma.laniakeaPlayer.upsert({
    where: { userId },
    create: { userId, seenAt: at },
    update: { seenAt: at },
  });
}

export async function markNotified(userId: number, at: Date): Promise<void> {
  await prisma.laniakeaPlayer.upsert({
    where: { userId },
    create: { userId, notifiedAt: at },
    update: { notifiedAt: at },
  });
}
