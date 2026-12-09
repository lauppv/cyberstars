import { describe, it, expect } from 'vitest';
import type { QuizForm } from '@cyberstars/shared/laniakea';
import {
  assignForms,
  formsOf,
  lineOf,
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
    expect(formsOf(question({}))).toEqual(['choose', 'type']);
    const wrongLine = question({
      kind: 'wrong-line',
      code: BROKEN,
      options: ['if x > 3:', 'a', 'b', 'c'],
    });
    expect(formsOf(wrongLine)).toEqual(['choose', 'click-line']);
    expect(formsOf(question({ kind: 'wrong-line', code: null }))).toEqual(['choose']);
  });

  it('needs the way to work in the language shown too', () => {
    const en = question({ options: ['Hi', 'a', 'b', 'c'] });
    const ro = question({ options: ['x'.repeat(70), 'a', 'b', 'c'] });
    expect(formsOf(en, ro)).toEqual(['choose']);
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
