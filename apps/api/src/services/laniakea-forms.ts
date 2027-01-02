import type { QuizForm, TypedAnswer } from '@cyberstars/shared/laniakea';
import type { PoolQuestion } from './laniakea-quiz.js';

// The ways a question of a pool can be asked, worked out from what the question
// already holds, so no file has to change for a question to be asked another way.
// Every question can be chosen from its options. Some can also be answered by
// typing the answer, when only one text is right: what a program prints, short
// enough to type, the plain value a variable holds, or the error that stops
// the program. A question about the line that breaks a program can also be
// answered by clicking that line in the code. A question about a short whole
// program and what it prints can be answered by putting the program's lines in
// order, when the question was made with the orders that print the same. And
// one about what a program prints can be turned into true or false: the
// program with one of the question's outputs, or the output with one of its
// programs, true when that option is the right one.

// A printed answer typed by hand: at most this many lines and characters.
const TYPED_LINES = 3;
const TYPED_LENGTH = 60;
// A value Python shows that has one way to type it, give or take its quotes: a
// number, True, False, None, or a string with no quote or backslash in it.
const PLAIN_VALUE = /^(-?\d+(\.\d+)?|True|False|None|'[^'"\\]*')$/;

// The gap of a question that asks for a missing line or value.
export const GAP = '___';
// A program put in order by hand has at most this many lines: the orders are
// all run when the question is made, 720 for six.
export const ORDER_LINES = 6;

const rightOf = (q: PoolQuestion) => q.options[q.answer];

// The lines of a program that are put in order: all but the empty ones, each
// with its indentation.
export function puzzleLines(program: string): string[] {
  return program.split('\n').filter((line) => line.trim() !== '');
}

// What a typed answer to the question would be, or null when it can't be typed.
export function typedAnswer(q: PoolQuestion): TypedAnswer | null {
  const right = rightOf(q);
  if (q.kind === 'prints') {
    const lines = right.split('\n');
    return lines.length <= TYPED_LINES && right.length <= TYPED_LENGTH ? 'output' : null;
  }
  if (q.kind === 'holds') return PLAIN_VALUE.test(right) ? 'value' : null;
  if (q.kind === 'which-error') return 'error';
  return null;
}

// The place of the code's one line that reads `line`, or -1 when no line or
// more than one does.
export function lineOf(code: string, line: string): number {
  const lines = code.split('\n').map((l) => l.trim());
  const at = lines.indexOf(line);
  return at >= 0 && lines.lastIndexOf(line) === at ? at : -1;
}

function clickable(q: PoolQuestion): boolean {
  return q.kind === 'wrong-line' && q.code !== null && lineOf(q.code, rightOf(q)) >= 0;
}

// The whole program a question is about and what it prints, for the kinds
// that hold both: the program it shows, the one that is its right option, or
// the one with its gap filled.
function programOf(q: PoolQuestion): { program: string; output: string } | null {
  const right = rightOf(q);
  if (q.kind === 'prints') return q.code !== null ? { program: q.code, output: right } : null;
  if (q.kind === 'which-program') {
    return q.output !== null ? { program: right, output: q.output } : null;
  }
  if (q.kind !== 'missing-line' && q.kind !== 'missing-value') return null;
  if (q.code === null || q.output === null) return null;
  return { program: q.code.replace(GAP, () => right), output: q.output };
}

// `order` holds each of the places 0 to n - 1 once.
function isOrder(order: unknown, n: number): order is number[] {
  return (
    Array.isArray(order) &&
    order.length === n &&
    new Set(order).size === n &&
    order.every((k) => Number.isInteger(k) && k >= 0 && k < n)
  );
}

// A question asked by putting a program's lines in order: the lines as the
// program has them, what they must print, and every order that prints it, each
// the lines' places.
export interface Puzzle {
  lines: string[];
  output: string;
  orders: number[][];
}

// The question as a puzzle, or null when it can't be asked so: it has no whole
// program, or wasn't made with the orders of its lines that print the same.
export function puzzleOf(q: PoolQuestion): Puzzle | null {
  const whole = programOf(q);
  if (!whole || !q.orders) return null;
  const lines = puzzleLines(whole.program);
  const orders = q.orders.map((order) => [...order].map(Number));
  if (!orders.every((order) => isOrder(order, lines.length))) return null;
  return { lines, output: whole.output, orders };
}

// The program's lines put in the order `placed`, each a line's place in the
// program, print what the program prints. Two equal lines count as one, so
// swapping them changes nothing.
export function orderRight(puzzle: Puzzle, placed: number[]): boolean {
  const read = (order: number[]) => order.map((i) => puzzle.lines[i]).join('\n');
  const given = read(placed);
  return puzzle.orders.some((order) => read(order) === given);
}

// The right order to show under the wrong order `placed`: of those that print
// the same, the one with the most lines where `placed` has them, so a line that
// stands well isn't marked as misplaced. The program as written when no other
// has more.
export function closestOrder(puzzle: Puzzle, placed: number[]): number[] {
  const { lines, orders } = puzzle;
  const inPlace = (order: number[]) =>
    order.filter((line, at) => lines[line] === lines[placed[at]]).length;
  const written = lines.map((_, line) => line);
  return orders.reduce((best, o) => (inPlace(o) > inPlace(best) ? o : best), written);
}

// A question that can be turned into true or false: it is about what a program
// prints, so each of its options makes a program with an output.
function claimable(q: PoolQuestion): boolean {
  return (
    (q.kind === 'prints' && q.code !== null) || (q.kind === 'which-program' && q.output !== null)
  );
}

// The program and the output a true-or-false question shows when it is made
// with the question's option at `option`: the program prints exactly that only
// when the option is the right one.
export function claimOf(q: PoolQuestion, option: number): { code: string; output: string } {
  return q.kind === 'prints'
    ? { code: q.code!, output: q.options[option] }
    : { code: q.options[option], output: q.output! };
}

// The ways the question can be asked, in English and as shown, `choose` first.
export function formsOf(q: PoolQuestion, shown: PoolQuestion = q): QuizForm[] {
  const forms: QuizForm[] = ['choose'];
  if (typedAnswer(q) && typedAnswer(shown)) forms.push('type');
  if (clickable(q) && clickable(shown)) forms.push('click-line');
  if (puzzleOf(q) && puzzleOf(shown)) forms.push('order');
  if (claimable(q) && claimable(shown)) forms.push('true-false');
  return forms;
}

export function shuffle<T>(items: T[], random = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// A shuffle of the lines is drawn again while it is an order that is already
// right, this many times at most: at most one order in four is.
const ORDER_DRAWS = 50;

// What a question of a new test shows, `q` as the student reads it, in the
// order the test keeps for it: the places of its options, shuffled. A question
// asked by putting its lines in order keeps the places of its lines instead,
// shuffled into an order that isn't right yet. One asked as true or false is
// made with its first option, which is the right one half the time.
export function shownOrder(q: PoolQuestion, form: QuizForm, random = Math.random): number[] {
  if (form === 'order') {
    const puzzle = puzzleOf(q)!;
    let order = puzzle.lines.map((_, i) => i);
    for (let draw = 0; draw < ORDER_DRAWS && orderRight(puzzle, order); draw++) {
      order = shuffle(order, random);
    }
    return order;
  }
  const options = shuffle(
    q.options.map((_, k) => k),
    random,
  );
  if (form !== 'true-false') return options;
  const first = random() < 0.5 ? q.answer : options.find((k) => k !== q.answer)!;
  return [first, ...options.filter((k) => k !== first)];
}

// `order`, as a test kept it, is one the question asked as `form` can show:
// the places of its lines for a question put in order, of its options for any
// other.
export function showable(q: PoolQuestion, form: QuizForm, order: unknown): order is number[] {
  return isOrder(order, form === 'order' ? (puzzleOf(q)?.lines.length ?? -1) : q.options.length);
}

// A printed text as it shows: the ends of its lines and the empty lines at its
// end don't count, nor how the lines are broken.
function printed(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .join('\n')
    .replace(/\n+$/, '');
}

// The typed text is the question's right answer.
export function typedRight(as: TypedAnswer, typed: string, right: string): boolean {
  if (as === 'output') return printed(typed) === printed(right);
  const text = typed.trim();
  if (as === 'error') return text.toLowerCase() === right.toLowerCase();
  // a string's value may be typed in double quotes too
  return text === right || (/^"[^'"\\]*"$/.test(text) && `'${text.slice(1, -1)}'` === right);
}

// A guess at true or false is right half the time, so a test asks at most one
// of every TRUE_FALSE_IN of its questions that way: 1 of 6, 2 of 10.
const TRUE_FALSE_IN = 5;

// How each question of a test is asked, from the ways each can be: one at a
// time in a random order, each takes the way the test has used least so far,
// so the test mixes as many as its questions allow. True or false stops
// counting as a way once the test has its share of it.
export function assignForms(ways: QuizForm[][], random = Math.random): QuizForm[] {
  const used = new Map<QuizForm, number>();
  const forms: QuizForm[] = ways.map(() => 'choose');
  const order = ways.map((_, i) => ({ i, key: random() })).sort((a, b) => a.key - b.key);
  const trueFalse = Math.floor(ways.length / TRUE_FALSE_IN);
  for (const { i } of order) {
    const open = ways[i].filter((f) => f !== 'true-false' || (used.get(f) ?? 0) < trueFalse);
    const least = Math.min(...open.map((f) => used.get(f) ?? 0));
    const fewest = open.filter((f) => (used.get(f) ?? 0) === least);
    forms[i] = fewest[Math.floor(random() * fewest.length)];
    used.set(forms[i], least + 1);
  }
  return forms;
}

// The places of a test's questions in an order that, as far as it can, never
// asks two the same way one after the other: each next one is of the way with
// the most questions left, other than the one just asked, the first of it.
export function spreadForms(forms: QuizForm[]): number[] {
  const left = forms.map((form, i) => ({ form, i }));
  const order: number[] = [];
  let last: QuizForm | null = null;
  while (left.length) {
    const counts = new Map<QuizForm, number>();
    for (const { form } of left) counts.set(form, (counts.get(form) ?? 0) + 1);
    const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const pick = ranked.find(([form]) => form !== last)?.[0] ?? ranked[0][0];
    const at = left.findIndex(({ form }) => form === pick);
    order.push(left[at].i);
    last = pick;
    left.splice(at, 1);
  }
  return order;
}
