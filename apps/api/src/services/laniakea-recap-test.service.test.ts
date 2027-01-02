import { describe, it, expect, vi, beforeEach } from 'vitest';
import type {
  RecapChange,
  RecapPlanetRow,
  RecapRow,
  StoredRecap,
} from '../repositories/laniakea.repository.js';

const mockProgress = { getByCourse: vi.fn() };
const mockRepo = { withRecap: vi.fn() };
const mockQuiz = { loadQuiz: vi.fn(), quizPlanets: vi.fn() };

vi.mock('../repositories/progress.repository.js', () => mockProgress);
vi.mock('../repositories/laniakea.repository.js', () => mockRepo);
vi.mock('./laniakea-quiz.js', () => mockQuiz);

const service = await import('./laniakea-recap-test.service.js');
const { DAY_MS, FIRST_STEPS_LESSONS, FOREVER_LEVEL, QUIZ_IDLE_MS, RECAP_DAYS } =
  await import('@cyberstars/shared/laniakea');
const { lessons } = await import('@cyberstars/content/curriculum');

const NOW = new Date('2027-01-02T12:00:00Z');
const ago = (ms: number) => new Date(NOW.getTime() - ms);
const later = (ms: number) => new Date(NOW.getTime() + ms);

const PYTHON = lessons
  .filter((l) => l.courseKey === 'python')
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map((l) => l.slug);
const FIRST_STEPS = PYTHON.slice(0, FIRST_STEPS_LESSONS);
// First steps' planet and the seven after it
const SLUGS = [PYTHON[0], ...PYTHON.slice(FIRST_STEPS_LESSONS, FIRST_STEPS_LESSONS + 7)];
const [A, B, C] = SLUGS;

// A planet's twelve questions, told apart by the planet; the first option is
// always the right one.
function spec(word: string, slug: string) {
  return {
    questions: Array.from({ length: 12 }, (_, i) => ({
      id: `q${i + 1}`,
      text: `${word} ${slug} ${i + 1}?`,
      code: null,
      output: null,
      options: ['right', 'w1', 'w2', 'w3'].map((o) => `${o}-${i + 1}`),
      answer: 0,
      template: `q${i + 1}`,
      kind: null as string | null,
    })),
  };
}

// A planet whose 1-day recap opened `openFor` ms ago
function planet(lessonSlug: string, openFor: number, over: Partial<RecapPlanetRow> = {}) {
  return {
    lessonSlug,
    level: 1,
    passedAt: ago(RECAP_DAYS[0] * DAY_MS + openFor),
    retryAt: null,
    seen: [],
    ...over,
  };
}

// The student's row as the transaction sees it, and what each step decided
let row: RecapRow;
let changes: (RecapChange | null)[];
const last = () => changes[changes.length - 1];

// The reply that is right, or wrong, for the recap's question at `index`
const right = (recap: StoredRecap, index: number) => recap.orders[index].indexOf(0);
const wrong = (recap: StoredRecap, index: number) => recap.orders[index].indexOf(1);

beforeEach(() => {
  vi.clearAllMocks();
  row = { recap: null, recapAt: null, planets: [] };
  changes = [];
  mockProgress.getByCourse.mockResolvedValue(
    [...FIRST_STEPS, ...SLUGS].map((lessonSlug) => ({ lessonSlug, completed: true })),
  );
  mockQuiz.loadQuiz.mockImplementation((slug: string, lang: string) =>
    spec(lang === 'ro' ? 'Intrebarea' : 'Question', slug),
  );
  mockQuiz.quizPlanets.mockReturnValue(SLUGS);
  mockRepo.withRecap.mockImplementation(
    async (
      _u: number,
      _c: string,
      decide: (r: RecapRow) => { change: RecapChange | null; result: unknown },
    ) => {
      const { change, result } = decide(row);
      changes.push(change);
      if (change?.recap) row = { ...row, ...change.recap };
      for (const p of change?.planets ?? []) {
        row = {
          ...row,
          planets: row.planets.map((old) =>
            old.lessonSlug === p.lessonSlug ? { ...old, ...p } : old,
          ),
        };
      }
      return result;
    },
  );
});

describe('pickPlanets', () => {
  const ready = (slug: string, openFor: number) => ({ slug, since: ago(openFor) });

  it('takes the planets ready longest first, five at most', () => {
    const planets = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((slug, i) => ready(slug, i * 1000));
    expect(service.pickPlanets(planets, null)).toEqual(['g', 'f', 'e', 'd', 'c']);
  });

  it('puts the planet landed on first, however short it has been ready', () => {
    const planets = ['a', 'b', 'c', 'd', 'e', 'f', 'g'].map((slug, i) => ready(slug, i * 1000));
    expect(service.pickPlanets(planets, 'a')).toEqual(['a', 'g', 'f', 'e', 'd']);
  });

  it('fills the places as usual when the planet landed on is not ready', () => {
    expect(service.pickPlanets([ready('a', 1), ready('b', 2)], 'z')).toEqual(['b', 'a']);
  });
});

describe('interleave', () => {
  it('asks one question of each planet before the second of any', () => {
    const mixed = service.interleave([
      ['a1', 'a2'],
      ['b1', 'b2'],
      ['c1', 'c2'],
    ]);
    expect(mixed).toHaveLength(6);
    expect(mixed.slice(0, 3).map((q) => q[1])).toEqual(['1', '1', '1']);
    expect(mixed.slice(3).map((q) => q[0])).toEqual(mixed.slice(0, 3).map((q) => q[0]));
  });
});

describe('startRecap', () => {
  it('keeps the game closed before the lessons of First steps', async () => {
    mockProgress.getByCourse.mockResolvedValue([{ lessonSlug: B, completed: true }]);
    await expect(service.startRecap(4, 'en', null, NOW)).rejects.toMatchObject({
      statusCode: 403,
      message: 'Laniakea is still locked',
    });
  });

  it('has nothing to ask while no planet is ready to grow', async () => {
    row.planets = [
      planet(A, -1000),
      planet(B, 1000, { level: 0, passedAt: null }),
      planet(C, 1000, { level: FOREVER_LEVEL }),
    ];
    await expect(service.startRecap(4, 'en', null, NOW)).rejects.toMatchObject({
      statusCode: 409,
      message: 'No planet is ready to grow',
    });
    expect(row.recap).toBeNull();
  });

  it('asks two questions about each planet ready, mixed, in the page language', async () => {
    row.planets = [planet(A, 3000), planet(B, 2000), planet(C, -1000)];

    const view = await service.startRecap(4, 'ro', null, NOW);

    expect(view.planets).toEqual([A, B]);
    expect(view.grown).toEqual([]);
    expect(view.answers).toEqual([]);
    expect(view.questions.map((q) => q.planet).sort()).toEqual([A, A, B, B].sort());
    const recap = row.recap!;
    expect(view.key).toBe(recap.key);
    expect(recap.slugs).toEqual(view.questions.map((q) => q.planet));
    view.questions.forEach((q, i) => {
      const n = Number(recap.ids[i].slice(1));
      expect(q.text).toBe(`Intrebarea ${recap.slugs[i]} ${n}?`);
      expect(q).toMatchObject({
        form: 'choose',
        options: recap.orders[i].map((k) => `${['right', 'w1', 'w2', 'w3'][k]}-${n}`),
      });
    });
    // no question of a planet twice
    for (const slug of [A, B]) {
      const ids = recap.ids.filter((_, i) => recap.slugs[i] === slug);
      expect(new Set(ids).size).toBe(2);
    }
    expect(recap.lang).toBe('ro');
    expect(row.recapAt).toEqual(NOW);
  });

  it('takes five planets at most, the ones ready longest', async () => {
    row.planets = SLUGS.slice(0, 7).map((slug, i) => planet(slug, (i + 1) * 1000));

    const view = await service.startRecap(4, 'en', null, NOW);

    expect(view.planets).toEqual(SLUGS.slice(2, 7).reverse());
    expect(view.questions).toHaveLength(10);
  });

  it('takes the planet landed on for sure', async () => {
    row.planets = SLUGS.slice(0, 7).map((slug, i) => planet(slug, (i + 1) * 1000));

    const view = await service.startRecap(4, 'en', SLUGS[0], NOW);

    expect(view.planets[0]).toBe(SLUGS[0]);
    expect(view.planets).toHaveLength(5);
  });

  it('leaves out a planet the board does not show, and asks one held after a failed practice', async () => {
    row.planets = [
      planet(A, 1000, { retryAt: later(60_000) }),
      planet(B, 1000),
      planet(C, 1000),
      planet('no-planet', 1000),
    ];
    mockProgress.getByCourse.mockResolvedValue(
      [...FIRST_STEPS, B].map((lessonSlug) => ({ lessonSlug, completed: true })),
    );
    mockQuiz.quizPlanets.mockReturnValue([A, C]);

    const view = await service.startRecap(4, 'en', null, NOW);

    expect(view.planets).toEqual([A]);
  });

  it('asks a planet that borrows its questions, each naming the planet it belongs to', async () => {
    row.planets = [planet(B, 1000)];
    mockQuiz.loadQuiz.mockImplementation((slug: string) => {
      const { questions } = spec('Question', slug);
      return { questions: questions.map((q) => ({ ...q, id: `${A}/${q.id}` })) };
    });

    const view = await service.startRecap(4, 'en', null, NOW);

    expect(view.questions).toHaveLength(2);
    expect(view.questions.every((q) => q.planet === B && q.owner === A)).toBe(true);
  });

  it("draws through each planet's own rotation", async () => {
    const seen = Array.from({ length: 10 }, (_, i) => `q${i + 1}`);
    row.planets = [planet(A, 1000, { seen })];

    await service.startRecap(4, 'en', null, NOW);

    expect([...row.recap!.ids].sort()).toEqual(['q11', 'q12']);
    expect(row.planets[0].seen).toEqual(seen);
  });

  it('picks up a recap still going on where it was, in the language it started in', async () => {
    row.planets = [planet(A, 1000), planet(B, 1000)];
    await service.startRecap(4, 'ro', null, NOW);
    const first = row.recap!;
    row.recap = { ...first, answers: [right(first, 0)] };

    const view = await service.startRecap(4, 'en', null, later(60_000));

    expect(last()).toBeNull();
    expect(view.key).toBe(first.key);
    expect(view.questions[0].text).toMatch(/^Intrebarea/);
    expect(view.answers).toEqual([
      { reply: right(first, 0), correct: true, right: right(first, 0) },
    ]);
  });

  it('drops a recap left untouched too long, or drawn from questions now gone', async () => {
    row.planets = [planet(A, 1000)];
    await service.startRecap(4, 'en', null, NOW);
    const first = row.recap!;

    const view = await service.startRecap(4, 'en', null, later(QUIZ_IDLE_MS));
    expect(view.key).not.toBe(first.key);

    row.recap = { ...row.recap!, ids: ['gone', 'q1'] };
    const again = await service.startRecap(4, 'en', null, later(QUIZ_IDLE_MS));
    expect(again.key).not.toBe(view.key);

    // a planet that lost its questions
    const kept = row.recap!.key;
    mockQuiz.quizPlanets.mockReturnValue([]);
    mockQuiz.loadQuiz.mockReturnValue(null);
    await expect(service.startRecap(4, 'en', null, later(QUIZ_IDLE_MS))).rejects.toMatchObject({
      statusCode: 409,
    });
    expect(row.recap!.key).toBe(kept);
  });

  it('draws the recap again for a planet landed on, unless an answer was given', async () => {
    row.planets = SLUGS.slice(0, 6).map((slug, i) => planet(slug, (i + 1) * 1000));
    const first = await service.startRecap(4, 'en', null, NOW);
    expect(first.planets).not.toContain(SLUGS[0]);

    // landing on a planet of the recap keeps it
    expect((await service.startRecap(4, 'en', first.planets[2], NOW)).key).toBe(first.key);

    const second = await service.startRecap(4, 'en', SLUGS[0], NOW);
    expect(second.key).not.toBe(first.key);
    expect(second.planets[0]).toBe(SLUGS[0]);

    row.recap = { ...row.recap!, answers: [right(row.recap!, 0)] };
    const left = row.planets.find((p) => !second.planets.includes(p.lessonSlug))!.lessonSlug;
    expect((await service.startRecap(4, 'en', left, NOW)).key).toBe(second.key);
  });
});

describe('a recap whose questions can be put in order', () => {
  // Every question is about a program of two lines, right only as written
  beforeEach(() => {
    mockQuiz.loadQuiz.mockImplementation((slug: string) => ({
      questions: spec('Question', slug).questions.map((q) => ({
        ...q,
        kind: 'which-program',
        output: '1',
        options: ['a = 1\nprint(a)', 'print(2)', 'print(3)', 'print(4)'],
        orders: ['01'],
      })),
    }));
    row.planets = [planet(A, 1000)];
  });

  it('asks so, shows the lines and takes them in the right order', async () => {
    const view = await service.startRecap(4, 'en', null, NOW);
    const at = view.questions.findIndex((q) => q.form === 'order');
    expect(view.questions[at]).toMatchObject({ lines: ['print(a)', 'a = 1'], output: '1' });
    const recap = row.recap!;

    for (let i = 0; i < 2; i++) {
      const reply = i === at ? [1, 0] : right(recap, i);
      const result = await service.answerRecap(4, recap.key, i, reply, NOW);
      expect(result).toMatchObject({ correct: true, grew: i === 1 });
      if (i === at) expect(last()!.counted).toMatchObject({ pick: null });
    }
  });

  it('asks with the options on a page that names no other way, one going on too', async () => {
    await service.startRecap(4, 'en', null, NOW);
    expect(row.recap!.forms).toContain('order');
    const { key } = row.recap!;

    const view = await service.startRecap(4, 'en', null, later(1000), ['choose']);

    expect(view.key).toBe(key);
    expect(view.questions.map((q) => q.form)).toEqual(['choose', 'choose']);
    expect(row.recap!.forms).toEqual(['choose', 'choose']);
    expect(row.recapAt).toEqual(NOW);

    row.recap = null;
    const fresh = await service.startRecap(4, 'en', null, NOW, ['choose']);
    expect(fresh.questions.map((q) => q.form)).toEqual(['choose', 'choose']);
  });
});

describe('answerRecap', () => {
  // A recap over A and B, and the places of each planet's questions in it
  async function open() {
    row.planets = [planet(A, 2000), planet(B, 1000)];
    const view = await service.startRecap(4, 'en', null, NOW);
    const recap = row.recap!;
    const of = (slug: string) => recap.slugs.flatMap((s, i) => (s === slug ? [i] : []));
    return { view, recap, of };
  }
  // Answers the questions up to `until`, right unless their place is in `missed`
  async function answer(recap: StoredRecap, until: number, missed: number[] = []) {
    let result;
    for (let i = row.recap?.answers.length ?? 0; i < until; i++) {
      const reply = missed.includes(i) ? wrong(recap, i) : right(recap, i);
      result = await service.answerRecap(4, recap.key, i, reply, NOW);
    }
    return result!;
  }

  it('says at once whether the answer was right, and counts it for its planet', async () => {
    const { recap } = await open();

    const result = await service.answerRecap(4, recap.key, 0, wrong(recap, 0), NOW);

    expect(result).toEqual({
      reply: wrong(recap, 0),
      correct: false,
      right: right(recap, 0),
      status: 'active',
      planet: null,
      grew: false,
    });
    expect(last()!.counted).toEqual({
      lessonSlug: recap.slugs[0],
      questionId: recap.ids[0],
      pick: 1,
      correct: false,
    });
    expect(row.recap!.answers).toEqual([wrong(recap, 0)]);
    expect(row.recapAt).toEqual(NOW);
    const asked = row.planets.find((p) => p.lessonSlug === recap.slugs[0])!;
    expect(asked.seen).toEqual([recap.ids[0]]);
  });

  it('grows a planet as soon as both of its questions are answered right', async () => {
    const { recap, of } = await open();
    const [, second] = of(A);

    const result = await answer(recap, second + 1);

    expect(result.grew).toBe(true);
    expect(result.planet).toMatchObject({
      slug: A,
      level: 2,
      passedAt: NOW.toISOString(),
      nextRecapAt: later(RECAP_DAYS[1] * DAY_MS).toISOString(),
    });
    expect(last()!.grew).toEqual([{ lessonSlug: A, passedAt: NOW }]);
    expect(row.planets.find((p) => p.lessonSlug === A)).toMatchObject({
      level: 2,
      passedAt: NOW,
    });
    if (row.recap) expect(row.recap.grown).toEqual([A]);
  });

  it('ends the hold of a failed practice on a planet it grows', async () => {
    row.planets = [planet(A, 1000, { retryAt: later(60_000) })];
    await service.startRecap(4, 'en', null, NOW);

    const result = await answer(row.recap!, 2);

    expect(result.planet).toMatchObject({ level: 2, retryAt: null });
    expect(row.planets[0]).toMatchObject({ level: 2, retryAt: null });
  });

  it('leaves a planet ready, as it was, when one of its answers is wrong', async () => {
    const { recap, of } = await open();
    const [first, second] = of(B);
    const before = row.planets.find((p) => p.lessonSlug === B)!;

    const result = await answer(recap, second + 1, [first]);

    expect(result.grew).toBe(false);
    expect(result.planet).toMatchObject({ slug: B, level: 1, retryAt: null });
    expect(Date.parse(result.planet!.nextRecapAt!)).toBeLessThanOrEqual(NOW.getTime());
    expect(changes.flatMap((c) => c?.grew ?? []).some((g) => g.lessonSlug === B)).toBe(false);
    expect(row.planets.find((p) => p.lessonSlug === B)).toMatchObject({
      level: 1,
      passedAt: before.passedAt,
    });
  });

  it('asks every question, whatever the answers, and is done after the last', async () => {
    const { recap } = await open();

    const result = await answer(recap, 4, [0, 1, 2, 3]);

    expect(result.status).toBe('done');
    expect(row.recap).toBeNull();
    expect(row.recapAt).toBeNull();
    expect(row.planets.map((p) => p.level)).toEqual([1, 1]);
    await expect(service.answerRecap(4, recap.key, 3, 0, NOW)).rejects.toMatchObject({
      statusCode: 404,
      message: 'This test is over',
    });
  });

  it('keeps a planet for good when its last recap is passed', async () => {
    row.planets = [
      planet(A, 0, {
        level: FOREVER_LEVEL - 1,
        passedAt: ago(RECAP_DAYS[RECAP_DAYS.length - 1] * DAY_MS),
      }),
    ];
    await service.startRecap(4, 'en', null, NOW);

    const result = await answer(row.recap!, 2);

    expect(result).toMatchObject({ status: 'done', grew: true });
    expect(result.planet).toMatchObject({ level: FOREVER_LEVEL, nextRecapAt: null });
  });

  it('gives the same reply to an answer sent twice, as a second tab would', async () => {
    const { recap, of } = await open();
    // the planet whose second question is not the recap's last, so it goes on
    const slug = of(A)[1] === recap.ids.length - 1 ? B : A;
    const [, second] = of(slug);
    const first = await answer(recap, second + 1);
    expect(first).toMatchObject({ status: 'active', grew: true });
    const counted = changes.filter((c) => c?.counted).length;

    const again = await service.answerRecap(4, recap.key, second, wrong(recap, second), NOW);

    expect(again).toEqual(first);
    expect(last()).toBeNull();
    expect(changes.filter((c) => c?.counted)).toHaveLength(counted);
    expect(row.planets.find((p) => p.lessonSlug === slug)!.level).toBe(2);
  });

  it('takes the questions in order only', async () => {
    const { recap } = await open();
    await expect(service.answerRecap(4, recap.key, 1, 0, NOW)).rejects.toMatchObject({
      statusCode: 409,
      message: 'Answer the questions in order',
    });
  });

  it('refuses an answer meant for another recap, or for none', async () => {
    const { recap } = await open();
    await expect(service.answerRecap(4, 'another', 0, 0, NOW)).rejects.toMatchObject({
      statusCode: 404,
    });
    await expect(
      service.answerRecap(4, recap.key, 0, 0, later(QUIZ_IDLE_MS)),
    ).rejects.toMatchObject({ statusCode: 404, message: 'This test is over' });
  });

  it('refuses a reply that does not fit the question', async () => {
    const { recap } = await open();
    await expect(service.answerRecap(4, recap.key, 0, 'text', NOW)).rejects.toMatchObject({
      statusCode: 400,
      message: "This answer doesn't fit the question",
    });
    expect(row.recap!.answers).toEqual([]);
  });

  it('grows no planet whose recap is not open, even with both answers right', async () => {
    const { recap, of } = await open();
    // the planet moved since the recap was drawn
    row.planets = row.planets.map((p) =>
      p.lessonSlug === A ? { ...p, level: 2, passedAt: NOW } : p,
    );

    const result = await answer(recap, of(A)[1] + 1);

    expect(result.grew).toBe(false);
    expect(row.planets.find((p) => p.lessonSlug === A)!.level).toBe(2);
  });
});
