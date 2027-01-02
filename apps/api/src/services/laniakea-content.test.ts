import { describe, it, expect } from 'vitest';
import fs from 'fs';
import { lessons } from '@cyberstars/content/curriculum';
import {
  LANIAKEA_COURSE,
  QUIZ_LENGTH,
  QUIZ_SAME_TEXT,
  borrowedId,
  planetLessons,
  questionOwner,
  quizSources,
} from '@cyberstars/shared/laniakea';
import { contentDir } from './paths.js';
import {
  loadQuiz,
  pairProblems,
  quizFiles,
  quizPlanets,
  quizSlugs,
  readsAs,
  type QuizQuestionSpec,
} from './laniakea-quiz.js';
import { madeId, parseTemplates, planLesson, sameQuestions } from './laniakea-templates.js';
import { puzzleOf, typedRight } from './laniakea-forms.js';

// Every lesson's questions as they ship: a pool a test can be drawn from, in
// English and Romanian, the Romanian a true translation (same questions, same
// right answers) whose code stays ASCII like the Romanian lessons' code. The
// made questions must be the ones the templates make now; whether their answers
// are right takes running them, which `npm run check:quiz` does in CI.
const read = (file: string): unknown =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
const madeIds = (file: string) =>
  ((read(file) as { questions?: { id: string }[] }).questions ?? []).map((q) => q.id);
// The planets' slugs in lesson order: a lesson inside First steps asks nothing
// of its own
const planetOrder = planetLessons(
  lessons
    .filter((l) => l.courseKey === LANIAKEA_COURSE)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((l) => l.slug),
).map((p) => p.slug);
const planets = new Set(planetOrder);
// The lesson that first teaches a kind of question, and each error a
// which-error question may name, so a planet before it never asks about it
// (CYB-106)
const KIND_FROM: Record<string, string> = { 'which-input': 'input', 'which-error': 'scope' };
const ERROR_FROM: Record<string, string> = {
  IndexError: 'lists',
  KeyError: 'dictionaries',
  TypeError: 'tuples',
  NameError: 'scope',
  SyntaxError: 'default-params',
  ValueError: 'try-except',
  ZeroDivisionError: 'try-except',
  FileNotFoundError: 'read-file',
  AttributeError: 'classes-objects',
};
// Of a planet's hand-written questions, how many may have the right option as
// the longest of the four, and as the shortest: about what chance gives, so
// neither picking the longest nor ruling it out helps (CYB-105). A tenth to a
// quarter of them: 3 to 7 of 30, 2 to 3 of 12
const byLength = (count: number) => ({ min: Math.ceil(count / 10), max: Math.floor(count / 4) });

describe('Laniakea questions', () => {
  const slugs = quizSlugs();

  it('has questions for at least one lesson', () => {
    expect(slugs.length).toBeGreaterThan(0);
  });

  it.each(slugs)('%s belongs to a planet and reads in both languages', (slug) => {
    expect(planets.has(slug)).toBe(true);
    expect(fs.existsSync(quizFiles(slug, 'ro').quiz)).toBe(true);
    const en = loadQuiz(slug, 'en')!;
    const ro = loadQuiz(slug, 'ro')!;
    expect(pairProblems(en, ro)).toEqual([]);
    const notAscii = ro.questions.filter((q) => q.code !== null && /[^\x20-\x7e\n]/.test(q.code));
    expect(notAscii.map((q) => q.id)).toEqual([]);
  });

  it.each(slugs)("%s doesn't give its right options away by their length", (slug) => {
    const off = (['en', 'ro'] as const).flatMap((lang) => {
      const hand = (read(quizFiles(slug, lang).quiz) as { questions: QuizQuestionSpec[] })
        .questions;
      let longest = 0;
      let shortest = 0;
      for (const q of hand) {
        const right = q.options[q.answer].length;
        const others = q.options.filter((_, i) => i !== q.answer).map((o) => o.length);
        if (right > Math.max(...others)) longest++;
        if (right < Math.min(...others)) shortest++;
      }
      const { min, max } = byLength(hand.length);
      const outside = (n: number) => n < min || n > max;
      return outside(longest) || outside(shortest)
        ? [`${lang}: longest in ${longest}, shortest in ${shortest} of ${hand.length}`]
        : [];
    });
    expect(off).toEqual([]);
  });

  it.each(slugs)('%s has the made questions its templates make', (slug) => {
    const en = quizFiles(slug, 'en');
    const ro = quizFiles(slug, 'ro');
    const plan = planLesson(parseTemplates(read(en.quiz)), parseTemplates(read(ro.quiz)));
    expect(madeIds(en.made)).toEqual(plan.en.map((p) => p.id));
    expect(madeIds(ro.made)).toEqual(plan.ro.map((p) => p.id));
  });

  // What make:quiz wrote for a question that can be put in order reads as
  // orders of its own program's lines, in each language
  it.each(slugs)("%s keeps orders only of a question's own lines", (slug) => {
    const off = (['en', 'ro'] as const).flatMap((lang) =>
      loadQuiz(slug, lang)!
        .questions.filter((q) => q.orders && !puzzleOf(q))
        .map((q) => `${lang}: ${q.id}`),
    );
    expect(off).toEqual([]);
  });

  // A question about what a program prints can be asked as true or false with
  // any of its options, and with a wrong one it has to be false: no wrong
  // output may read as the right one on screen. (A wrong program that prints
  // the right output is left out when the questions are made.)
  it.each(slugs)('%s has no wrong output that reads as the right one', (slug) => {
    const off = (['en', 'ro'] as const).flatMap((lang) =>
      loadQuiz(slug, lang)!
        .questions.filter(
          (q) =>
            q.kind === 'prints' &&
            q.options.some(
              (o, i) => i !== q.answer && typedRight('output', o, q.options[q.answer]),
            ),
        )
        .map((q) => `${lang}: ${q.id}`),
    );
    expect(off).toEqual([]);
  });

  // A test takes at most QUIZ_SAME_TEXT questions with one text, or the text's
  // share of the tests left in the round when that is more (drawQuestions). A
  // pool with no text on more than 2 of every 6, 33 of 100, keeps that share
  // at 2 unless the round's earlier tests took fewer of it (CYB-106)
  it.each(slugs)('%s has no text on more than its share of a test', (slug) => {
    const over: string[] = [];
    for (const lang of ['en', 'ro'] as const) {
      const pool = loadQuiz(slug, lang)!.questions;
      const limit = Math.floor((QUIZ_SAME_TEXT * pool.length) / QUIZ_LENGTH);
      const counts = new Map<string, number>();
      for (const q of pool) counts.set(q.text, (counts.get(q.text) ?? 0) + 1);
      for (const [text, n] of counts) {
        if (n > limit) over.push(`${lang}: "${text}" on ${n} of ${pool.length}, at most ${limit}`);
      }
    }
    expect(over).toEqual([]);
  });

  // A lesson that isn't a planet has no place in planetOrder, and indexOf's -1
  // would count it as taught everywhere
  it('names only planets as the lessons that teach a kind or an error', () => {
    const named = [...Object.values(KIND_FROM), ...Object.values(ERROR_FROM)];
    expect(named.filter((lesson) => !planets.has(lesson))).toEqual([]);
  });

  it.each(slugs)('%s asks only about what its lessons and the ones before teach', (slug) => {
    const taught = (lesson: string) => planetOrder.indexOf(lesson) <= planetOrder.indexOf(slug);
    const off: string[] = [];
    const made = (['en', 'ro'] as const).map(
      (lang) =>
        (read(quizFiles(slug, lang).made) as { questions?: QuizQuestionSpec[] }).questions ?? [],
    );
    // The Romanian twins have the same kinds and the English ids
    for (const t of parseTemplates(read(quizFiles(slug, 'en').quiz))) {
      const from = KIND_FROM[t.kind];
      if (from && !taught(from)) off.push(`${t.id}: ${t.kind} comes with ${from}`);
      if (t.kind !== 'which-error') continue;
      const ids = new Set(t.values.map((values) => madeId(t, values)));
      for (const questions of made) {
        for (const q of questions.filter((q) => ids.has(q.id))) {
          for (const name of q.options) {
            if (!(name in ERROR_FROM)) off.push(`${q.id}: ${name} isn't taught`);
            else if (!taught(ERROR_FROM[name]))
              off.push(`${q.id}: ${name} comes with ${ERROR_FROM[name]}`);
          }
        }
      }
    }
    expect(off).toEqual([]);
  });

  it('has no made questions left over from a lesson without a quiz file', () => {
    const made = (dir: string) =>
      fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('-quiz-made.json'))
        .map((f) => f.slice(0, -'-quiz-made.json'.length));
    const dir = contentDir(LANIAKEA_COURSE);
    const stray = [...made(dir), ...made(`${dir}/ro`)].filter((slug) => !slugs.includes(slug));
    expect(stray).toEqual([]);
  });
});

// A recap or a project planet with no quiz file asks other planets' questions:
// a recap its chapter's, a project those of every planet before it. So it asks
// only what was taught by then, in both languages, and every question keeps
// one name wherever it is asked.
describe('Laniakea planets that borrow their questions', () => {
  const own = new Set(quizSlugs());
  const borrowing = quizPlanets().filter((slug) => !own.has(slug));
  const sourcesOf = (slug: string) =>
    (quizSources(planetOrder, slug)?.planets ?? []).filter((planet) => own.has(planet));

  it('are recaps and projects, each asking planets that come before it', () => {
    const off = borrowing.filter((slug) => {
      const sources = sourcesOf(slug);
      const before = (planet: string) => planetOrder.indexOf(planet) < planetOrder.indexOf(slug);
      return sources.length === 0 || !sources.every(before);
    });
    expect(off).toEqual([]);
  });

  it.each(borrowing)('%s asks every question of its sources once, each under one name', (slug) => {
    const en = loadQuiz(slug, 'en')!;
    const ro = loadQuiz(slug, 'ro')!;
    expect(pairProblems(en, ro)).toEqual([]);
    expect(new Set(en.questions.map((q) => q.id)).size).toBe(en.questions.length);
    const owners = en.questions.map((q) => questionOwner(slug, q.id).planet);
    expect([...new Set(owners)]).toEqual(sourcesOf(slug));
    for (const lang of ['en', 'ro'] as const) {
      const pool = (lang === 'en' ? en : ro).questions;
      const ids = new Set(pool.map((q) => q.id));
      const theirs = sourcesOf(slug).flatMap((planet) =>
        loadQuiz(planet, lang)!.questions.map((q) => ({
          ...q,
          id: borrowedId(planet, q.id),
          template: borrowedId(planet, q.template),
        })),
      );
      expect(pool).toEqual(theirs.filter((q) => ids.has(q.id)));
      // Those left out read the same as one the planet asks
      if (lang === 'en') {
        const asked = new Set(pool.map(readsAs));
        expect(sameQuestions(pool)).toEqual([]);
        expect(theirs.filter((q) => !asked.has(readsAs(q)))).toEqual([]);
      }
    }
  });
});
