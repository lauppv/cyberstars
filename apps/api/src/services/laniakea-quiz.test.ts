import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'laniakea-quiz-'));
vi.mock('./paths.js', () => ({ contentDir: () => dir }));
// A small course: three chapters, the first and the last closed by a recap
// with no questions of its own, then two projects
const COURSE = [
  'print',
  'for',
  'while',
  'break',
  'recap-loops',
  'lists',
  'recap-lists',
  'dicts',
  'recap-dicts',
  'project-game',
  'project-bank',
];
vi.mock('./laniakea-planets.js', () => ({
  PLANET_LIST: COURSE.map((slug) => ({ slug, lessons: [slug] })),
}));

const { hasQuiz, loadQuiz, pairProblems, parseQuiz, quizFiles, quizPlanets, quizSlugs } =
  await import('./laniakea-quiz.js');

function question(i: number, over: Record<string, unknown> = {}) {
  return { id: `q${i}`, text: `Question ${i}?`, options: ['a', 'b', 'c', 'd'], answer: 1, ...over };
}
const pool = (n = 10) => Array.from({ length: n }, (_, i) => question(i + 1));
// A pool whose questions read like no other lesson's
const poolOf = (slug: string, n = 10) => pool(n).map((q) => ({ ...q, code: slug }));

describe('parseQuiz', () => {
  it('reads a pool, code and output left out as null', () => {
    const spec = parseQuiz({
      questions: [question(1, { code: 'print(1)', output: '1' }), ...pool(10).slice(1)],
    });
    expect(spec.questions).toHaveLength(10);
    expect(spec.questions[0]).toEqual({
      id: 'q1',
      text: 'Question 1?',
      code: 'print(1)',
      output: '1',
      options: ['a', 'b', 'c', 'd'],
      answer: 1,
      template: 'q1',
      kind: null,
    });
    expect(spec.questions[1].code).toBeNull();
    expect(spec.questions[1].output).toBeNull();
  });

  it("keeps the orders of a program's lines a made question holds", () => {
    const spec = parseQuiz({
      questions: [question(1, { orders: ['012', '102'] }), ...pool(10).slice(1)],
    });
    expect(spec.questions[0].orders).toEqual(['012', '102']);
    expect('orders' in spec.questions[1]).toBe(false);
  });

  it.each([[[]], ['012'], [['012', 12]], [['0-1']]])('refuses orders that are %j', (orders) => {
    expect(() => parseQuiz({ questions: [question(1, { orders }), ...pool(10).slice(1)] })).toThrow(
      "q1 has orders that aren't lines' places",
    );
  });

  it('counts the questions of every file toward a test, a file of templates having none', () => {
    const made = pool(12).slice(2);
    expect(parseQuiz({ templates: [] }, { questions: made }).questions).toHaveLength(10);
    const both = parseQuiz({ questions: pool(2), templates: [] }, { questions: made });
    expect(both.questions.map((q) => q.id)).toEqual(pool(12).map((q) => q.id));
  });

  it("names each question's template: a made one's from its id, a hand-written one's its own", () => {
    const made = pool(9).map((q, i) => ({ ...q, id: `ie-branch-${i}0c7d7` }));
    const spec = parseQuiz({ questions: [question(1, { id: 'q1-v2' })] }, { questions: made });
    expect(spec.questions.map((q) => q.template)).toEqual([
      'q1-v2',
      ...made.map(() => 'ie-branch'),
    ]);
  });

  it("names a made question's kind from its template, none for one written by hand", () => {
    const made = pool(9).map((q, i) => ({ ...q, id: `ie-branch-${i}0c7d7` }));
    const spec = parseQuiz(
      { questions: [question(1)], templates: [{ id: 'ie-branch', kind: 'prints' }] },
      { questions: made },
    );
    expect(spec.questions.map((q) => q.kind)).toEqual([null, ...made.map(() => 'prints')]);
  });

  it.each([
    [null, 'no questions list'],
    [{ questions: 'q1' }, 'no questions list'],
    [{ templates: [] }, '0 questions, a test needs 6'],
    [{ questions: pool(5) }, '5 questions, a test needs 6'],
    [{ questions: [question(1, { id: 'Q 1' }), ...pool(10)] }, 'question 1 has a bad id'],
    [{ questions: [...pool(10), question(3)] }, 'question 11 repeats the id q3'],
    [{ questions: [question(1, { options: ['a', 'b'] }), ...pool(10)] }, 'q1 needs 4 options'],
    [
      { questions: [question(1, { options: ['a', 'b', ' ', 'd'] }), ...pool(10)] },
      'q1 option 3 has no text',
    ],
    [
      { questions: [question(1, { options: ['a', 'b', 'a', 'd'] }), ...pool(10)] },
      'q1 repeats an option',
    ],
    [{ questions: [question(1, { answer: 4 }), ...pool(10)] }, 'q1 has no right option'],
    [{ questions: [question(1, { answer: 1.5 }), ...pool(10)] }, 'q1 has no right option'],
    [{ questions: [question(1, { code: 3 }), ...pool(10)] }, "q1 has code that isn't text"],
    [{ questions: [question(1, { output: '' }), ...pool(10)] }, 'q1 output has no text'],
    [{ questions: [question(1, { text: '' }), ...pool(10)] }, 'q1 has no text'],
  ])('refuses a broken file (%#)', (raw, message) => {
    expect(() => parseQuiz(raw)).toThrow(message);
  });
});

describe('pairProblems', () => {
  const en = parseQuiz({ questions: [question(1, { code: 'x = 1' }), ...pool(10).slice(1)] });

  it('takes a translation with the same questions and right answers', () => {
    const ro = parseQuiz({
      questions: [question(1, { code: 'y = 1', text: 'Intrebarea 1?' }), ...pool(10).slice(1)],
    });
    expect(pairProblems(en, ro)).toEqual([]);
  });

  it('names what differs', () => {
    const ro = parseQuiz({
      questions: [
        question(1),
        question(2, { output: '2' }),
        question(3, { answer: 2 }),
        question(4, { id: 'q40' }),
        ...pool(11).slice(4),
      ],
    });
    expect(pairProblems(en, ro)).toEqual([
      '10 questions in English, 11 in Romanian',
      'q1 has code in one language only',
      'q2 has an output in one language only',
      'q3 has another right option in Romanian',
      'question 4 is q4 in English, q40 in Romanian',
    ]);
  });
});

describe('loading a lesson', () => {
  beforeAll(() => {
    fs.mkdirSync(path.join(dir, 'ro'));
    fs.writeFileSync(path.join(dir, 'print-quiz.json'), JSON.stringify({ questions: pool() }));
    const ro = pool().map((q) => ({ ...q, text: q.text.replace('Question', 'Intrebarea') }));
    fs.writeFileSync(path.join(dir, 'ro', 'print-quiz.json'), JSON.stringify({ questions: ro }));
    fs.writeFileSync(
      path.join(dir, 'lists-quiz.json'),
      JSON.stringify({ questions: poolOf('lists') }),
    );
    fs.writeFileSync(path.join(dir, 'lists.md'), '# Lists');
    // A lesson with only templates: its questions are the made ones
    fs.writeFileSync(path.join(dir, 'for-quiz.json'), JSON.stringify({ templates: [] }));
    const made = pool().map((q) => ({ ...q, id: `made-${q.id}`, output: 'x' }));
    fs.writeFileSync(path.join(dir, 'for-quiz-made.json'), JSON.stringify({ questions: made }));
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  it('reads the questions in the page language, English when there is no translation', () => {
    expect(loadQuiz('print', 'ro')?.questions[0].text).toBe('Intrebarea 1?');
    expect(loadQuiz('print', 'en')?.questions[0].text).toBe('Question 1?');
    expect(loadQuiz('lists', 'ro')?.questions[0].text).toBe('Question 1?');
  });

  it('reads the made questions of a lesson with only templates', () => {
    const spec = loadQuiz('for', 'ro')!;
    expect(spec.questions).toHaveLength(10);
    expect(spec.questions[0]).toMatchObject({ id: 'made-q1', output: 'x' });
  });

  it('has nothing for a lesson without questions', () => {
    expect(loadQuiz('while', 'en')).toBeNull();
    expect(loadQuiz('while', 'ro')).toBeNull();
    expect(hasQuiz('while')).toBe(false);
    expect(hasQuiz('print')).toBe(true);
  });

  it('lists the lessons that have questions, not their made files', () => {
    expect(quizSlugs().sort()).toEqual(['for', 'lists', 'print']);
    expect(quizFiles('for', 'ro')).toEqual({
      quiz: path.join(dir, 'ro', 'for-quiz.json'),
      made: path.join(dir, 'ro', 'for-quiz-made.json'),
    });
  });
  describe('a planet with no questions of its own', () => {
    const write = (name: string, content: unknown) =>
      fs.writeFileSync(path.join(dir, name), JSON.stringify(content));

    beforeAll(() => {
      const made = poolOf('break').map((q) => ({ ...q, id: `br-loop-${q.id}` }));
      write('break-quiz.json', { templates: [{ id: 'br-loop', kind: 'prints' }] });
      write('break-quiz-made.json', { questions: made });
      write('recap-lists-quiz.json', { questions: poolOf('recap-lists') });
      write('project-game-quiz.json', { questions: poolOf('project-game') });
    });

    it("gives a recap the questions of its chapter's planets, each named by its planet", () => {
      const spec = loadQuiz('recap-loops', 'en')!;
      expect(spec.questions).toHaveLength(30);
      expect(spec.questions.map((q) => q.id)).toEqual([
        ...pool().map((q) => `print/${q.id}`),
        ...pool().map((q) => `for/made-${q.id}`),
        ...pool().map((q) => `break/br-loop-${q.id}`),
      ]);
      expect(new Set(spec.questions.map((q) => q.id)).size).toBe(30);
    });

    it('keeps a borrowed question as its planet has it, its template named by the planet too', () => {
      const own = loadQuiz('break', 'en')!.questions[2];
      const borrowed = loadQuiz('recap-loops', 'en')!.questions[22];
      expect(borrowed).toEqual({ ...own, id: 'break/br-loop-q3', template: 'break/br-loop' });
      expect(borrowed.kind).toBe('prints');
      expect(loadQuiz('recap-loops', 'en')!.questions[0].template).toBe('print/q1');
    });

    it('reads each borrowed question in the page language, English where its planet has no translation', () => {
      const en = loadQuiz('recap-loops', 'en')!;
      const ro = loadQuiz('recap-loops', 'ro')!;
      expect(ro.questions[0].text).toBe('Intrebarea 1?');
      expect(ro.questions[10].text).toBe('Question 1?');
      expect(pairProblems(en, ro)).toEqual([]);
    });

    it('gives a project the questions of every planet before it', () => {
      const from = loadQuiz('project-bank', 'en')!.questions.map((q) => q.id.split('/')[0]);
      expect([...new Set(from)]).toEqual([
        'print',
        'for',
        'break',
        'lists',
        'recap-lists',
        'project-game',
      ]);
      expect(from).toHaveLength(60);
    });

    it('leaves a recap or a project with a quiz file its own pool', () => {
      expect(loadQuiz('recap-lists', 'en')!.questions.map((q) => q.id)).toEqual(
        pool().map((q) => q.id),
      );
      expect(loadQuiz('project-game', 'ro')!.questions).toHaveLength(10);
    });

    it('has nothing for a planet whose sources have no questions, nor for a lesson', () => {
      expect(loadQuiz('recap-dicts', 'en')).toBeNull();
      expect(loadQuiz('recap-dicts', 'ro')).toBeNull();
      expect(loadQuiz('dicts', 'en')).toBeNull();
      expect(loadQuiz('recap-nothing', 'en')).toBeNull();
    });

    it('lists the planets a test can be opened on, in their order', () => {
      expect(quizPlanets()).toEqual([
        'print',
        'for',
        'break',
        'recap-loops',
        'lists',
        'recap-lists',
        'project-game',
        'project-bank',
      ]);
      expect(quizSlugs()).not.toContain('recap-loops');
      expect(hasQuiz('recap-loops')).toBe(false);
    });

    it('reads a pool once, and again when its files change', () => {
      const first = loadQuiz('lists', 'en')!;
      expect(loadQuiz('lists', 'en')).toBe(first);
      const borrowed = loadQuiz('project-bank', 'en')!.questions.find((q) => q.id === 'lists/q1');
      expect(loadQuiz('project-bank', 'en')!.questions).toContain(borrowed);

      write('lists-quiz.json', { questions: poolOf('lists', 11) });
      expect(loadQuiz('lists', 'en')!.questions).toHaveLength(11);
      expect(loadQuiz('project-bank', 'en')!.questions).toHaveLength(61);
      write('lists-quiz-made.json', { questions: [question(12, { code: 'lists' })] });
      expect(loadQuiz('lists', 'en')!.questions).toHaveLength(12);
      expect(loadQuiz('project-bank', 'en')!.questions.at(-21)!.id).toBe('lists/q12');
    });

    it('takes a question two sources share from the first, the same one in both languages', () => {
      // `while` asks two of Print's questions again, with options of its own
      const again = pool(2).map((q) => ({ ...q, options: ['e', 'f', 'g', 'h'] }));
      write('while-quiz.json', { questions: [...again, ...poolOf('while').slice(2)] });
      const ids = loadQuiz('recap-loops', 'en')!.questions.map((q) => q.id);
      expect(ids).toHaveLength(38);
      expect(ids).toEqual(expect.arrayContaining(['print/q1', 'print/q2', 'while/q3']));
      expect(ids).not.toContain('while/q1');
      // Only Print has a translation, so the two no longer read the same there
      expect(loadQuiz('recap-loops', 'ro')!.questions.map((q) => q.id)).toEqual(ids);
      expect(loadQuiz('while', 'en')!.questions).toHaveLength(10);
      fs.rmSync(path.join(dir, 'while-quiz.json'));
    });

    it('gives a planet its questions as soon as one of its sources has some', () => {
      expect(quizPlanets()).not.toContain('recap-dicts');
      write('dicts-quiz.json', { questions: poolOf('dicts') });
      expect(loadQuiz('recap-dicts', 'en')!.questions.map((q) => q.id)).toEqual(
        pool().map((q) => `dicts/${q.id}`),
      );
      expect(quizPlanets()).toContain('recap-dicts');
    });
  });
});
