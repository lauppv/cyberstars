import type { QuizForm, TypedAnswer } from '@cyberstars/shared/laniakea';
import type { PoolQuestion } from './laniakea-quiz.js';

// The ways a question of a pool can be asked, worked out from what the question
// already holds, so no file has to change for a question to be asked another way.
// Every question can be chosen from its options. Some can also be answered by
// typing the answer, when only one text is right: what a program prints, short
// enough to type, the plain value a variable holds, or the error that stops
// the program. A question about the line that breaks a program can also be
// answered by clicking that line in the code.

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

// The ways the question can be asked, in English and as shown, `choose` first.
export function formsOf(q: PoolQuestion, shown: PoolQuestion = q): QuizForm[] {
  const forms: QuizForm[] = ['choose'];
  if (typedAnswer(q) && typedAnswer(shown)) forms.push('type');
  if (clickable(q) && clickable(shown)) forms.push('click-line');
  return forms;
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

// How each question of a test is asked, from the ways each can be: one at a
// time in a random order, each takes the way the test has used least so far,
// so the test mixes as many as its questions allow.
export function assignForms(ways: QuizForm[][], random = Math.random): QuizForm[] {
  const used = new Map<QuizForm, number>();
  const forms: QuizForm[] = ways.map(() => 'choose');
  const order = ways.map((_, i) => ({ i, key: random() })).sort((a, b) => a.key - b.key);
  for (const { i } of order) {
    const least = Math.min(...ways[i].map((f) => used.get(f) ?? 0));
    const fewest = ways[i].filter((f) => (used.get(f) ?? 0) === least);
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
