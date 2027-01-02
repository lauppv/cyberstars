import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { QuizForm } from '@cyberstars/shared/laniakea';
import type { CountedAnswer, PlanetRow, StoredQuiz } from '../repositories/laniakea.repository.js';

const mockProgress = { getByCourse: vi.fn() };
const mockRepo = { listPlanets: vi.fn(), withPlanet: vi.fn() };
const mockQuiz = { loadQuiz: vi.fn(), quizPlanets: vi.fn() };

vi.mock('../repositories/progress.repository.js', () => mockProgress);
vi.mock('../repositories/laniakea.repository.js', () => mockRepo);
vi.mock('./laniakea-quiz.js', () => mockQuiz);

const service = await import('./laniakea.service.js');
const { config } = await import('../config/index.js');
const { DAY_MS, FIRST_STEPS_LESSONS, QUIZ_IDLE_MS, QUIZ_RETRY_MS } =
  await import('@cyberstars/shared/laniakea');
const { lessons } = await import('@cyberstars/content/curriculum');

const NOW = new Date('2026-10-24T12:00:00Z');
const ago = (ms: number) => new Date(NOW.getTime() - ms);

// Twelve questions, the first with code and the second with an output; the
// first option is always the right one.
function spec(word: string, n = 12) {
  return {
    questions: Array.from({ length: n }, (_, i) => ({
      id: `q${i + 1}`,
      text: `${word} ${i + 1}?`,
      code: i === 0 ? 'print(1)' : null,
      output: i === 1 ? '1' : null,
      options: ['right', 'w1', 'w2', 'w3'].map((o) => `${o}-${i + 1}`),
      answer: 0,
      template: `q${i + 1}`,
      kind: null as string | null,
    })),
  };
}
const EN = spec('Question');
const RO = spec('Intrebarea');

// The six lessons of First steps, whose planet keeps Print's slug
const FIRST_STEPS = [
  'print',
  'variables-str',
  'variables-int',
  'print-f',
  'recap-variables',
  'comment',
];

function done(...slugs: string[]) {
  return slugs.map((lessonSlug) => ({ lessonSlug, completed: true }));
}

function planet(over: Partial<PlanetRow> = {}): PlanetRow {
  return {
    lessonSlug: 'print',
    level: 0,
    passedAt: null,
    retryAt: null,
    seen: [],
    quiz: null,
    quizAt: null,
    ...over,
  };
}

// The planet the transaction sees, what it decided to write, the answers it
// counted and when the planet moved
let row: PlanetRow;
let written: Partial<PlanetRow> | null;
let counted: CountedAnswer[];
let passes: Date[];

beforeEach(() => {
  vi.clearAllMocks();
  row = planet();
  written = null;
  counted = [];
  passes = [];
  mockProgress.getByCourse.mockResolvedValue(done(...FIRST_STEPS));
  mockQuiz.loadQuiz.mockImplementation((_slug: string, lang: string) => (lang === 'ro' ? RO : EN));
  mockQuiz.quizPlanets.mockReturnValue(['print', 'if-else']);
  mockRepo.listPlanets.mockResolvedValue([]);
  mockRepo.withPlanet.mockImplementation(
    async (
      _u: number,
      _c: string,
      _s: string,
      decide: (r: PlanetRow) => {
        change: Partial<PlanetRow> | null;
        counted?: CountedAnswer;
        passedAt?: Date;
        result: unknown;
      },
    ) => {
      const { change, counted: answer, passedAt, result } = decide(row);
      written = change;
      if (answer) counted.push(answer);
      if (passedAt) passes.push(passedAt);
      if (change) row = { ...row, ...change };
      return result;
    },
  );
});

afterEach(() => {
  delete process.env.LANIAKEA_DAY_MS;
  Object.assign(config, { isProduction: false });
});

describe('drawQuestions', () => {
  // Questions written by hand: each is its own template, with a text of its own
  // unless one is given
  const hand = (ids: string[], text?: string) =>
    ids.map((id) => ({ id, template: id, text: text ?? `${id}?` }));
  // `count` questions made from one template, each with a text of its own
  const made = (template: string, count: number) =>
    Array.from({ length: count }, (_, i) => ({
      id: `${template}-${i}`,
      template,
      text: `${template} ${i}?`,
    }));
  const letters = (n: number) => Array.from({ length: n }, (_, i) => `h${i}`);
  // A planet's pool as the game has it: 30 by hand and 70 made from 10 templates
  const planet = [
    ...hand(letters(30)),
    ...Array.from({ length: 10 }, (_, t) => made(`t${t}`, 7)).flat(),
  ];
  const templatesIn = (pool: { id: string; template: string }[], ids: string[]) =>
    ids.map((id) => pool.find((q) => q.id === id)!.template);
  const pool = hand(['a', 'b', 'c', 'd', 'e', 'f']);

  it('draws only questions not seen in this round', () => {
    const drawn = service.drawQuestions(pool, ['a', 'b'], 3);
    expect(drawn.ids).toHaveLength(3);
    expect(drawn.ids.every((id) => !['a', 'b'].includes(id))).toBe(true);
    expect(drawn.seen).toEqual(['a', 'b']);
  });

  it('starts a new round with those left first and no question twice', () => {
    const drawn = service.drawQuestions(pool, ['a', 'b', 'c', 'd'], 4);
    expect(drawn.ids).toEqual(expect.arrayContaining(['e', 'f']));
    expect(new Set(drawn.ids).size).toBe(4);
    expect(drawn.seen).toEqual([]);
  });

  it('forgets seen questions the lesson no longer has', () => {
    const drawn = service.drawQuestions(pool, ['a', 'gone'], 2);
    expect(drawn.seen).toEqual(['a']);
  });

  it('takes no two questions from one template', () => {
    for (let i = 0; i < 200; i++) {
      const templates = templatesIn(planet, service.drawQuestions(planet, [], 6).ids);
      expect(new Set(templates).size).toBe(6);
    }
  });

  it('takes at most two questions with the same text', () => {
    const pool = [...hand(letters(12), 'What does this print?'), ...hand(['a', 'b', 'c'])];
    const more = [...pool, ...hand(Array.from({ length: 25 }, (_, i) => `x${i}`))];
    for (let i = 0; i < 200; i++) {
      const ids = service.drawQuestions(more, [], 6).ids;
      expect(ids.filter((id) => id.startsWith('h')).length).toBeLessThanOrEqual(2);
    }
  });

  it('spreads a text that holds more of the pool than two a test over the round', () => {
    // 20 of 40 share a text: seven tests, three of them in each
    const pool = [...hand(letters(20), 'What does this print?'), ...made('t', 20)];
    for (let i = 0; i < 100; i++) {
      const drawn = service.drawQuestions(pool, [], 6).ids;
      expect(drawn.filter((id) => id.startsWith('h'))).toHaveLength(3);
    }
  });

  it('lets the text rule give way first, then the template one', () => {
    // Eight left: four from one template, four with one text
    const pool = [...made('t', 4), ...hand(letters(4), 'Same?')];
    const drawn = service.drawQuestions(pool, [], 6).ids;
    expect(drawn.filter((id) => id.startsWith('h'))).toHaveLength(4);
    expect(drawn.filter((id) => id.startsWith('t'))).toHaveLength(2);
  });

  it('fills the test from one template when nothing else is left', () => {
    // Eight left over two tests: the template rule alone would take four
    const pool = made('t', 8);
    expect(new Set(service.drawQuestions(pool, [], 6).ids).size).toBe(6);
  });

  it('asks every question once in a round before any again', () => {
    let seen: string[] = [];
    const asked: string[] = [];
    for (let test = 0; test < 16; test++) {
      const drawn = service.drawQuestions(planet, seen, 6);
      expect(drawn.seen).toEqual(seen);
      asked.push(...drawn.ids);
      seen = [...seen, ...drawn.ids];
    }
    expect(new Set(asked).size).toBe(96);
    // The four left don't fill a test: they open the next round's first one
    const left = planet.map((q) => q.id).filter((id) => !asked.includes(id));
    const next = service.drawQuestions(planet, seen, 6);
    expect(next.seen).toEqual([]);
    expect(next.ids).toEqual(expect.arrayContaining(left));
    expect(new Set(next.ids).size).toBe(6);
  });

  it('draws a template with many questions early, so the round rarely ends with two of it', () => {
    // Ten questions from one template among 90 by hand, over the sixteen full
    // tests of a round: drawn at random, about one test in eight would get two
    // of it
    const pool = [...made('t', 10), ...hand(Array.from({ length: 90 }, (_, i) => `x${i}`))];
    let twice = 0;
    for (let round = 0; round < 50; round++) {
      let seen: string[] = [];
      for (let test = 0; test < 16; test++) {
        const drawn = service.drawQuestions(pool, seen, 6);
        if (drawn.ids.filter((id) => id.startsWith('t-')).length > 1) twice++;
        seen = [...seen, ...drawn.ids];
      }
    }
    expect(twice).toBeLessThan(20);
  });

  // A pool borrowed from other planets: each question named by its planet
  const from = (planet: string, count: number, text?: string) =>
    hand(
      Array.from({ length: count }, (_, i) => `${planet}/q${i}`),
      text,
    );
  const planetsOf = (ids: string[]) => ids.map((id) => id.split('/')[0]);
  const perPlanet = (ids: string[]) => {
    const counts: Record<string, number> = {};
    for (const planet of planetsOf(ids)) counts[planet] = (counts[planet] ?? 0) + 1;
    return counts;
  };

  it("spreads a borrowed pool's test evenly over its planets", () => {
    const chapter = [...from('lists', 20), ...from('tuples', 20), ...from('sets', 20)];
    const six = ['a', 'b', 'c', 'd', 'e', 'f'].flatMap((planet) => from(planet, 20));
    for (let i = 0; i < 100; i++) {
      expect(perPlanet(service.drawQuestions(chapter, [], 6).ids)).toEqual({
        lists: 2,
        tuples: 2,
        sets: 2,
      });
      expect(new Set(planetsOf(service.drawQuestions(six, [], 6).ids)).size).toBe(6);
      expect(new Set(planetsOf(service.drawQuestions(chapter, [], 2).ids)).size).toBe(2);
    }
  });

  it.each([
    [4, [1, 1, 2, 2]],
    [5, [1, 1, 1, 1, 2]],
  ])('leaves none of %i planets out of a test that does not divide by them', (count, shares) => {
    const chapter = Array.from({ length: count }, (_, i) => from(`p${i}`, 20)).flat();
    for (let i = 0; i < 100; i++) {
      const counts = Object.values(perPlanet(service.drawQuestions(chapter, [], 6).ids));
      expect(counts.sort()).toEqual(shares);
    }
  });

  it('takes no two questions from one planet when the pool has more planets than a test asks', () => {
    const course = Array.from({ length: 30 }, (_, i) => from(`p${i}`, 10)).flat();
    for (let i = 0; i < 100; i++) {
      expect(new Set(planetsOf(service.drawQuestions(course, [], 6).ids)).size).toBe(6);
    }
  });

  it('asks the questions written by hand as often as a borrowed pool holds them', () => {
    // Twelve planets, each with 30 questions by hand and 70 from one template
    // that ask with the text every planet uses
    const course = Array.from({ length: 12 }, (_, p) => [
      ...from(`p${p}`, 30),
      ...Array.from({ length: 70 }, (_, i) => ({
        id: `p${p}/made-${i}`,
        template: `p${p}/made-${i % 10}`,
        text: 'What does this print?',
      })),
    ]).flat();
    const drawn = Array.from(
      { length: 300 },
      () => service.drawQuestions(course, [], 6).ids,
    ).flat();
    const byHand = drawn.filter((id) => !id.includes('/made-')).length;
    // The pool's share is 30%
    expect(byHand / drawn.length).toBeGreaterThan(0.25);
  });

  it('keeps a small planet in the tests of a pool shared with big ones', () => {
    // A round's first tests: 2 each of 100, 100 and 12
    const chapter = [...from('big', 100), ...from('large', 100), ...from('small', 12)];
    let seen: string[] = [];
    for (let test = 0; test < 6; test++) {
      const drawn = service.drawQuestions(chapter, seen, 6);
      expect(perPlanet(drawn.ids).small).toBe(2);
      seen = [...seen, ...drawn.ids];
    }
    // The small planet's are all asked: the others fill the test
    expect(perPlanet(service.drawQuestions(chapter, seen, 6).ids)).toEqual({ big: 3, large: 3 });
  });

  it('lets the even share give way before the text rule', () => {
    // One planet has a single question left: the other gives five, and still no
    // more of one text than a test takes
    const pool = [...from('lists', 1), ...from('tuples', 5)];
    const same = hand(
      Array.from({ length: 8 }, (_, i) => `tuples/s${i}`),
      'What does this print?',
    );
    for (let i = 0; i < 100; i++) {
      const ids = service.drawQuestions([...pool, ...same], [], 6).ids;
      expect(ids).toHaveLength(6);
      expect(ids).toContain('lists/q0');
      expect(ids.filter((id) => id.startsWith('tuples/s')).length).toBeLessThanOrEqual(3);
    }
  });

  it('asks every question of a borrowed pool once in a round, whatever its planets hold', () => {
    const chapter = [...from('lists', 30), ...from('tuples', 12), ...from('sets', 18)];
    let seen: string[] = [];
    for (let test = 0; test < 10; test++) {
      const drawn = service.drawQuestions(chapter, seen, 6);
      expect(drawn.ids).toHaveLength(6);
      expect(drawn.seen).toEqual(seen);
      seen = [...seen, ...drawn.ids];
    }
    expect(new Set(seen).size).toBe(60);
    expect(service.drawQuestions(chapter, seen, 6).seen).toEqual([]);
  });

  it('starts a new round under the template rule too', () => {
    const pool = [...hand(letters(9)), ...made('t', 3)];
    const seen = pool.map((q) => q.id).filter((id) => id !== 'h0' && id !== 'h1');
    for (let i = 0; i < 100; i++) {
      const ids = service.drawQuestions(pool, seen, 4).ids;
      expect(ids).toEqual(expect.arrayContaining(['h0', 'h1']));
      expect(ids.filter((id) => id.startsWith('t')).length).toBeLessThanOrEqual(1);
    }
  });
});

describe('afterPass', () => {
  it('conquers a new planet', () => {
    expect(service.afterPass(0, null, NOW)).toEqual({ level: 1, passedAt: NOW, leveledUp: true });
  });

  it('leaves a planet the student has as it is, its recap open or not', () => {
    for (const passedAt of [ago(DAY_MS), ago(DAY_MS - 1)]) {
      expect(service.afterPass(1, passedAt, NOW)).toEqual({
        level: 1,
        passedAt,
        leveledUp: false,
      });
    }
    expect(service.afterPass(8, ago(400 * DAY_MS), NOW).leveledUp).toBe(false);
  });
});

describe('afterRecap', () => {
  it('moves a planet a step up once its recap is open, not before', () => {
    expect(service.afterRecap(1, ago(DAY_MS), NOW)).toEqual({ level: 2, passedAt: NOW });
    expect(service.afterRecap(1, ago(DAY_MS - 1), NOW)).toBeNull();
  });

  it('moves no planet still to conquer or kept for good', () => {
    expect(service.afterRecap(0, null, NOW)).toBeNull();
    expect(service.afterRecap(8, ago(400 * DAY_MS), NOW)).toBeNull();
  });
});

describe('quizMode', () => {
  it('tells a conquest from practice', () => {
    expect(service.quizMode(0)).toBe('conquer');
    expect(service.quizMode(3)).toBe('practice');
    expect(service.quizMode(8)).toBe('practice');
  });
});

describe('planetView', () => {
  it('drops a retry time that has passed', () => {
    expect(
      service.planetView('print', planet({ retryAt: ago(1) }), true, true, NOW).retryAt,
    ).toBeNull();
    const later = new Date(NOW.getTime() + 1000);
    expect(service.planetView('print', planet({ retryAt: later }), true, true, NOW).retryAt).toBe(
      later.toISOString(),
    );
  });

  it('shows a planet never touched as not conquered', () => {
    expect(service.planetView('print', undefined, false, false, NOW)).toEqual({
      slug: 'print',
      lessonDone: false,
      hasQuiz: false,
      level: 0,
      passedAt: null,
      nextRecapAt: null,
      retryAt: null,
    });
  });
});

describe('onBoard', () => {
  const quizzes = new Set(['print', 'lists']);

  it('shows the recap of a planet the student can fly to', () => {
    expect(service.onBoard('lists', new Set([...FIRST_STEPS, 'lists']), quizzes)).toBe(true);
  });

  it('hides it while the game is locked, the lesson undone or the questions missing', () => {
    expect(service.onBoard('lists', new Set(['lists']), quizzes)).toBe(false);
    expect(service.onBoard('lists', new Set(FIRST_STEPS), quizzes)).toBe(false);
    expect(service.onBoard('print', new Set(FIRST_STEPS), new Set(['lists']))).toBe(false);
  });

  it('hides a lesson that is no longer a planet of its own', () => {
    expect(service.onBoard('variables-str', new Set(FIRST_STEPS), quizzes)).toBe(false);
  });
});

describe('getState', () => {
  it('opens the game once the six lessons of First steps are done, those and no others', async () => {
    mockProgress.getByCourse.mockResolvedValue([
      ...done(...FIRST_STEPS.slice(0, 5), 'operators', 'for', 'input'),
      { lessonSlug: 'comment', completed: false },
    ]);
    const locked = await service.getState(4, NOW);
    expect(locked.unlocked).toBe(false);
    expect(locked.lessonsDone).toBe(5);
    expect(locked.unlockAt).toBe(6);
    expect(locked.nextLesson).toBe('comment');
    expect(locked.planets[0]).toMatchObject({ slug: 'print', lessonDone: false });
    expect(locked.planets[1]).toMatchObject({ slug: 'operators', lessonDone: true });

    mockProgress.getByCourse.mockResolvedValue(done(...FIRST_STEPS));
    const open = await service.getState(4, NOW);
    expect(open.unlocked).toBe(true);
    expect(open.nextLesson).toBeNull();
    expect(open.planets[0].lessonDone).toBe(true);
    expect(mockProgress.getByCourse).toHaveBeenCalledWith(4, 'python');
  });

  it('lists First steps, then every lesson after it as a planet, in order', async () => {
    mockRepo.listPlanets.mockResolvedValue([planet({ level: 2, passedAt: ago(DAY_MS) })]);

    const state = await service.getState(4, NOW);

    // First steps' lessons make one planet; every Python lesson after them is one
    const pythonLessons = lessons.filter((l) => l.courseKey === 'python').length;
    expect(state.planets).toHaveLength(pythonLessons - FIRST_STEPS_LESSONS + 1);
    expect(state.planets[0]).toEqual({
      slug: 'print',
      lessonDone: true,
      hasQuiz: true,
      level: 2,
      passedAt: ago(DAY_MS).toISOString(),
      nextRecapAt: new Date(NOW.getTime() + DAY_MS).toISOString(),
      retryAt: null,
    });
    expect(state.planets[1]).toMatchObject({ slug: 'operators', hasQuiz: false });
    expect(state.planets[2]).toMatchObject({ slug: 'if-else', lessonDone: false, hasQuiz: true });
    expect(state.planets.map((p) => p.slug)).not.toContain('comment');
    expect(state.serverNow).toBe(NOW.toISOString());
  });

  it('takes a shorter day on dev, never on prod', async () => {
    mockRepo.listPlanets.mockResolvedValue([planet({ level: 1, passedAt: NOW })]);
    process.env.LANIAKEA_DAY_MS = '60000';
    expect((await service.getState(4, NOW)).planets[0].nextRecapAt).toBe(
      new Date(NOW.getTime() + 60000).toISOString(),
    );
    Object.assign(config, { isProduction: true });
    expect((await service.getState(4, NOW)).planets[0].nextRecapAt).toBe(
      new Date(NOW.getTime() + DAY_MS).toISOString(),
    );
  });
});

describe('startQuiz', () => {
  it('refuses a lesson that is no planet', async () => {
    await expect(service.startQuiz(4, '../x', 'en', NOW)).rejects.toMatchObject({
      statusCode: 404,
      message: 'Planet not found',
    });
  });

  it('keeps the game closed before the lessons of First steps', async () => {
    mockProgress.getByCourse.mockResolvedValue(done(...FIRST_STEPS.slice(1), 'if-else'));
    await expect(service.startQuiz(4, 'print', 'en', NOW)).rejects.toMatchObject({
      statusCode: 403,
      message: 'Laniakea is still locked',
    });
  });

  it("refuses a planet whose lesson isn't done", async () => {
    await expect(service.startQuiz(4, 'for', 'en', NOW)).rejects.toMatchObject({
      statusCode: 403,
      message: 'Finish this lesson to reach its planet',
    });
  });

  it('refuses a planet without questions', async () => {
    mockQuiz.loadQuiz.mockReturnValue(null);
    await expect(service.startQuiz(4, 'print', 'en', NOW)).rejects.toMatchObject({
      statusCode: 404,
      message: 'This planet has no questions yet',
    });
  });

  it('draws six questions with their options shuffled, in the page language', async () => {
    const view = await service.startQuiz(4, 'print', 'ro', NOW);

    expect(view.slug).toBe('print');
    expect(view.mode).toBe('conquer');
    expect(view.questions).toHaveLength(6);
    expect(view.answers).toEqual([]);
    const quiz = written!.quiz as StoredQuiz;
    expect(new Set(quiz.ids).size).toBe(6);
    quiz.ids.forEach((id, i) => {
      const n = Number(id.slice(1));
      expect(view.questions[i].text).toBe(`Intrebarea ${n}?`);
      expect(view.questions[i].code).toBe(RO.questions[n - 1].code);
      expect(view.questions[i].output).toBe(RO.questions[n - 1].output);
      expect(view.questions[i]).toMatchObject({
        form: 'choose',
        options: quiz.orders[i].map((k) => EN.questions[n - 1].options[k]),
      });
      expect([...quiz.orders[i]].sort()).toEqual([0, 1, 2, 3]);
    });
    expect(written).toMatchObject({ quizAt: NOW, seen: [], retryAt: null });
    expect(quiz.forms).toEqual(Array(6).fill('choose'));
    expect(quiz.lang).toBe('ro');
  });

  it('goes on with a test in the language it started in', async () => {
    await service.startQuiz(4, 'print', 'ro', NOW);
    const view = await service.startQuiz(4, 'print', 'en', new Date(NOW.getTime() + 60_000));
    expect(view.questions[0].text).toMatch(/^Intrebarea/);
  });

  it('picks up a test still going on where it was', async () => {
    await service.startQuiz(4, 'print', 'en', NOW);
    const first = row.quiz!;
    row = { ...row, quiz: { ...first, answers: [first.orders[0].indexOf(0)] } };

    const view = await service.startQuiz(4, 'print', 'en', new Date(NOW.getTime() + 60_000));

    expect(written).toBeNull();
    expect(row.quiz!.ids).toEqual(first.ids);
    expect(view.answers).toEqual([
      { reply: first.orders[0].indexOf(0), correct: true, right: first.orders[0].indexOf(0) },
    ]);
  });

  it('drops a test left untouched too long, or drawn from questions now gone', async () => {
    row = planet({
      quiz: { ids: ['q1'], orders: [[0, 1, 2, 3]], answers: [] },
      quizAt: ago(QUIZ_IDLE_MS),
    });
    await service.startQuiz(4, 'print', 'en', NOW);
    expect((written!.quiz as StoredQuiz).ids).toHaveLength(6);

    row = planet({ quiz: { ids: ['gone'], orders: [[0, 1, 2, 3]], answers: [] }, quizAt: NOW });
    await service.startQuiz(4, 'print', 'en', NOW);
    expect((written!.quiz as StoredQuiz).ids).toHaveLength(6);
  });

  it('waits out the pause after a failed test', async () => {
    row = planet({ retryAt: new Date(NOW.getTime() + 1000) });
    await expect(service.startQuiz(4, 'print', 'en', NOW)).rejects.toMatchObject({
      statusCode: 409,
      message: 'This planet opens for another try soon',
    });
    row = planet({ retryAt: NOW });
    await expect(service.startQuiz(4, 'print', 'en', NOW)).resolves.toBeTruthy();
  });

  it('is practice on a planet the student has, its recap open or not', async () => {
    row = planet({ level: 2, passedAt: ago(2 * DAY_MS) });
    expect((await service.startQuiz(4, 'print', 'en', NOW)).mode).toBe('practice');
    row = planet({ level: 2, passedAt: ago(DAY_MS) });
    expect((await service.startQuiz(4, 'print', 'en', NOW)).mode).toBe('practice');
  });
});

describe('answerQuiz', () => {
  // A test under way on the planet: the right option's place in each question
  async function started(over: Partial<PlanetRow> = {}): Promise<number[]> {
    row = planet(over);
    await service.startQuiz(4, 'print', 'en', NOW);
    return row.quiz!.orders.map((order) => order.indexOf(0));
  }
  const wrong = (right: number) => (right + 1) % 4;

  it('says at once whether the answer was right', async () => {
    const right = await started();

    const hit = await service.answerQuiz(4, 'print', 0, right[0], NOW);
    const miss = await service.answerQuiz(4, 'print', 1, wrong(right[1]), NOW);

    expect(hit).toEqual({
      reply: right[0],
      correct: true,
      right: right[0],
      status: 'active',
      planet: null,
      leveledUp: false,
    });
    expect(miss).toMatchObject({ correct: false, right: right[1], status: 'active' });
    expect(row.quiz!.answers).toEqual([right[0], wrong(right[1])]);
    expect(row.seen).toEqual(row.quiz!.ids.slice(0, 2));
  });

  it('gives the same reply to an answer sent twice', async () => {
    const right = await started();
    await service.answerQuiz(4, 'print', 0, right[0], NOW);

    const again = await service.answerQuiz(4, 'print', 0, wrong(right[0]), NOW);

    expect(again).toMatchObject({ reply: right[0], correct: true });
    expect(written).toBeNull();
    expect(counted).toHaveLength(1);
  });

  it("counts each answer for its question by the option's place in the file", async () => {
    const right = await started();
    const { ids, orders } = row.quiz!;

    await service.answerQuiz(4, 'print', 0, right[0], NOW);
    await service.answerQuiz(4, 'print', 1, wrong(right[1]), NOW);

    expect(counted).toEqual([
      { questionId: ids[0], pick: 0, correct: true },
      { questionId: ids[1], pick: orders[1][wrong(right[1])], correct: false },
    ]);
  });

  it('counts the answer that ends the test too', async () => {
    const right = await started();
    for (let i = 0; i < 3; i++) await service.answerQuiz(4, 'print', i, wrong(right[i]), NOW);

    expect(row.quiz).toBeNull();
    expect(counted).toHaveLength(3);
    expect(counted.every((c) => !c.correct)).toBe(true);
  });

  it('takes the questions in order only', async () => {
    await started();
    await expect(service.answerQuiz(4, 'print', 2, 0, NOW)).rejects.toMatchObject({
      statusCode: 409,
      message: 'Answer the questions in order',
    });
  });

  it('has nothing to answer once the test is over', async () => {
    await expect(service.answerQuiz(4, 'print', 0, 0, NOW)).rejects.toMatchObject({
      statusCode: 404,
      message: 'This test is over',
    });
  });

  it('fails the test at the third wrong answer and holds the planet a while', async () => {
    const right = await started();
    for (let i = 0; i < 2; i++) {
      const miss = await service.answerQuiz(4, 'print', i, wrong(right[i]), NOW);
      expect(miss.status).toBe('active');
    }

    const out = await service.answerQuiz(4, 'print', 2, wrong(right[2]), NOW);

    const retryAt = new Date(NOW.getTime() + QUIZ_RETRY_MS).toISOString();
    expect(out).toMatchObject({ status: 'failed', leveledUp: false });
    expect(out.planet).toMatchObject({ level: 0, retryAt });
    expect(row).toMatchObject({ quiz: null, quizAt: null, level: 0 });
    expect(row.seen).toHaveLength(3);
    expect(passes).toEqual([]);
  });

  it('conquers the planet with two wrong answers and four right', async () => {
    const right = await started();
    let last;
    for (let i = 0; i < 6; i++) {
      last = await service.answerQuiz(4, 'print', i, i < 2 ? wrong(right[i]) : right[i], NOW);
    }

    expect(last).toMatchObject({ status: 'passed', leveledUp: true });
    expect(last!.planet).toMatchObject({ level: 1, passedAt: NOW.toISOString(), retryAt: null });
    expect(row).toMatchObject({ level: 1, passedAt: NOW, quiz: null, retryAt: null });
    expect(passes).toEqual([NOW]);
  });

  it('leaves the planet as it was after practice', async () => {
    const passedAt = ago(DAY_MS / 2);
    const right = await started({ level: 1, passedAt });
    let last;
    for (let i = 0; i < 6; i++) last = await service.answerQuiz(4, 'print', i, right[i], NOW);

    expect(last).toMatchObject({ status: 'passed', leveledUp: false });
    expect(row).toMatchObject({ level: 1, passedAt });
    expect(passes).toEqual([]);
  });

  it("grows no planet whose recap is open: that is the recap's to do", async () => {
    const passedAt = ago(3 * DAY_MS);
    const right = await started({ level: 1, passedAt });
    let last;
    for (let i = 0; i < 6; i++) last = await service.answerQuiz(4, 'print', i, right[i], NOW);

    expect(last).toMatchObject({ status: 'passed', leveledUp: false });
    expect(last!.planet).toMatchObject({ level: 1, nextRecapAt: ago(2 * DAY_MS).toISOString() });
    expect(row).toMatchObject({ level: 1, passedAt });
    expect(passes).toEqual([]);
  });

  // A test drawn when tests had ten questions, still going on: the option
  // shown first is the right one, the second a wrong one
  function tenGoingOn(): void {
    row = planet({
      quiz: {
        ids: EN.questions.slice(0, 10).map((q) => q.id),
        orders: Array(10).fill([0, 1, 2, 3]),
        answers: [],
        forms: Array(10).fill('choose'),
        lang: 'en',
      },
      quizAt: NOW,
    });
  }

  it('fails a test of ten at its fifth wrong answer, not its third', async () => {
    tenGoingOn();
    for (let i = 0; i < 4; i++) {
      expect((await service.answerQuiz(4, 'print', i, 1, NOW)).status).toBe('active');
    }
    expect(await service.answerQuiz(4, 'print', 4, 1, NOW)).toMatchObject({ status: 'failed' });
    expect(row.quiz).toBeNull();
  });

  it('passes a test of ten after its tenth question, with six right', async () => {
    tenGoingOn();
    let last;
    for (let i = 0; i < 10; i++) {
      last = await service.answerQuiz(4, 'print', i, i < 4 ? 1 : 0, NOW);
      expect(last.status).toBe(i < 9 ? 'active' : 'passed');
    }
    expect(last).toMatchObject({ leveledUp: true });
    expect(row).toMatchObject({ level: 1, quiz: null });
  });

  it('refuses a lesson without questions', async () => {
    mockQuiz.loadQuiz.mockReturnValue(null);
    await expect(service.answerQuiz(4, 'print', 0, 0, NOW)).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('refuses a reply that does not fit the question', async () => {
    await started();
    written = null;
    for (const reply of ['right-1', 4, -1, 1.5]) {
      await expect(service.answerQuiz(4, 'print', 0, reply, NOW)).rejects.toMatchObject({
        statusCode: 400,
      });
    }
    expect(written).toBeNull();
  });

  it('answers a test from before the ways of asking were kept as one of options', async () => {
    row = planet({
      quiz: {
        ids: EN.questions.slice(0, 10).map((q) => q.id),
        orders: Array(10).fill([3, 2, 1, 0]),
        answers: [],
      },
      quizAt: NOW,
    });
    const view = await service.startQuiz(4, 'print', 'ro', NOW);
    expect(view.questions.every((q) => q.form === 'choose')).toBe(true);
    expect(await service.answerQuiz(4, 'print', 0, 3, NOW)).toMatchObject({
      correct: true,
      right: 3,
    });
  });
});

// A pool whose first questions can be typed or clicked as well as chosen: what
// a program prints, the value a variable holds, the error that stops it, and
// the line that breaks a program.
function kinds(word: string) {
  const base = spec(word);
  base.questions[0] = {
    ...base.questions[0],
    code: 'print("Hi")',
    options: [`${word} Hi`, 'a', 'b', 'c'],
    kind: 'prints',
  };
  base.questions[1] = {
    ...base.questions[1],
    code: 'x = 5',
    options: ["'5'", '5', 'a', 'b'],
    kind: 'holds',
  };
  base.questions[2] = {
    ...base.questions[2],
    code: 'x = 1\nif x > 0\n    print(x)',
    output: '1',
    options: ['if x > 0', 'x = 1', 'print(x)', 'a'],
    kind: 'wrong-line',
  };
  return base;
}

describe('a planet that borrows its questions', () => {
  // The pool of a recap planet: twelve questions of each of two planets of
  // its chapter, named by their planet
  function borrowed(word: string) {
    return {
      questions: ['slicing-steps', 'split-join'].flatMap((owner) =>
        spec(word).questions.map((q) => ({
          ...q,
          id: `${owner}/${q.id}`,
          template: `${owner}/${q.template}`,
          text: `${owner}: ${q.text}`,
        })),
      ),
    };
  }
  const POOLS = { en: borrowed('Question'), ro: borrowed('Intrebarea') };

  beforeEach(() => {
    mockProgress.getByCourse.mockResolvedValue(
      done(...FIRST_STEPS, 'recap-strings', 'project-bank-account'),
    );
    mockQuiz.loadQuiz.mockImplementation((slug: string, lang: 'en' | 'ro') =>
      slug === 'print' ? (lang === 'ro' ? RO : EN) : POOLS[lang],
    );
    row = planet({ lessonSlug: 'recap-strings' });
  });

  it("says a recap asks its chapter's planets, and which planet each question is from", async () => {
    const view = await service.startQuiz(4, 'recap-strings', 'ro', NOW);

    expect(view.from).toBe('chapter');
    const { ids } = row.quiz!;
    expect(ids.every((id) => /^(slicing-steps|split-join)\/q\d+$/.test(id))).toBe(true);
    view.questions.forEach((q, i) => {
      const [owner, id] = ids[i].split('/');
      expect(q.owner).toBe(owner);
      expect(q.text).toBe(`${owner}: Intrebarea ${id.slice(1)}?`);
    });
    const fromFirst = ids.filter((id) => id.startsWith('slicing-steps/')).length;
    expect(fromFirst).toBe(ids.length / 2);
  });

  it('says a project asks every planet before it', async () => {
    const view = await service.startQuiz(4, 'project-bank-account', 'en', NOW);
    expect(view.from).toBe('before');
  });

  it("says nothing of a planet's own questions", async () => {
    row = planet();
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view).not.toHaveProperty('from');
    expect(view.questions.every((q) => !('owner' in q))).toBe(true);
  });

  it('checks an answer, counts it by its borrowed name and remembers it as seen', async () => {
    await service.startQuiz(4, 'recap-strings', 'en', NOW);
    const { ids, orders } = row.quiz!;
    const right = orders[0].indexOf(0);

    const hit = await service.answerQuiz(4, 'recap-strings', 0, right, NOW);

    expect(hit).toMatchObject({ correct: true, right, status: 'active' });
    expect(counted).toEqual([{ questionId: ids[0], pick: 0, correct: true }]);
    expect(row.seen).toEqual([ids[0]]);
  });

  it('picks the test up where it was, with the same questions', async () => {
    const first = await service.startQuiz(4, 'recap-strings', 'en', NOW);
    const again = await service.startQuiz(
      4,
      'recap-strings',
      'en',
      new Date(NOW.getTime() + 60_000),
    );
    expect(again).toEqual(first);
    expect(written).toBeNull();
  });
});

describe('answerQuiz in other ways', () => {
  let EN_KINDS = kinds('Question');
  let RO_KINDS = kinds('Intrebarea');

  beforeEach(() => {
    EN_KINDS = kinds('Question');
    RO_KINDS = kinds('Intrebarea');
    mockQuiz.loadQuiz.mockImplementation((_slug: string, lang: string) =>
      lang === 'ro' ? RO_KINDS : EN_KINDS,
    );
  });

  // A test of the pool's first three questions asked the other way, in `lang`
  function asked(lang: 'en' | 'ro'): void {
    row = planet({
      quiz: {
        ids: ['q1', 'q2', 'q3', ...EN.questions.slice(3, 10).map((q) => q.id)],
        orders: Array(10).fill([0, 1, 2, 3]),
        answers: [],
        forms: ['type', 'type', 'click-line', ...Array(7).fill('choose')],
        lang,
      },
      quizAt: NOW,
    });
  }

  it('shows a typed question without its options and a line question with its code', async () => {
    asked('en');
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view.questions[0]).toEqual({
      form: 'type',
      typed: 'output',
      text: 'Question 1?',
      code: 'print("Hi")',
      output: null,
    });
    expect(view.questions[1]).toMatchObject({ form: 'type', typed: 'value' });
    expect(view.questions[2]).toEqual({
      form: 'click-line',
      text: 'Question 3?',
      code: 'x = 1\nif x > 0\n    print(x)',
      output: '1',
    });
  });

  it('checks a typed answer in the language of the test', async () => {
    asked('ro');
    const miss = await service.answerQuiz(4, 'print', 0, 'Question Hi', NOW);
    expect(miss).toMatchObject({ correct: false, right: 'Intrebarea Hi' });
    asked('ro');
    expect(await service.answerQuiz(4, 'print', 0, 'Intrebarea Hi\n', NOW)).toMatchObject({
      correct: true,
    });
  });

  it('takes a value in double quotes and counts no option picked', async () => {
    asked('en');
    await service.answerQuiz(4, 'print', 0, 'Question Hi', NOW);
    expect(await service.answerQuiz(4, 'print', 1, '"5"', NOW)).toMatchObject({
      correct: true,
      right: "'5'",
    });
    expect(counted.map((c) => c.pick)).toEqual([null, null]);
  });

  it('checks the line clicked by its place in the code', async () => {
    asked('en');
    await service.answerQuiz(4, 'print', 0, 'x', NOW);
    await service.answerQuiz(4, 'print', 1, 'x', NOW);
    expect(await service.answerQuiz(4, 'print', 2, 1, NOW)).toMatchObject({
      correct: true,
      right: 1,
    });
    asked('en');
    row.quiz!.answers = ['x', 'x'];
    expect(await service.answerQuiz(4, 'print', 2, 0, NOW)).toMatchObject({
      correct: false,
      right: 1,
    });
  });

  it('refuses a number for a typed answer and a line past the code', async () => {
    asked('en');
    await expect(service.answerQuiz(4, 'print', 0, 1, NOW)).rejects.toMatchObject({
      statusCode: 400,
    });
    row.quiz!.answers = ['x', 'x'];
    await expect(service.answerQuiz(4, 'print', 2, 3, NOW)).rejects.toMatchObject({
      statusCode: 400,
    });
    await expect(service.answerQuiz(4, 'print', 2, '1', NOW)).rejects.toMatchObject({
      statusCode: 400,
    });
  });

  // The pool's fourth question is a short program made with the orders of
  // its lines: its first two lines can swap
  const SUM = {
    en: 'a = 2\nb = 3\ntotal = a + b\nprint(total)',
    ro: 'a = 2\nb = 3\nsuma = a + b\nprint(suma)',
  };
  function puzzle(lang: 'en' | 'ro', shown = [3, 0, 2, 1]): void {
    for (const [pool, code] of [
      [EN_KINDS, SUM.en],
      [RO_KINDS, SUM.ro],
    ] as const) {
      pool.questions[3] = {
        ...pool.questions[3],
        code,
        options: ['5', '23', '6', '1'],
        kind: 'prints',
        orders: ['0123', '1023'],
      } as (typeof pool.questions)[number];
    }
    asked(lang);
    row.quiz!.forms![3] = 'order';
    row.quiz!.orders = row.quiz!.orders.map((order, i) => (i === 3 ? shown : order));
    row.quiz!.answers = ['x', 'x', 0];
  }

  it('shows a question put in order as its shuffled lines and what they print', async () => {
    puzzle('ro');
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view.questions[3]).toEqual({
      form: 'order',
      text: 'Intrebarea 4?',
      code: null,
      output: '5',
      lines: ['print(suma)', 'a = 2', 'suma = a + b', 'b = 3'],
    });
  });

  it('takes every order of the lines that prints the same', async () => {
    puzzle('en');
    // The places of the shown lines: a, b, total, print
    expect(await service.answerQuiz(4, 'print', 3, [1, 3, 2, 0], NOW)).toMatchObject({
      correct: true,
      right: [1, 3, 2, 0],
    });
    puzzle('en');
    // b before a prints the same
    expect(await service.answerQuiz(4, 'print', 3, [3, 1, 2, 0], NOW)).toMatchObject({
      correct: true,
      right: [3, 1, 2, 0],
    });
    expect(counted.map((c) => c.pick)).toEqual([null, null]);
  });

  it('shows the program as written after a wrong order, and keeps the reply', async () => {
    puzzle('en');
    expect(await service.answerQuiz(4, 'print', 3, [1, 3, 0, 2], NOW)).toMatchObject({
      correct: false,
      reply: [1, 3, 0, 2],
      right: [1, 3, 2, 0],
    });
    expect(row.quiz!.answers[3]).toEqual([1, 3, 0, 2]);
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view.answers[3]).toEqual({ reply: [1, 3, 0, 2], correct: false, right: [1, 3, 2, 0] });
  });

  it('shows, of the orders that print the same, the one closest to a wrong order', async () => {
    puzzle('en');
    // b, a, print, total: only the last two are misplaced, since b may come first
    expect(await service.answerQuiz(4, 'print', 3, [3, 1, 0, 2], NOW)).toMatchObject({
      correct: false,
      right: [3, 1, 2, 0],
    });
  });

  it("refuses an order that isn't the shown lines' places, or no order at all", async () => {
    for (const reply of [[0, 1, 2], [0, 1, 2, 2], [0, 1, 2, 4], 2, '0123']) {
      puzzle('en');
      await expect(service.answerQuiz(4, 'print', 3, reply, NOW)).rejects.toMatchObject({
        statusCode: 400,
      });
    }
  });

  it('asks a puzzle with its options, as the file has them, once it has no orders', async () => {
    puzzle('en', [4, 3, 0, 2, 1]);
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view.questions[3]).toMatchObject({ form: 'choose', options: ['5', '23', '6', '1'] });
    expect(await service.answerQuiz(4, 'print', 3, 0, NOW)).toMatchObject({
      correct: true,
      right: 0,
    });
    expect(counted[0].pick).toBe(0);
  });

  it('draws a puzzle with its lines shuffled, and any other question with its options', async () => {
    puzzle('en');
    row = planet();
    let orders = 0;
    for (let i = 0; i < 40; i++) {
      await service.startQuiz(4, 'print', 'en', NOW);
      const quiz = written!.quiz as StoredQuiz;
      const at = quiz.ids.indexOf('q4');
      quiz.forms!.forEach((form, k) => {
        expect([...quiz.orders[k]].sort()).toEqual([0, 1, 2, 3]);
        if (form === 'order') expect(k).toBe(at);
      });
      if (at >= 0 && quiz.forms![at] === 'order') {
        orders++;
        expect(['0123', '1023']).not.toContain(quiz.orders[at].join(''));
      }
      row = planet();
    }
    expect(orders).toBeGreaterThan(0);
  });

  // The pool's first question, what a program prints, asked as true or false
  // with the option the test put first
  function claim(first: number): void {
    asked('en');
    row.quiz!.forms![0] = 'true-false';
    const rest = [0, 1, 2, 3].filter((k) => k !== first);
    row.quiz!.orders = row.quiz!.orders.map((order, i) => (i === 0 ? [first, ...rest] : order));
  }

  it('shows a true-or-false question as the program and one of its outputs', async () => {
    claim(2);
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view.questions[0]).toEqual({
      form: 'true-false',
      text: 'Question 1?',
      code: 'print("Hi")',
      output: 'b',
    });
  });

  it('is true when the output shown is the right option, false with any other', async () => {
    claim(0);
    expect(await service.answerQuiz(4, 'print', 0, true, NOW)).toMatchObject({
      correct: true,
      right: true,
    });
    claim(0);
    expect(await service.answerQuiz(4, 'print', 0, false, NOW)).toMatchObject({
      correct: false,
      right: true,
    });
    claim(3);
    expect(await service.answerQuiz(4, 'print', 0, false, NOW)).toMatchObject({
      correct: true,
      right: false,
    });
    expect(row.quiz!.answers).toEqual([false]);
    expect(counted.map((c) => c.pick)).toEqual([null, null, null]);
  });

  it('names the planet a borrowed question is from, whatever way it is asked', async () => {
    puzzle('en');
    row.quiz!.forms![0] = 'true-false';
    const borrow = (id: string) => `split-join/${id}`;
    EN_KINDS.questions.forEach((q) => (q.id = borrow(q.id)));
    row.quiz!.ids = row.quiz!.ids.map(borrow);

    const view = await service.startQuiz(4, 'print', 'en', NOW);

    const forms = view.questions.map((q) => q.form);
    expect(forms.slice(0, 5)).toEqual(['true-false', 'type', 'click-line', 'order', 'choose']);
    for (const q of view.questions) expect(q.owner).toBe('split-join');
  });

  it('refuses anything but true or false for it', async () => {
    for (const reply of [0, 1, 'true', [0, 1, 2, 3]]) {
      claim(0);
      await expect(service.answerQuiz(4, 'print', 0, reply, NOW)).rejects.toMatchObject({
        statusCode: 400,
      });
    }
  });

  it('asks a new test only in the ways the page knows', async () => {
    for (let i = 0; i < 20; i++) {
      row = planet();
      const view = await service.startQuiz(4, 'print', 'en', NOW, ['type', 'soon']);
      for (const q of view.questions) expect(['choose', 'type']).toContain(q.form);
    }
  });

  it('asks what is left of a test going on with its options when the page knows no other way', async () => {
    await service.startQuiz(4, 'print', 'en', NOW);
    const forms = row.quiz!.ids.map((_, i): QuizForm => (i < 4 ? 'type' : 'choose'));
    row = { ...row, quiz: { ...row.quiz!, forms, answers: ['x'] } };
    const before = row.quiz!;

    await service.startQuiz(4, 'print', 'en', NOW, ['choose', 'type']);
    expect(row.quiz).toEqual(before);

    const view = await service.startQuiz(4, 'print', 'en', NOW, ['choose']);
    // The answered one stays as it was asked
    expect(row.quiz!.forms).toEqual(['type', ...before.ids.slice(1).map(() => 'choose')]);
    expect(row.quiz!.orders[0]).toEqual(before.orders[0]);
    expect(row.quiz!.orders[5]).toEqual(before.orders[5]);
    for (const order of row.quiz!.orders) expect([...order].sort()).toEqual([0, 1, 2, 3]);
    expect(view.questions.slice(1).every((q) => q.form === 'choose')).toBe(true);
    expect(row.quiz!.answers).toEqual(['x']);
  });

  it('asks at most one question of a drawn test as true or false', async () => {
    let asks = 0;
    for (let i = 0; i < 40; i++) {
      row = planet();
      const view = await service.startQuiz(4, 'print', 'en', NOW);
      const n = view.questions.filter((q) => q.form === 'true-false').length;
      expect(n).toBeLessThanOrEqual(Math.floor(view.questions.length / 5));
      asks += n;
    }
    expect(asks).toBeGreaterThan(0);
  });

  it('asks a question with its options when it can no longer be asked the way it was drawn', async () => {
    asked('en');
    row.quiz!.forms![3] = 'type';
    const view = await service.startQuiz(4, 'print', 'en', NOW);
    expect(view.questions[3].form).toBe('choose');
  });
});
