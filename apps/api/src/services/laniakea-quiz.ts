import fs from 'fs';
import path from 'path';
import {
  LANIAKEA_COURSE,
  QUIZ_LENGTH,
  QUIZ_OPTIONS,
  borrowedId,
  quizSources,
} from '@cyberstars/shared/laniakea';
import { contentDir } from './paths.js';
import { PLANET_LIST } from './laniakea-planets.js';

// A lesson's questions for Laniakea live next to it as <slug>-quiz.json, with
// ro/<slug>-quiz.json in Romanian. They stay on the server like solutions (the
// static-content generator copies only markdown), so a student can't read the
// answers before a test.
//
//   { "questions": [{ "id": "q1", "text": "...", "code": "...", "output": "...", "options": [4], "answer": 0 }],
//     "templates": [...] }
//
// `code` and `output` are optional and `answer` is the right option's place. A
// made question about a short program may hold `orders`, the orders of the
// program's lines that print the same (laniakea-templates.ts). An
// id names one question for good, since the server remembers which ones a
// student has seen: a question that changes its meaning gets a new id. The
// Romanian file has the same questions, in the same order, with the same ids and
// right answers.
//
// `templates` make more questions from code (laniakea-templates.ts): `npm run
// make:quiz` runs them with Python and writes what they make to
// <slug>-quiz-made.json beside the quiz file, in the same shape. A lesson's pool
// is both files' questions, so a lesson may have only templates.
//
// A recap or a project planet with no quiz file borrows its pool from other
// planets (quizSources): their questions as they are, each named by its planet
// and its id there, `strings/q3`. A question that reads the same on two of them
// comes from the first one only.
export interface QuizQuestionSpec {
  id: string;
  text: string;
  code: string | null;
  output: string | null;
  options: string[];
  answer: number;
  orders?: string[];
}

// A question of a lesson's pool: as its file holds it, the template that made
// it, or its own id when it was written by hand, and that template's kind
// (laniakea-templates.ts), null for one written by hand.
export interface PoolQuestion extends QuizQuestionSpec {
  template: string;
  kind: string | null;
}

export interface QuizSpec {
  questions: PoolQuestion[];
}

const QUIZ_SUFFIX = '-quiz.json';
const MADE_SUFFIX = '-quiz-made.json';
export const QUIZ_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// An order of a program's lines, each by its place in the program: "0213"
const LINE_ORDER = /^\d+$/;

function text(value: unknown, where: string): string {
  if (typeof value !== 'string' || value.trim() === '') throw new Error(`${where} has no text`);
  return value;
}

// The questions a quiz file holds: none when it has only templates.
function questionsIn(raw: unknown): Record<string, unknown>[] {
  if (typeof raw !== 'object' || raw === null) throw new Error('no questions list');
  const list = (raw as { questions?: unknown }).questions;
  if (list === undefined) return [];
  if (!Array.isArray(list)) throw new Error('no questions list');
  return list as Record<string, unknown>[];
}

// A made question's id is its template's id, a dash and a hash of its values
// (madeId in laniakea-templates.ts).
const templateOf = (madeId: string) => madeId.replace(/-[^-]*$/, '');

// The kind of each of a quiz file's templates, by id.
function templateKinds(raw: unknown): Map<string, string> {
  const list = (raw as { templates?: unknown } | null)?.templates;
  const kinds = new Map<string, string>();
  if (!Array.isArray(list)) return kinds;
  for (const t of list as { id?: unknown; kind?: unknown }[]) {
    if (typeof t?.id === 'string' && typeof t.kind === 'string') kinds.set(t.id, t.kind);
  }
  return kinds;
}

// Reads a lesson's pool from its files' contents, the quiz file and the made
// questions, or throws saying what is wrong with it.
export function parseQuiz(quiz: unknown, made: unknown = {}): QuizSpec {
  const hand = questionsIn(quiz);
  const kinds = templateKinds(quiz);
  const list = [...hand, ...questionsIn(made)];
  if (list.length < QUIZ_LENGTH) {
    throw new Error(`${list.length} questions, a test needs ${QUIZ_LENGTH}`);
  }
  const ids = new Set<string>();
  const questions = list.map((q: Record<string, unknown>, i): PoolQuestion => {
    const where = `question ${i + 1}`;
    if (typeof q?.id !== 'string' || !QUIZ_ID.test(q.id)) throw new Error(`${where} has a bad id`);
    if (ids.has(q.id)) throw new Error(`${where} repeats the id ${q.id}`);
    ids.add(q.id);
    const options = q.options;
    if (!Array.isArray(options) || options.length !== QUIZ_OPTIONS) {
      throw new Error(`${q.id} needs ${QUIZ_OPTIONS} options`);
    }
    options.forEach((o, j) => text(o, `${q.id} option ${j + 1}`));
    if (new Set(options).size !== options.length) throw new Error(`${q.id} repeats an option`);
    if (
      !Number.isInteger(q.answer) ||
      (q.answer as number) < 0 ||
      (q.answer as number) >= QUIZ_OPTIONS
    ) {
      throw new Error(`${q.id} has no right option`);
    }
    if (q.code !== undefined && typeof q.code !== 'string') {
      throw new Error(`${q.id} has code that isn't text`);
    }
    if (q.output !== undefined) text(q.output, `${q.id} output`);
    const orders = q.orders;
    if (
      orders !== undefined &&
      !(
        Array.isArray(orders) &&
        orders.length > 0 &&
        orders.every((o) => typeof o === 'string' && LINE_ORDER.test(o))
      )
    ) {
      throw new Error(`${q.id} has orders that aren't lines' places`);
    }
    return {
      id: q.id,
      text: text(q.text, q.id),
      code: (q.code as string | undefined) ?? null,
      output: (q.output as string | undefined) ?? null,
      options: options as string[],
      answer: q.answer as number,
      ...(orders !== undefined && { orders: orders as string[] }),
      template: i < hand.length ? q.id : templateOf(q.id),
      kind: i < hand.length ? null : (kinds.get(templateOf(q.id)) ?? null),
    };
  });
  return { questions };
}

// How a question reads: two with the same text, code and output are one to the
// student, whatever their options.
export const readsAs = (q: Pick<QuizQuestionSpec, 'text' | 'code' | 'output'>) =>
  JSON.stringify([q.text, q.code, q.output]);

// What makes a Romanian file a translation of the English one, or [] when it is.
export function pairProblems(en: QuizSpec, ro: QuizSpec): string[] {
  const problems: string[] = [];
  if (en.questions.length !== ro.questions.length) {
    problems.push(
      `${en.questions.length} questions in English, ${ro.questions.length} in Romanian`,
    );
  }
  en.questions.forEach((q, i) => {
    const r = ro.questions[i];
    if (!r) return;
    if (r.id !== q.id)
      problems.push(`question ${i + 1} is ${q.id} in English, ${r.id} in Romanian`);
    else if (r.answer !== q.answer) problems.push(`${q.id} has another right option in Romanian`);
    else if ((r.code === null) !== (q.code === null)) {
      problems.push(`${q.id} has code in one language only`);
    } else if ((r.output === null) !== (q.output === null)) {
      problems.push(`${q.id} has an output in one language only`);
    }
  });
  return problems;
}

function quizPath(slug: string, lang: 'en' | 'ro', suffix = QUIZ_SUFFIX): string {
  const dir = contentDir(LANIAKEA_COURSE);
  return lang === 'ro' ? path.join(dir, 'ro', slug + suffix) : path.join(dir, slug + suffix);
}

// Where a lesson's questions are in one language: the quiz file (questions and
// templates) and the made questions beside it.
export function quizFiles(slug: string, lang: 'en' | 'ro'): { quiz: string; made: string } {
  return { quiz: quizPath(slug, lang), made: quizPath(slug, lang, MADE_SUFFIX) };
}

function readJson(file: string): unknown {
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
}

// A lesson's pool as its files hold it, kept while they stay as they were: a
// planet that borrows reads the pool of every planet it borrows from for each
// answer. `lent` is the pool as another planet asks it, and `reads` how each of
// its questions reads, by the id it has there.
interface Kept {
  stamp: string;
  spec: QuizSpec;
  lent?: PoolQuestion[];
  reads?: Map<string, string>;
}

const kept = new Map<string, Kept>();

// What tells a file from its earlier self, or '' when it isn't there.
function stampOf(file: string): string {
  const stat = fs.statSync(file, { throwIfNoEntry: false });
  return stat ? `${stat.mtimeMs}:${stat.size}` : '';
}

// The pool of the lesson's own files in one language, or null when it has no
// quiz file in it.
function ownPool(slug: string, lang: 'en' | 'ro'): Kept | null {
  const files = quizFiles(slug, lang);
  const quiz = stampOf(files.quiz);
  if (!quiz) return null;
  const stamp = `${quiz} ${stampOf(files.made)}`;
  const hit = kept.get(files.quiz);
  if (hit?.stamp === stamp) return hit;
  const fresh = { stamp, spec: parseQuiz(readJson(files.quiz), readJson(files.made)) };
  kept.set(files.quiz, fresh);
  return fresh;
}

// The lesson's own pool in the page's language, the English one when it has
// no Romanian.
function ownQuiz(slug: string, lang: 'en' | 'ro'): Kept | null {
  return (lang === 'ro' ? ownPool(slug, 'ro') : null) ?? ownPool(slug, 'en');
}

// A planet's questions as a planet that borrows them asks them: each, and its
// template, named by the planet too, since ids repeat from lesson to lesson.
function lent(planet: string, pool: Kept): PoolQuestion[] {
  pool.lent ??= pool.spec.questions.map((q) => ({
    ...q,
    id: borrowedId(planet, q.id),
    template: borrowedId(planet, q.template),
  }));
  return pool.lent;
}

function readsOf(planet: string, pool: Kept): Map<string, string> {
  pool.reads ??= new Map(lent(planet, pool).map((q) => [q.id, readsAs(q)]));
  return pool.reads;
}

const PLANET_ORDER = PLANET_LIST.map((p) => p.slug);

// The planets whose questions a planet with none of its own asks.
function sourcesOf(slug: string): string[] {
  return quizSources(PLANET_ORDER, slug)?.planets ?? [];
}

// The questions a planet borrows, without those that read the same as one of an
// earlier source. The English ones tell which, so both languages keep the same.
function borrowedPool(slug: string, lang: 'en' | 'ro'): PoolQuestion[] {
  const asked = new Set<string>();
  return sourcesOf(slug).flatMap((planet) => {
    const en = ownPool(planet, 'en');
    const pool = ownQuiz(planet, lang);
    if (!en || !pool) return [];
    const reads = readsOf(planet, en);
    const fresh = lent(planet, pool).filter((q) => !asked.has(reads.get(q.id) ?? ''));
    for (const read of reads.values()) asked.add(read);
    return fresh;
  });
}

// A planet's questions in the page's language, the English ones where there
// is no Romanian: its lesson's own, else the ones it borrows, or null when it
// has neither.
export function loadQuiz(slug: string, lang: 'en' | 'ro'): QuizSpec | null {
  const own = ownQuiz(slug, lang);
  if (own) return own.spec;
  const questions = borrowedPool(slug, lang);
  return questions.length > 0 ? { questions } : null;
}

export function hasQuiz(slug: string): boolean {
  return fs.existsSync(quizPath(slug, 'en'));
}

// The slugs of the lessons that have questions of their own, read from the
// course's folder.
export function quizSlugs(): string[] {
  return fs
    .readdirSync(contentDir(LANIAKEA_COURSE))
    .filter((f) => f.endsWith(QUIZ_SUFFIX))
    .map((f) => f.slice(0, -QUIZ_SUFFIX.length));
}

// The planets a test can be opened on: those with questions of their own and
// those that borrow from at least one of them.
export function quizPlanets(): string[] {
  const own = new Set(quizSlugs());
  return PLANET_ORDER.filter(
    (slug) => own.has(slug) || sourcesOf(slug).some((planet) => own.has(planet)),
  );
}
