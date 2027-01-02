import { describe, it, expect } from 'vitest';
import type { QuizForm } from '@cyberstars/shared/laniakea';
import {
  assignForms,
  claimOf,
  formsOf,
  lineOf,
  closestOrder,
  orderRight,
  puzzleLines,
  puzzleOf,
  showable,
  shownOrder,
  spreadForms,
  typedAnswer,
  typedRight,
} from './laniakea-forms.js';
import type { PoolQuestion } from './laniakea-quiz.js';

function question(over: Partial<PoolQuestion>): PoolQuestion {
  return {
    id: 'q1',
    text: 'What does this print?',
    code: 'print(1)',
    output: null,
    options: ['1', '2', '3', '4'],
    answer: 0,
    template: 'q1',
    kind: 'prints',
    ...over,
  };
}

const BROKEN = 'x = 5\nif x > 3:\n    print("big")\nprint("done")';

describe('typedAnswer', () => {
  it('types what a program prints when it is short', () => {
    expect(typedAnswer(question({ options: ['8\n9\n10', 'a', 'b', 'c'] }))).toBe('output');
    expect(typedAnswer(question({ options: ['1\n2\n3\n4', 'a', 'b', 'c'] }))).toBeNull();
    expect(typedAnswer(question({ options: ['x'.repeat(61), 'a', 'b', 'c'] }))).toBeNull();
  });

  it('types a plain value a variable holds, but not a list or a string with quotes', () => {
    for (const value of ['5', '-2.5', 'True', 'None', "'Tommy'", "''"]) {
      expect(typedAnswer(question({ kind: 'holds', options: [value, 'a', 'b', 'c'] }))).toBe(
        'value',
      );
    }
    for (const value of ["['a', 'b']", '"it\'s"', "{'a': 1}", '(1, 2)']) {
      expect(typedAnswer(question({ kind: 'holds', options: [value, 'a', 'b', 'c'] }))).toBeNull();
    }
  });

  it("types an error's name, and nothing for the other kinds or a hand-written question", () => {
    expect(typedAnswer(question({ kind: 'which-error' }))).toBe('error');
    for (const kind of [null, 'which-program', 'missing-line', 'missing-value', 'which-input']) {
      expect(typedAnswer(question({ kind }))).toBeNull();
    }
  });
});

describe('lineOf', () => {
  it("finds the code's one line that reads so, its indent aside", () => {
    expect(lineOf(BROKEN, 'print("big")')).toBe(2);
    expect(lineOf(BROKEN, 'if x > 3:')).toBe(1);
  });

  it('finds none when no line or two lines read so', () => {
    expect(lineOf(BROKEN, 'print("small")')).toBe(-1);
    expect(lineOf('print(1)\nprint(1)', 'print(1)')).toBe(-1);
  });
});

describe('formsOf', () => {
  it('chooses any question, and types or clicks only where the question allows', () => {
    expect(formsOf(question({ kind: null }))).toEqual(['choose']);
    expect(formsOf(question({}))).toEqual(['choose', 'type', 'true-false']);
    const wrongLine = question({
      kind: 'wrong-line',
      code: BROKEN,
      options: ['if x > 3:', 'a', 'b', 'c'],
    });
    expect(formsOf(wrongLine)).toEqual(['choose', 'click-line']);
    expect(formsOf(question({ kind: 'wrong-line', code: null }))).toEqual(['choose']);
  });

  it('puts in order only a question made with the orders of its lines', () => {
    expect(formsOf(sum())).toEqual(['choose', 'type', 'order', 'true-false']);
    expect(formsOf(sum({ orders: undefined }))).toEqual(['choose', 'type', 'true-false']);
    expect(formsOf(sum(), sum({ orders: undefined }))).toEqual(['choose', 'type', 'true-false']);
  });

  it('asks true or false only about what a program prints', () => {
    const which = question({ kind: 'which-program', code: null, output: '1' });
    expect(formsOf(which)).toEqual(['choose', 'true-false']);
    expect(formsOf(question({ code: null }))).toEqual(['choose', 'type']);
    expect(formsOf(question({ kind: 'which-program', code: null }))).toEqual(['choose']);
    for (const kind of [null, 'missing-line', 'missing-value', 'holds', 'which-input']) {
      expect(formsOf(question({ kind, output: '1' }))).not.toContain('true-false');
    }
  });

  it('needs the way to work in the language shown too', () => {
    const en = question({ options: ['Hi', 'a', 'b', 'c'] });
    const ro = question({ options: ['x'.repeat(70), 'a', 'b', 'c'] });
    expect(formsOf(en, ro)).toEqual(['choose', 'true-false']);
  });
});

// A program whose first two lines can swap, so two orders print the same
const SUM = 'a = 2\nb = 3\n\ntotal = a + b\nprint(total)';
const sum = (over: Partial<PoolQuestion> = {}) =>
  question({ code: SUM, options: ['5', '23', '6', '1'], orders: ['0123', '1023'], ...over });

describe('puzzleOf', () => {
  it("takes a program's lines without the empty ones, each with its indent", () => {
    expect(puzzleLines('x = 1\n\nif x:\n    print(x)\n  \n')).toEqual([
      'x = 1',
      'if x:',
      '    print(x)',
    ]);
  });

  it('puts in order the program a question shows, with what it prints', () => {
    expect(puzzleOf(sum())).toEqual({
      lines: ['a = 2', 'b = 3', 'total = a + b', 'print(total)'],
      output: '5',
      orders: [
        [0, 1, 2, 3],
        [1, 0, 2, 3],
      ],
    });
  });

  it('puts in order the program that is the right option, or the one with its gap filled', () => {
    const which = sum({ kind: 'which-program', code: null, output: '5', options: [SUM, 'a', 'b'] });
    expect(puzzleOf(which)).toMatchObject({ lines: puzzleOf(sum())!.lines, output: '5' });
    const gap = sum({
      kind: 'missing-line',
      code: 'a = 2\nb = 3\ntotal = a + b\n___',
      output: '5',
      options: ['print(a)', 'print(total)', 'x', 'y'],
      answer: 1,
    });
    expect(puzzleOf(gap)).toMatchObject({ lines: puzzleOf(sum())!.lines, output: '5' });
    const value = sum({
      kind: 'missing-value',
      code: 'a = 2\nb = ___\ntotal = a + b\nprint(total)',
      output: '5',
      options: ['3', '2', '1', '0'],
    });
    expect(puzzleOf(value)).toMatchObject({ lines: puzzleOf(sum())!.lines, output: '5' });
  });

  it('is none without the orders, without a whole program, or with orders of other lines', () => {
    expect(puzzleOf(sum({ orders: undefined }))).toBeNull();
    for (const kind of [null, 'wrong-line', 'holds', 'which-input', 'which-error']) {
      expect(puzzleOf(sum({ kind }))).toBeNull();
    }
    expect(puzzleOf(sum({ code: null }))).toBeNull();
    expect(puzzleOf(sum({ kind: 'which-program' }))).toBeNull();
    expect(puzzleOf(sum({ kind: 'missing-line' }))).toBeNull();
    for (const orders of [['012'], ['0124'], ['0113'], ['01x3']]) {
      expect(puzzleOf(sum({ orders }))).toBeNull();
    }
  });
});

describe('orderRight', () => {
  const puzzle = puzzleOf(sum())!;

  it('takes every order that prints the same, and no other', () => {
    expect(orderRight(puzzle, [0, 1, 2, 3])).toBe(true);
    expect(orderRight(puzzle, [1, 0, 2, 3])).toBe(true);
    expect(orderRight(puzzle, [0, 1, 3, 2])).toBe(false);
    expect(orderRight(puzzle, [2, 0, 1, 3])).toBe(false);
  });

  it('counts two equal lines as one', () => {
    const twice = puzzleOf(
      sum({ code: 'print(1)\nprint(1)\nprint(2)\nprint(3)', orders: ['0123'] }),
    )!;
    expect(orderRight(twice, [1, 0, 2, 3])).toBe(true);
    expect(orderRight(twice, [0, 2, 1, 3])).toBe(false);
  });
});

describe('closestOrder', () => {
  const puzzle = puzzleOf(sum())!;

  it('gives the order with the most lines where they were put', () => {
    expect(closestOrder(puzzle, [1, 0, 3, 2])).toEqual([1, 0, 2, 3]);
    expect(closestOrder(puzzle, [0, 1, 3, 2])).toEqual([0, 1, 2, 3]);
  });

  it('gives the program as written when no other has more', () => {
    expect(closestOrder(puzzle, [3, 2, 1, 0])).toEqual([0, 1, 2, 3]);
  });
});

describe('shownOrder', () => {
  it("shuffles the options' places for a question asked with them or by typing", () => {
    for (let seed = 1; seed < 20; seed++) {
      for (const form of ['choose', 'type'] as const) {
        expect([...shownOrder(sum(), form, stream(seed))].sort()).toEqual([0, 1, 2, 3]);
      }
    }
  });

  it('makes a true-or-false question with the right option half the time, else any wrong one', () => {
    const first = new Map<number, number>();
    for (let seed = 1; seed <= 400; seed++) {
      const order = shownOrder(question({ answer: 2 }), 'true-false', stream(seed * 104729));
      expect([...order].sort()).toEqual([0, 1, 2, 3]);
      first.set(order[0], (first.get(order[0]) ?? 0) + 1);
    }
    expect(first.get(2)).toBeGreaterThan(160);
    expect(first.get(2)).toBeLessThan(240);
    for (const wrong of [0, 1, 3]) expect(first.get(wrong)).toBeGreaterThan(30);
  });

  it("shuffles a puzzle's lines into an order that isn't right yet", () => {
    const puzzle = puzzleOf(sum())!;
    const seen = new Set<string>();
    for (let seed = 1; seed < 200; seed++) {
      const order = shownOrder(sum(), 'order', stream(seed * 104729));
      expect([...order].sort()).toEqual([0, 1, 2, 3]);
      expect(orderRight(puzzle, order)).toBe(false);
      seen.add(order.join(''));
    }
    expect(seen.size).toBeGreaterThan(10);
  });
});

describe('claimOf', () => {
  it('shows the program with one of the outputs, or the output with one of the programs', () => {
    expect(claimOf(question({}), 2)).toEqual({ code: 'print(1)', output: '3' });
    const which = question({
      kind: 'which-program',
      code: null,
      output: '1',
      options: ['print(1)', 'print("1 ")', 'print(2)', 'print()'],
    });
    expect(claimOf(which, 0)).toEqual({ code: 'print(1)', output: '1' });
    expect(claimOf(which, 2)).toEqual({ code: 'print(2)', output: '1' });
  });
});

describe('showable', () => {
  it("takes the lines' places for a puzzle and the options' places for the rest", () => {
    const five = sum({ code: `${SUM}\nprint(a)`, orders: ['01234'] });
    expect(showable(five, 'order', [4, 3, 2, 1, 0])).toBe(true);
    expect(showable(five, 'order', [3, 2, 1, 0])).toBe(false);
    expect(showable(five, 'choose', [3, 2, 1, 0])).toBe(true);
    expect(showable(five, 'choose', [4, 3, 2, 1, 0])).toBe(false);
    expect(showable(five, 'choose', [0, 1, 2, 2])).toBe(false);
    expect(showable(five, 'choose', [0, 1, 2, 3.5])).toBe(false);
    expect(showable(five, 'choose', 'x')).toBe(false);
    expect(showable(sum({ orders: undefined }), 'order', [0, 1, 2, 3])).toBe(false);
  });
});

describe('typedRight', () => {
  it('takes printed text whatever the line ends and the empty lines after it', () => {
    expect(typedRight('output', '8\r\n9  \n\n', '8\n9')).toBe(true);
    expect(typedRight('output', ' 8\n9', '8\n9')).toBe(false);
    expect(typedRight('output', 'hello', 'Hello')).toBe(false);
  });

  it('takes a value as Python shows it, a string in either quotes', () => {
    expect(typedRight('value', ' 5 ', '5')).toBe(true);
    expect(typedRight('value', '5.0', '5')).toBe(false);
    expect(typedRight('value', "'Tommy'", "'Tommy'")).toBe(true);
    expect(typedRight('value', '"Tommy"', "'Tommy'")).toBe(true);
    expect(typedRight('value', 'Tommy', "'Tommy'")).toBe(false);
    expect(typedRight('value', "'5'", '5')).toBe(false);
  });

  it("takes an error's name in any case", () => {
    expect(typedRight('error', 'nameerror', 'NameError')).toBe(true);
    expect(typedRight('error', 'TypeError', 'NameError')).toBe(false);
  });
});

// A repeatable stream of numbers in [0, 1)
function stream(seed: number) {
  let a = seed;
  return () => {
    a = (a * 16807) % 2147483647;
    return a / 2147483647;
  };
}

describe('assignForms', () => {
  it('asks a question only in a way it can be asked', () => {
    const ways: QuizForm[][] = [['choose'], ['choose', 'type'], ['choose', 'click-line']];
    for (let seed = 1; seed < 50; seed++) {
      const forms = assignForms(ways, stream(seed));
      forms.forEach((form, i) => expect(ways[i]).toContain(form));
    }
  });

  it('mixes the ways as evenly as the questions allow', () => {
    const all: QuizForm[] = ['choose', 'type', 'click-line'];
    for (let seed = 1; seed < 50; seed++) {
      const forms = assignForms(
        Array.from({ length: 10 }, () => all),
        stream(seed),
      );
      for (const form of all) {
        expect(forms.filter((f) => f === form).length).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it('chooses half of a test whose every question can also be typed', () => {
    for (let seed = 1; seed < 50; seed++) {
      const forms = assignForms(
        Array.from({ length: 10 }, (): QuizForm[] => ['choose', 'type']),
        stream(seed),
      );
      expect(forms.filter((f) => f === 'choose').length).toBe(5);
    }
  });
});

describe('assignForms with true or false', () => {
  const all: QuizForm[] = ['choose', 'true-false'];
  const count = (length: number, seed: number) =>
    assignForms(
      Array.from({ length }, () => all),
      stream(seed),
    ).filter((f) => f === 'true-false').length;

  it('asks it of one question in five at most: 1 of 6, 2 of 10, none of a test under 5', () => {
    for (let seed = 1; seed < 50; seed++) {
      expect(count(6, seed)).toBe(1);
      expect(count(10, seed)).toBe(2);
      expect(count(9, seed)).toBe(1);
      expect(count(4, seed)).toBe(0);
      expect(count(2, seed)).toBe(0);
    }
  });

  it('still mixes the other ways evenly', () => {
    const ways: QuizForm[][] = Array.from({ length: 6 }, () => ['choose', 'type', 'true-false']);
    for (let seed = 1; seed < 50; seed++) {
      const forms = assignForms(ways, stream(seed));
      expect(forms.filter((f) => f === 'true-false')).toHaveLength(1);
      expect(forms.filter((f) => f === 'type').length).toBeGreaterThanOrEqual(2);
      expect(forms.filter((f) => f === 'choose').length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('spreadForms', () => {
  const asked = (forms: QuizForm[]) => spreadForms(forms).map((i) => forms[i]);

  it('never asks two the same way in a row when it can help it', () => {
    const forms: QuizForm[] = ['type', 'type', 'type', 'choose', 'choose', 'click-line'];
    const order = asked(forms);
    expect([...order].sort()).toEqual([...forms].sort());
    order.slice(1).forEach((form, i) => expect(form).not.toBe(order[i]));
  });

  it('keeps every question once, and puts the rest together when it must', () => {
    const forms: QuizForm[] = ['choose', 'choose', 'choose', 'type'];
    expect([...spreadForms(forms)].sort()).toEqual([0, 1, 2, 3]);
    expect(asked(forms)).toEqual(['choose', 'type', 'choose', 'choose']);
  });
});
