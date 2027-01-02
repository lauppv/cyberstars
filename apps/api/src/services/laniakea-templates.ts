import crypto from 'crypto';
import { QUIZ_OPTIONS } from '@cyberstars/shared/laniakea';
import { QUIZ_ID, type QuizQuestionSpec } from './laniakea-quiz.js';
import { GAP, ORDER_LINES, puzzleLines } from './laniakea-forms.js';

// Question templates (CYB-92): a question written once with blanks, which makes
// one question per set of values. They sit in the quiz file's `templates`, and
// `npm run make:quiz` runs their programs with Python and writes the questions
// they make to <slug>-quiz-made.json. Every right answer and every wrong option
// comes from running code, never typed by hand.
//
//   { "id": "add", "kind": "prints", "text": "What does this print?",
//     "code": "x = {{a}}\ny = {{b}}\nprint(x + y)",
//     "values": [{ "a": 7, "b": 3 }, { "a": 5, "b": 5 }],
//     "mistakes": [["x + y", "str(x) + str(y)"], ["x + y", "\"x + y\""], ["x + y", "x, y"]] }
//
// `{{name}}` is a blank, filled from each set of values in the text and the code
// (and in the mistakes, lines and values below). The kinds:
//
// - prints: the right option is what `code` prints. Each mistake, [what, instead]
//   with `what` once in the code, is the program a student writes by mistake,
//   and what it prints is a wrong option.
// - which-program: the options are `code` and the mistaken programs, and the
//   question shows what `code` prints.
// - missing-line: one line of `code` is only ___. `answer` fills it and each of
//   `wrong` is a line a student might put there; the question shows what the
//   program prints with the answer in.
// - missing-value: the same with ___ inside a line, filled with a value.
// - wrong-line: `bug`, [what, instead] on one line, breaks `code`. The question
//   shows the broken program and what `code` prints, and the options are the
//   broken line and three others, those of its kind (opening a block with
//   `:` or not) first, each nearest first.
// - holds: the right option is what `variable` holds once `code` ends, as
//   Python shows a value (repr, so "5" and 5 differ), and each mistake's
//   program gives a wrong one the same way.
// - which-input: `code` reads with input(); `answer` is what the user types,
//   a line for each input(), and each of `wrong` is something else they might
//   type. The question shows `code` and what it prints with the answer typed:
//   input() shows no prompt and the typed text doesn't show, so the output
//   doesn't give the answer away.
// - which-error: `code` stops with an error, and the right option is its name;
//   the wrong ones come from `wrong`, other errors' names.
//
// A wrong option that gives the right output (or for prints, one that fails or
// prints nothing) or repeats another option is passed over, so a template may
// list more than three; it needs three that stand for every set of values.
//
// A question about a whole program and what it prints (prints, which-program,
// missing-line, missing-value) can also be asked by putting the program's lines
// in order, when the program is short: make:quiz runs its lines in every order
// and the made question keeps, as `orders`, the ones that print the same, each
// by its lines' places in the program ("0213"). A student's order is right
// when it is one of them, so two lines that can swap never count as a mistake.
// The question gets no `orders`, and is never asked that way, when a random
// order would be right more often than a guess among its options, or when an
// order of its lines never ends.
//
// The Romanian file has each template's twin with the same id, kind and number
// of value sets, paired by position: numbers stay, words are translated, and its
// code stays ASCII. The made questions' ids come from the English values, so a
// question keeps its id in both languages while its kind and values stay.

const TEMPLATE_KINDS = [
  'prints',
  'which-program',
  'missing-line',
  'missing-value',
  'wrong-line',
  'holds',
  'which-input',
  'which-error',
] as const;
type TemplateKind = (typeof TEMPLATE_KINDS)[number];

// [what, instead]: the text a change replaces in the code, and what it puts there.
type Swap = [string, string];

export interface QuizTemplate {
  id: string;
  kind: TemplateKind;
  text: string;
  code: string;
  values: Record<string, string>[];
  // prints, which-program and holds
  mistakes: Swap[];
  // missing-line, missing-value and which-input
  answer: string;
  // those three and which-error, whose right option is the error its code stops with
  wrong: string[];
  // wrong-line
  bug: Swap | null;
  // holds
  variable: string;
}

// What running one program gave: what it printed, or the error that stopped it.
export type ProgramRun = { ok: true; out: string } | { ok: false; error: string };

// What running a program's lines in every order gave: each order that ran, by
// its lines' places, with what it printed, and how many orders read
// differently; or why nobody can say.
export type PuzzleRun =
  | { ok: true; orders: [string, string][]; tried: number }
  | { ok: false; error: string };

// One question a template makes: the programs to run, the lines to run in
// every order when its program is short enough to be put in order, and the
// question once the runs are in, the programs' in the same order. `build`
// throws, naming the template and its values, when the runs don't make a
// question.
export interface QuestionPlan {
  id: string;
  programs: string[];
  puzzle: string[] | null;
  build(runs: ProgramRun[], puzzle?: PuzzleRun | null): QuizQuestionSpec;
}

const WRONG = QUIZ_OPTIONS - 1;
const BLANK = /\{\{(\w+)\}\}/g;
const NOT_ASCII = /[^\x20-\x7e\n]/;
const NAME = /^[A-Za-z_]\w*$/;

function str(value: unknown, where: string): string {
  if (typeof value !== 'string' || value.trim() === '') throw new Error(`${where} has no text`);
  return value;
}

function list(value: unknown, where: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`${where} is not a list`);
  return value;
}

function count(text: string, part: string): number {
  return text.split(part).length - 1;
}

// A change to the code, [what, instead], whose `what` is there exactly once.
function swapIn(code: string, value: unknown, where: string): Swap {
  const pair = list(value, where);
  if (pair.length !== 2 || typeof pair[1] !== 'string') {
    throw new Error(`${where} is not a pair [what, instead]`);
  }
  const [what, instead] = [str(pair[0], where), pair[1]];
  if (what === instead) throw new Error(`${where} changes nothing`);
  if (count(code, what) !== 1) throw new Error(`${where}: "${what}" is not in the code once`);
  return [what, instead];
}

function valueSets(value: unknown, id: string): Record<string, string>[] {
  const sets = list(value, `${id} values`);
  if (sets.length === 0) throw new Error(`${id} has no values`);
  let names: string | null = null;
  return sets.map((set, i) => {
    if (typeof set !== 'object' || set === null || Array.isArray(set)) {
      throw new Error(`${id} value set ${i + 1} is not an object`);
    }
    const entries = Object.entries(set).map(([name, v]): [string, string] => {
      if (typeof v !== 'string' && typeof v !== 'number') {
        throw new Error(`${id} value ${name} in set ${i + 1} is not text or a number`);
      }
      return [name, String(v)];
    });
    const these = entries
      .map(([name]) => name)
      .sort()
      .join(', ');
    if (names !== null && these !== names) {
      throw new Error(`${id} value set ${i + 1} fills ${these}, the first fills ${names}`);
    }
    names = these;
    return Object.fromEntries(entries);
  });
}

// Reads a quiz file's templates ([] when it has none), or throws saying what is
// wrong with one.
export function parseTemplates(raw: unknown): QuizTemplate[] {
  const given = (raw as { templates?: unknown } | null)?.templates;
  if (given === undefined) return [];
  const ids = new Set<string>();
  return list(given, 'templates').map((value, i): QuizTemplate => {
    const t = (value ?? {}) as Record<string, unknown>;
    if (typeof t.id !== 'string' || !QUIZ_ID.test(t.id)) {
      throw new Error(`template ${i + 1} has a bad id`);
    }
    const id = t.id;
    if (ids.has(id)) throw new Error(`template ${i + 1} repeats the id ${id}`);
    ids.add(id);
    if (!TEMPLATE_KINDS.includes(t.kind as TemplateKind)) {
      throw new Error(`${id} has no kind of ${TEMPLATE_KINDS.join(', ')}`);
    }
    const kind = t.kind as TemplateKind;
    const code = str(t.code, `${id} code`);
    const template: QuizTemplate = {
      id,
      kind,
      text: str(t.text, id),
      code,
      values: valueSets(t.values, id),
      mistakes: [],
      answer: '',
      wrong: [],
      bug: null,
      variable: '',
    };
    if (kind === 'prints' || kind === 'which-program' || kind === 'holds') {
      template.mistakes = list(t.mistakes, `${id} mistakes`).map((m, j) =>
        swapIn(code, m, `${id} mistake ${j + 1}`),
      );
      if (template.mistakes.length < WRONG) throw new Error(`${id} needs ${WRONG} mistakes`);
      if (kind === 'holds') template.variable = str(t.variable, `${id} variable`);
    } else if (kind === 'wrong-line') {
      template.bug = swapIn(code, t.bug, `${id} bug`);
      if (template.bug.some((part) => part.includes('\n'))) {
        throw new Error(`${id} bug changes more than one line`);
      }
    } else if (kind === 'which-input' || kind === 'which-error') {
      if (code.includes(GAP))
        throw new Error(`${id} code has a ${GAP}, which its kind doesn't fill`);
      if (kind === 'which-input') template.answer = str(t.answer, `${id} answer`);
      template.wrong = list(t.wrong, `${id} wrong`).map((w, j) => str(w, `${id} wrong ${j + 1}`));
      if (template.wrong.length < WRONG) throw new Error(`${id} needs ${WRONG} wrong options`);
    } else {
      if (count(code, GAP) !== 1) throw new Error(`${id} code needs one ${GAP}`);
      const line = code.split('\n').find((l) => l.includes(GAP))!;
      const whole = line.trim() === GAP;
      if (kind === 'missing-line' && !whole) {
        throw new Error(`${id}: the ${GAP} of a missing line is a line of its own`);
      }
      if (kind === 'missing-value' && whole) {
        throw new Error(`${id}: the ${GAP} of a missing value is inside a line`);
      }
      template.answer = str(t.answer, `${id} answer`);
      template.wrong = list(t.wrong, `${id} wrong`).map((w, j) => str(w, `${id} wrong ${j + 1}`));
      if (template.wrong.length < WRONG) throw new Error(`${id} needs ${WRONG} wrong options`);
    }
    return template;
  });
}

// Puts each blank's value in `text`. A blank with no value throws, wherever it
// is: left in a program it stops it with a SyntaxError, which drops a mistake
// without a word or becomes a which-error question's right answer, and left in
// an option it shows as `{{name}}`.
function fill(text: string, values: Record<string, string>, where: string): string {
  return text.replace(BLANK, (blank, name: string) => {
    if (!Object.hasOwn(values, name)) throw new Error(`${where}: ${blank} has no value`);
    return values[name];
  });
}

function swapped(code: string, [what, instead]: Swap): string {
  return code.replace(what, () => instead);
}

// A program that prints, last and on a line of its own, what `variable` holds
// once `code` ends: the empty print() ends a last line the code left open with
// `end=""`, which shows as an empty line otherwise.
function showing(code: string, variable: string): string {
  return `${code}\nprint()\nprint(repr(${variable}))`;
}

// A program where input() gives the lines `typed` one by one, without showing
// a prompt or the line, and fails once they run out, as with no one typing.
function typing(code: string, typed: string): string {
  return [
    `__typed = iter(${JSON.stringify(typed.split('\n'))})`,
    'def input(prompt=""):',
    '    return next(__typed)',
    code,
  ].join('\n');
}

// What a program prints as an option shows it: trailing spaces and the empty
// lines at the end left out, since they don't show.
function shown(out: string): string {
  return out
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .replace(/\n+$/, '');
}

// The orders of a program's lines that print `out`, the program's own first,
// or null when they don't make a question: the program as written isn't one of
// them, or a random order is right more often than a guess among the options.
function rightOrders(run: PuzzleRun | null | undefined, out: string): string[] | null {
  if (!run?.ok) return null;
  const right = run.orders
    .filter(([, printed]) => shown(printed) === out)
    .map(([order]) => order)
    .sort();
  if (right.length === 0 || [...right[0]].some((place, i) => Number(place) !== i)) return null;
  return right.length * QUIZ_OPTIONS <= run.tried ? right : null;
}

// The id of the question a set of values makes: the template's, then a hash of
// the kind and the values, so it changes only when they do.
export function madeId(t: QuizTemplate, values: Record<string, string>): string {
  const sorted = Object.keys(values)
    .sort()
    .map((name) => [name, values[name]]);
  const hash = crypto
    .createHash('sha1')
    .update(t.kind + JSON.stringify(sorted))
    .digest('hex');
  return `${t.id}-${hash.slice(0, 6)}`;
}

// The questions a template makes, one per set of values: `ids` are the English
// twin's, which a Romanian template shares.
export function planTemplate(
  t: QuizTemplate,
  lang: 'en' | 'ro',
  ids = t.values.map((values) => madeId(t, values)),
): QuestionPlan[] {
  if (new Set(ids).size !== ids.length) throw new Error(`${t.id} repeats a set of values`);
  return t.values.map((values, k): QuestionPlan => {
    const where = `${t.id} with ${JSON.stringify(values)}`;
    const f = (text: string) => fill(text, values, where);
    const text = f(t.text);
    const code = f(t.code);

    // What the program the question is about prints: it has to run and print.
    const printed = (run: ProgramRun): string => {
      if (!run.ok) throw new Error(`${where}: the program fails (${run.error})`);
      const out = shown(run.out);
      if (out === '') throw new Error(`${where}: the program prints nothing`);
      return out;
    };
    const gives = (run: ProgramRun, out: string) => run.ok && shown(run.out) === out;
    // The first three wrong options that stand, each null when it doesn't.
    const pick = (right: string, options: (string | null)[]): string[] => {
      const picked: string[] = [];
      for (const option of options) {
        if (picked.length === WRONG) break;
        if (option !== null && option !== right && !picked.includes(option)) picked.push(option);
      }
      if (picked.length < WRONG) {
        throw new Error(
          `${where}: only ${picked.length} of its wrong options stand, each must give another answer and differ from the rest`,
        );
      }
      return picked;
    };
    const question = (
      q: Pick<QuizQuestionSpec, 'code' | 'output'>,
      right: string,
      wrong: string[],
    ): QuizQuestionSpec => ({ id: ids[k], text, ...q, options: [right, ...wrong], answer: 0 });

    // The question with the orders of its program's lines that print `out`,
    // when it can be asked by putting them in order
    const ordered = (
      q: QuizQuestionSpec,
      out: string,
      run: PuzzleRun | null | undefined,
    ): QuizQuestionSpec => {
      const orders = rightOrders(run, out);
      return orders ? { ...q, orders } : q;
    };
    // The lines of a whole program, when few enough to run in every order
    const puzzleOf = (program: string): string[] | null => {
      const lines = puzzleLines(program);
      return lines.length <= ORDER_LINES ? lines : null;
    };

    let plan: Omit<QuestionPlan, 'id'>;
    if (t.kind === 'prints' || t.kind === 'which-program') {
      const mistaken = t.mistakes.map((m) => f(swapped(t.code, m)));
      plan = {
        programs: [code, ...mistaken],
        puzzle: puzzleOf(code),
        build: ([run, ...runs], puzzle) => {
          const out = printed(run);
          if (t.kind === 'prints') {
            const wrong = runs.map((r) => (r.ok && shown(r.out) !== '' ? shown(r.out) : null));
            return ordered(question({ code, output: null }, out, pick(out, wrong)), out, puzzle);
          }
          const wrong = mistaken.map((p, i) => (gives(runs[i], out) ? null : p));
          return ordered(
            question({ code: null, output: out }, code, pick(code, wrong)),
            out,
            puzzle,
          );
        },
      };
    } else if (t.kind === 'wrong-line') {
      const broken = f(swapped(t.code, t.bug!));
      const lines = broken.split('\n');
      const codeLines = code.split('\n');
      const at = codeLines.findIndex((line, i) => line !== lines[i]);
      plan = {
        programs: [code, broken],
        puzzle: null,
        build: ([run, brokenRun]) => {
          const out = printed(run);
          if (at < 0) throw new Error(`${where}: the bug changes nothing`);
          if (gives(brokenRun, out))
            throw new Error(`${where}: the broken program still prints it`);
          const bad = lines[at].trim();
          // The lines a student hunting the bug would suspect, not the
          // program's first lines, which are often a plain `x = 5`: on each
          // side of the bug first the ones of the kind the line had before it
          // (one that starts a block, like an if, elif, else, for, while or
          // def, or a plain one), then the rest, each nearest first. How many
          // come from above, of the counts the program allows, is the question
          // id's, so the broken line isn't always the middle one of the four.
          const opens = (line: string) => /^(if|elif|else|for|while|def)\b/.test(line.trim());
          const kind = opens(codeLines[at]);
          const kept = lines
            .map((line, i) => ({ line: line.trim(), i, other: opens(line) !== kind }))
            .filter(({ line, i }) => line !== '' && i !== at)
            .sort(
              (a, b) =>
                Number(a.other) - Number(b.other) || Math.abs(a.i - at) - Math.abs(b.i - at),
            )
            .map(({ line, i }) => ({ line, up: i < at }));
          const up = kept.filter((l) => l.up).map(({ line }) => line);
          const down = kept.filter((l) => !l.up).map(({ line }) => line);
          const fewest = Math.max(0, WRONG - down.length);
          const most = Math.min(WRONG, up.length);
          const seed = parseInt(
            crypto.createHash('sha1').update(ids[k]).digest('hex').slice(0, 8),
            16,
          );
          const above = fewest + (seed % Math.max(1, most - fewest + 1));
          const others = [...up.slice(0, above), ...down, ...up.slice(above)];
          return question({ code: broken, output: out }, bad, pick(bad, others));
        },
      };
    } else if (t.kind === 'holds') {
      const variable = f(t.variable);
      if (!NAME.test(variable)) throw new Error(`${where}: ${variable} isn't a variable's name`);
      const mistaken = t.mistakes.map((m) => f(swapped(t.code, m)));
      // What the program's last line printed: the variable's value
      const held = (out: string) => out.split('\n').pop()!;
      plan = {
        programs: [code, ...mistaken].map((p) => showing(p, variable)),
        puzzle: null,
        build: ([run, ...runs]) => {
          const value = held(printed(run));
          const wrong = runs.map((r) => (r.ok && shown(r.out) !== '' ? held(shown(r.out)) : null));
          return question({ code, output: null }, value, pick(value, wrong));
        },
      };
    } else if (t.kind === 'which-error') {
      plan = {
        programs: [code],
        puzzle: null,
        build: ([run]) => {
          // A timeout stops it too, but with no error of Python's to name
          if (run.ok || !/Error$/.test(run.error)) {
            throw new Error(`${where}: the program doesn't stop with an error`);
          }
          return question({ code, output: null }, run.error, pick(run.error, t.wrong.map(f)));
        },
      };
    } else {
      // missing-line, missing-value and which-input: the program with each
      // option in it, typed for which-input and in the ___ for the others
      const answer = f(t.answer);
      const wrong = t.wrong.map(f);
      const withOption = (option: string) =>
        t.kind === 'which-input' ? typing(code, option) : code.replace(GAP, () => option);
      plan = {
        programs: [answer, ...wrong].map(withOption),
        puzzle: t.kind === 'which-input' ? null : puzzleOf(withOption(answer)),
        build: ([run, ...runs], puzzle) => {
          const out = printed(run);
          const options = wrong.map((w, i) => (gives(runs[i], out) ? null : w));
          return ordered(
            question({ code, output: out }, answer, pick(answer, options)),
            out,
            puzzle,
          );
        },
      };
    }
    if (lang === 'ro' && plan.programs.some((p) => NOT_ASCII.test(p))) {
      throw new Error(`${where}: the Romanian code isn't ASCII`);
    }
    return { id: ids[k], ...plan };
  });
}

// What makes the Romanian templates the English ones' twins, or [] when they are.
export function templatePairProblems(en: QuizTemplate[], ro: QuizTemplate[]): string[] {
  const problems: string[] = [];
  if (en.length !== ro.length) {
    problems.push(`${en.length} templates in English, ${ro.length} in Romanian`);
  }
  en.forEach((t, i) => {
    const r = ro[i];
    if (!r) return;
    if (r.id !== t.id)
      problems.push(`template ${i + 1} is ${t.id} in English, ${r.id} in Romanian`);
    else if (r.kind !== t.kind) problems.push(`${t.id} is another kind in Romanian`);
    else if (r.values.length !== t.values.length) {
      problems.push(
        `${t.id} has ${t.values.length} value sets in English, ${r.values.length} in Romanian`,
      );
    }
  });
  return problems;
}

// Every question a lesson's templates make, in both languages: the Romanian
// ones take the ids of their English twins.
export function planLesson(
  en: QuizTemplate[],
  ro: QuizTemplate[],
): { en: QuestionPlan[]; ro: QuestionPlan[] } {
  const problems = templatePairProblems(en, ro);
  if (problems.length > 0) throw new Error(problems.join('; '));
  const enPlans = en.map((t) => planTemplate(t, 'en'));
  return {
    en: enPlans.flat(),
    ro: ro.flatMap((t, i) =>
      planTemplate(
        t,
        'ro',
        enPlans[i].map((p) => p.id),
      ),
    ),
  };
}

// Questions of a pool that read the same (the same text, code and output), by id.
export function sameQuestions(questions: QuizQuestionSpec[]): string[] {
  const seen = new Map<string, string>();
  const problems: string[] = [];
  for (const q of questions) {
    const key = JSON.stringify([q.text, q.code, q.output]);
    const first = seen.get(key);
    if (first) problems.push(`${q.id} reads the same as ${first}`);
    else seen.set(key, q.id);
  }
  return problems;
}
