import { describe, it, expect } from 'vitest';
import { createAuthenticatedAgent, userIdFor } from './helpers.js';
import { prisma } from '../../src/config/db.js';
import { lessons } from '@cyberstars/content/curriculum';
import { DAY_MS, LANIAKEA_COURSE, QUIZ_FORMS, planetLessons } from '@cyberstars/shared/laniakea';
import { loadQuiz, quizPlanets } from '../../src/services/laniakea-quiz.js';
import { tellOpenRecaps } from '../../src/services/laniakea-recaps.service.js';
import type { StoredQuiz, StoredRecap } from '../../src/repositories/laniakea.repository.js';

type Agent = Awaited<ReturnType<typeof createAuthenticatedAgent>>['agent'];

// The right answers of the print lesson's questions, the made ones too, by id
const answers = new Map(loadQuiz('print', 'en')!.questions.map((q) => [q.id, q.answer]));

// The six lessons of First steps, the planet that keeps Print's slug
const FIRST_STEPS = [
  'print',
  'variables-str',
  'variables-int',
  'print-f',
  'recap-variables',
  'comment',
];

// What the page gets of a question whose lines are to be put in order
const ORDER_KEYS = ['code', 'form', 'lines', 'output', 'text'];

// The game's planets, from the course's lessons in their order
const PLANETS = planetLessons(
  lessons
    .filter((l) => l.courseKey === LANIAKEA_COURSE)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((l) => l.slug),
);

// The first planet that has no questions yet, its own or borrowed, or none once
// every planet has them
const withQuiz = new Set(quizPlanets());
const BARE = PLANETS.find((p) => !withQuiz.has(p.slug))?.slug;

async function student(done = FIRST_STEPS) {
  const s = await createAuthenticatedAgent();
  const userId = await userIdFor(s.email);
  await prisma.userLessonProgress.createMany({
    data: done.map((lessonSlug) => ({
      userId,
      courseKey: 'python',
      lessonSlug,
      completed: true,
      completedAt: new Date(),
    })),
  });
  return { agent: s.agent, userId };
}

const PRINT = (userId: number) => ({
  userId_courseKey_lessonSlug: { userId, courseKey: 'python', lessonSlug: 'print' },
});

// Asks every question of the test going on with its options, as their file has
// them (a question with its lines to put in order keeps the lines' places
// instead), and gives where the right option of each shows
async function rightChoices(userId: number): Promise<number[]> {
  const row = await prisma.laniakeaPlanet.findUniqueOrThrow({ where: PRINT(userId) });
  const quiz = row.quiz as unknown as StoredQuiz;
  await prisma.laniakeaPlanet.update({
    where: PRINT(userId),
    data: {
      quiz: {
        ...quiz,
        forms: quiz.ids.map(() => 'choose'),
        orders: quiz.ids.map(() => [0, 1, 2, 3]),
      },
    },
  });
  return quiz.ids.map((id) => answers.get(id)!);
}

const answer = (a: Agent, index: number, reply: number) =>
  a.post('/api/laniakea/print/quiz/answer').send({ index, reply });

describe('Laniakea', () => {
  it('stays closed until the six lessons of First steps are done', async () => {
    const { agent } = await student([...FIRST_STEPS.slice(0, 5), 'if-else']);
    const state = await agent.get('/api/laniakea').expect(200);
    expect(state.body).toMatchObject({
      unlocked: false,
      lessonsDone: 5,
      unlockAt: 6,
      nextLesson: 'comment',
    });
    expect(state.body.planets).toHaveLength(PLANETS.length);
    await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(403);
  });

  it('keeps a planet conquered as Print at its level as First steps', async () => {
    const { agent, userId } = await student();
    await prisma.laniakeaPlanet.create({
      data: { userId, courseKey: 'python', lessonSlug: 'print', level: 3, passedAt: new Date() },
    });
    const state = await agent.get('/api/laniakea').expect(200);
    expect(state.body.unlocked).toBe(true);
    expect(state.body.planets[0]).toMatchObject({ slug: 'print', lessonDone: true, level: 3 });
  });

  it('conquers a planet with a passed test, then keeps it waiting for its first recap', async () => {
    const { agent, userId } = await student();
    const opened = await agent
      .post('/api/laniakea/print/quiz')
      .send({ lang: 'ro', forms: QUIZ_FORMS })
      .expect(200);
    expect(opened.body.mode).toBe('conquer');
    expect(opened.body.questions).toHaveLength(6);
    for (const q of opened.body.questions) {
      expect(QUIZ_FORMS).toContain(q.form);
      if (q.form === 'choose') expect(q.options).toHaveLength(4);
      else expect(q.options).toBeUndefined();
      // The shuffled lines come without the orders that are right
      if (q.form === 'order') expect(Object.keys(q).sort()).toEqual(ORDER_KEYS);
    }

    const right = await rightChoices(userId);
    let last;
    for (let i = 0; i < 6; i++) last = await answer(agent, i, right[i]).expect(200);
    expect(last!.body).toMatchObject({ status: 'passed', leveledUp: true, correct: true });

    const state = await agent.get('/api/laniakea').expect(200);
    const print = state.body.planets.find((p: { slug: string }) => p.slug === 'print');
    expect(print.level).toBe(1);
    expect(Date.parse(print.nextRecapAt) - Date.parse(print.passedAt)).toBe(86_400_000);

    const again = await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    expect(again.body.mode).toBe('practice');
  });

  it('counts a conquest in the activity and the streak, practice not', async () => {
    const { agent, userId } = await student();
    const pass = async () => {
      await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
      const right = await rightChoices(userId);
      for (let i = 0; i < 6; i++) await answer(agent, i, right[i]).expect(200);
    };
    await pass();
    await pass();

    expect(await prisma.laniakeaPass.count({ where: { userId } })).toBe(1);
    const activity = await agent.get('/api/profile/activity').expect(200);
    const kinds = activity.body.activity.map((a: { kind: string }) => a.kind);
    expect(kinds.filter((k: string) => k === 'recap')).toHaveLength(1);
    expect(kinds.filter((k: string) => k === 'lesson')).toHaveLength(FIRST_STEPS.length);
    expect(activity.body.streak).toBe(1);
  });

  it('counts an answer sent twice at once only once', async () => {
    const { agent, userId } = await student();
    await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    const right = await rightChoices(userId);
    const [a, b] = await Promise.all([answer(agent, 0, right[0]), answer(agent, 0, right[0])]);
    expect([a.status, b.status]).toEqual([200, 200]);
    const row = await prisma.laniakeaPlanet.findFirstOrThrow({ where: { userId } });
    expect((row.quiz as unknown as StoredQuiz).answers).toHaveLength(1);
    expect(row.seen).toHaveLength(1);
  });

  it("counts each question's answers and picks without who gave them, a resent one once", async () => {
    const one = await student();
    const two = await student();
    for (const s of [one, two]) {
      await s.agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    }
    // Both students answer a question the first student got first: the first
    // right, twice over, the second with an option they didn't need
    const [id] = (
      (await prisma.laniakeaPlanet.findFirstOrThrow({ where: { userId: one.userId } }))
        .quiz as unknown as StoredQuiz
    ).ids;
    const twoQuiz = (
      await prisma.laniakeaPlanet.findFirstOrThrow({ where: { userId: two.userId } })
    ).quiz as unknown as StoredQuiz;
    await prisma.laniakeaPlanet.updateMany({
      where: { userId: two.userId },
      data: {
        quiz: {
          ...twoQuiz,
          ids: [id, ...twoQuiz.ids.filter((q) => q !== id).slice(0, twoQuiz.ids.length - 1)],
          forms: twoQuiz.ids.map(() => 'choose'),
        },
      },
    });
    const right = answers.get(id)!;
    const wrongPick = (right + 1) % 4;
    const [oneRight] = await rightChoices(one.userId);
    const twoOrder = (
      (await prisma.laniakeaPlanet.findFirstOrThrow({ where: { userId: two.userId } }))
        .quiz as unknown as StoredQuiz
    ).orders[0];

    await answer(one.agent, 0, oneRight).expect(200);
    await answer(one.agent, 0, oneRight).expect(200);
    await answer(two.agent, 0, twoOrder.indexOf(wrongPick)).expect(200);

    const stat = await prisma.laniakeaQuestionStat.findUniqueOrThrow({
      where: {
        courseKey_lessonSlug_questionId: {
          courseKey: 'python',
          lessonSlug: 'print',
          questionId: id,
        },
      },
    });
    const picks = [0, 0, 0, 0];
    picks[right] = 1;
    picks[wrongPick] = 1;
    expect(stat).toMatchObject({ answered: 2, wrong: 1, picks });
    expect(Object.keys(stat)).not.toContain('userId');
  });

  it('ends a test at the third wrong answer and holds the planet for five minutes', async () => {
    const { agent, userId } = await student();
    await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    const right = await rightChoices(userId);
    let last;
    for (let i = 0; i < 3; i++) last = await answer(agent, i, (right[i] + 1) % 4).expect(200);
    expect(last!.body.status).toBe('failed');
    expect(Date.parse(last!.body.planet.retryAt) - Date.now()).toBeGreaterThan(4 * 60_000);

    const refused = await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(409);
    expect(refused.body.error).toBe('This planet opens for another try soon');
    await answer(agent, 3, 0).expect(404);
  });

  it('lets a test of ten questions, drawn when tests were that long, end by its own rule', async () => {
    const { agent, userId } = await student();
    await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    const row = await prisma.laniakeaPlanet.findUniqueOrThrow({ where: PRINT(userId) });
    const quiz = row.quiz as unknown as StoredQuiz;
    const more = [...answers.keys()].filter((id) => !quiz.ids.includes(id));
    const ids = [...quiz.ids, ...more].slice(0, 10);
    await prisma.laniakeaPlanet.update({
      where: PRINT(userId),
      data: { quiz: { ...quiz, ids, orders: ids.map(() => [0, 1, 2, 3]) } },
    });
    const right = await rightChoices(userId);
    expect(right).toHaveLength(10);

    // Four wrong answers, one more than a test of six takes, then six right
    let last;
    for (let i = 0; i < 10; i++) {
      last = await answer(agent, i, i < 4 ? (right[i] + 1) % 4 : right[i]).expect(200);
      expect(last.body.status).toBe(i < 9 ? 'active' : 'passed');
    }
    expect(last!.body.leveledUp).toBe(true);
    await answer(agent, 10, 0).expect(404);
  });

  it('checks a typed answer in the language the test started in', async () => {
    const { agent, userId } = await student();
    await agent.post('/api/laniakea/print/quiz').send({ lang: 'ro' }).expect(200);
    // a question of what a short program prints, asked first and to be typed
    const ro = loadQuiz('print', 'ro')!;
    const typed = ro.questions.find(
      (q) => q.kind === 'prints' && !q.options[q.answer].includes('\n'),
    )!;
    const row = await prisma.laniakeaPlanet.findUniqueOrThrow({ where: PRINT(userId) });
    const quiz = row.quiz as unknown as StoredQuiz;
    const others = quiz.ids.filter((id) => id !== typed.id).slice(0, quiz.ids.length - 1);
    const ids = [typed.id, ...others];
    await prisma.laniakeaPlanet.update({
      where: PRINT(userId),
      data: { quiz: { ...quiz, ids, forms: ids.map((_, i) => (i === 0 ? 'type' : 'choose')) } },
    });

    const view = await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    expect(view.body.questions[0]).toMatchObject({ form: 'type', typed: 'output' });
    const right = typed.options[typed.answer];
    const sent = await agent
      .post('/api/laniakea/print/quiz/answer')
      .send({ index: 0, reply: `${right}\n` })
      .expect(200);
    expect(sent.body).toMatchObject({ correct: true, right, reply: `${right}\n` });
    await agent
      .post('/api/laniakea/print/quiz/answer')
      .send({ index: 1, reply: 'text' })
      .expect(400);
  });

  it("refuses a planet whose lesson isn't done", async () => {
    const { agent } = await student();
    await agent.post('/api/laniakea/for/quiz').send({ lang: 'en' }).expect(403);
  });

  it.skipIf(!BARE)('refuses a planet without questions', async () => {
    const { agent } = await student([...FIRST_STEPS, BARE!]);
    const none = await agent.post(`/api/laniakea/${BARE}/quiz`).send({ lang: 'en' }).expect(404);
    expect(none.body.error).toBe('This planet has no questions yet');
  });
});

describe('the recap over the planets ready to grow', () => {
  // First steps and Lists ready to grow, Lists the longest, If/Else not yet
  async function ready() {
    const s = await student([...FIRST_STEPS, 'lists', 'if-else']);
    const now = Date.now();
    const planet = (lessonSlug: string, level: number, passedAt: number) => ({
      userId: s.userId,
      courseKey: 'python',
      lessonSlug,
      level,
      passedAt: new Date(passedAt),
    });
    await prisma.laniakeaPlanet.createMany({
      data: [
        planet('print', 1, now - 2 * DAY_MS),
        planet('lists', 2, now - 5 * DAY_MS),
        planet('if-else', 1, now - 1000),
      ],
    });
    return s;
  }

  const recapOf = async (userId: number) =>
    (await prisma.laniakeaPlayer.findFirstOrThrow({ where: { userId } }))
      .recap as unknown as StoredRecap;

  // Asks the recap going on with its options, and gives where the right option
  // of each question shows
  async function rightOptions(userId: number): Promise<{ recap: StoredRecap; right: number[] }> {
    const recap = await recapOf(userId);
    const forms = recap.ids.map(() => 'choose' as const);
    const orders = recap.ids.map(() => [0, 1, 2, 3]);
    await prisma.laniakeaPlayer.updateMany({
      where: { userId },
      data: { recap: { ...recap, forms, orders } as object },
    });
    const right = recap.ids.map((id, i) => {
      const q = loadQuiz(recap.slugs[i], 'en')!.questions.find((x) => x.id === id)!;
      return q.answer;
    });
    return { recap: { ...recap, forms, orders }, right };
  }

  const reply = (a: Agent, key: string, index: number, choice: number) =>
    a.post('/api/laniakea/recap/answer').send({ key, index, reply: choice });

  it('grows the planet with both answers right and leaves the other ready', async () => {
    const { agent, userId } = await ready();
    const opened = await agent.post('/api/laniakea/recap').send({ lang: 'ro' }).expect(200);
    expect(opened.body.planets).toEqual(['lists', 'print']);
    expect(opened.body.questions).toHaveLength(4);
    expect(JSON.stringify(opened.body)).not.toContain('"right"');

    const { recap, right } = await rightOptions(userId);
    const missed = recap.slugs.indexOf('print');
    let last;
    for (let i = 0; i < right.length; i++) {
      const choice = i === missed ? (right[i] + 1) % 4 : right[i];
      last = await reply(agent, recap.key, i, choice).expect(200);
    }
    expect(last!.body.status).toBe('done');

    const state = await agent.get('/api/laniakea').expect(200);
    const planet = (slug: string) =>
      state.body.planets.find((p: { slug: string }) => p.slug === slug);
    expect(planet('lists').level).toBe(3);
    expect(planet('print').level).toBe(1);
    expect(Date.parse(planet('print').nextRecapAt)).toBeLessThan(Date.now());
    expect(planet('print').retryAt).toBeNull();
    const passes = await prisma.laniakeaPass.findMany({ where: { userId } });
    expect(passes.map((p) => p.lessonSlug)).toEqual(['lists']);
    const counted = await prisma.laniakeaQuestionStat.findMany({ orderBy: { lessonSlug: 'asc' } });
    expect(counted.map((c) => [c.lessonSlug, c.answered])).toEqual([
      ['lists', 1],
      ['lists', 1],
      ['print', 1],
      ['print', 1],
    ]);

    // the one left is ready at once, for a recap of its own
    const next = await agent.post('/api/laniakea/recap').send({ lang: 'en' }).expect(200);
    expect(next.body.planets).toEqual(['print']);
  });

  it('picks up where it was, and an answer sent twice at once counts once', async () => {
    const { agent, userId } = await ready();
    await agent.post('/api/laniakea/recap').send({ lang: 'en' }).expect(200);
    const { recap, right } = await rightOptions(userId);
    const [a, b] = await Promise.all([
      reply(agent, recap.key, 0, right[0]),
      reply(agent, recap.key, 0, right[0]),
    ]);
    expect([a.status, b.status]).toEqual([200, 200]);
    expect(a.body).toEqual(b.body);

    const again = await agent.post('/api/laniakea/recap').send({ lang: 'en' }).expect(200);
    expect(again.body.key).toBe(recap.key);
    expect(again.body.answers).toHaveLength(1);
    const stats = await prisma.laniakeaQuestionStat.findMany();
    expect(stats.map((s) => s.answered)).toEqual([1]);
    await reply(agent, 'another', 1, 0).expect(404);
  });

  it('grows no planet through its own test, which is practice', async () => {
    const { agent, userId } = await ready();
    const opened = await agent.post('/api/laniakea/print/quiz').send({ lang: 'en' }).expect(200);
    expect(opened.body.mode).toBe('practice');
    const right = await rightChoices(userId);
    let last;
    for (let i = 0; i < right.length; i++) last = await answer(agent, i, right[i]).expect(200);
    expect(last!.body).toMatchObject({ status: 'passed', leveledUp: false, planet: { level: 1 } });
    expect(await prisma.laniakeaPass.count({ where: { userId } })).toBe(0);
  });

  it('has nothing to ask while no planet is ready', async () => {
    const { agent } = await student();
    const none = await agent.post('/api/laniakea/recap').send({ lang: 'en' }).expect(409);
    expect(none.body.error).toBe('No planet is ready to grow');
  });
});

describe('Laniakea recaps in the bell', () => {
  const HOUR = 60 * 60 * 1000;

  // Print's recap open for a day, Lists' for a day and a half, Bubble Sort's
  // opening in 22 hours and If/Else kept for good
  async function planets(userId: number, now: number) {
    const planet = (lessonSlug: string, level: number, passedAt: number) => ({
      userId,
      courseKey: 'python',
      lessonSlug,
      level,
      passedAt: new Date(passedAt),
    });
    await prisma.laniakeaPlanet.createMany({
      data: [
        planet('print', 1, now - 2 * DAY_MS),
        planet('lists', 2, now - 3.5 * DAY_MS),
        planet('bubble-sort', 1, now - 2 * HOUR),
        planet('if-else', 8, now - 100 * DAY_MS),
      ],
    });
  }

  const page = async (agent: Agent) => (await agent.get('/api/notifications').expect(200)).body;
  // How many recaps the Laniakea row in the sidebar says are open
  const recaps = async (agent: Agent) => (await page(agent)).sections.laniakea;
  const recapRows = (userId: number) =>
    prisma.notification.findMany({ where: { userId, type: 'LANIAKEA_RECAP' } });

  // A student who has done the lessons of every planet above
  const doneAll = () => student([...FIRST_STEPS, 'lists', 'bubble-sort', 'if-else']);

  it('tells a student once a day how many recaps are open, and opening the game reads it', async () => {
    const { agent, userId } = await doneAll();
    const now = Date.now();
    await planets(userId, now);

    expect(await tellOpenRecaps(new Date(now))).toBe(1);
    expect(await recaps(agent)).toBe(2);
    // It counts on the sidebar's row, never in the bell
    const bell = await page(agent);
    expect(bell.items).toHaveLength(0);
    expect(bell.unreadCount).toBe(0);

    // An hour on, nothing new opened and it was told today
    expect(await tellOpenRecaps(new Date(now + HOUR))).toBe(0);

    await agent.post('/api/laniakea/seen').expect(204);
    expect(await recaps(agent)).toBe(0);
    const player = await prisma.laniakeaPlayer.findUniqueOrThrow({ where: { userId } });
    expect(player.seenAt).not.toBeNull();

    // Bubble Sort's recap opens after the visit: a new notification counts all three
    expect(await tellOpenRecaps(new Date(now + 2 * DAY_MS))).toBe(1);
    expect(await recaps(agent)).toBe(3);
  });

  it('tells nothing of recaps open when the student last opened the game', async () => {
    const { agent, userId } = await doneAll();
    const now = Date.now();
    await planets(userId, now);
    await agent.post('/api/laniakea/seen').expect(204);

    expect(await tellOpenRecaps(new Date(now + HOUR))).toBe(0);
    expect(await recapRows(userId)).toHaveLength(0);
  });

  it('replaces an unread notification from an earlier day instead of adding one', async () => {
    const { agent, userId } = await doneAll();
    const now = Date.now();
    await planets(userId, now);

    await tellOpenRecaps(new Date(now));
    await tellOpenRecaps(new Date(now + 2 * DAY_MS));
    const rows = await recapRows(userId);
    expect(rows).toHaveLength(1);
    expect(rows[0].readAt).toBeNull();
    expect(rows[0].data).toEqual({ count: 3 });
    expect(await recaps(agent)).toBe(3);
  });

  it('leaves out a row whose lesson is no longer a planet', async () => {
    const { agent, userId } = await doneAll();
    const now = Date.now();
    await planets(userId, now);
    // Conquered before Variables joined First steps
    await prisma.laniakeaPlanet.create({
      data: {
        userId,
        courseKey: 'python',
        lessonSlug: 'variables-str',
        level: 1,
        passedAt: new Date(now - 2 * DAY_MS),
      },
    });
    expect(await tellOpenRecaps(new Date(now))).toBe(1);
    expect(await recaps(agent)).toBe(2);
  });

  it('tells nothing while the game is locked for the student', async () => {
    const { userId } = await student(['print', 'lists', 'bubble-sort']);
    const now = Date.now();
    await planets(userId, now);
    expect(await tellOpenRecaps(new Date(now))).toBe(0);
    expect(await recapRows(userId)).toHaveLength(0);
  });

  it('tells nothing of a recap the student already passed', async () => {
    const { userId } = await doneAll();
    const now = Date.now();
    // Passed its 1-day recap an hour ago, so the next opens in two days
    await prisma.laniakeaPlanet.create({
      data: {
        userId,
        courseKey: 'python',
        lessonSlug: 'print',
        level: 2,
        passedAt: new Date(now - HOUR),
      },
    });
    expect(await tellOpenRecaps(new Date(now))).toBe(0);
    expect(await recapRows(userId)).toHaveLength(0);
  });
});
