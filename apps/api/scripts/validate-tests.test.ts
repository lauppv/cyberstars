import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import type { LessonTestsSpec } from '@cyberstars/shared/tests';
import {
  collectProblems,
  auditSolution,
  auditCases,
  auditKinds,
  auditHarness,
  auditWebSpec,
  auditEmbeddedSpec,
  MAX_CASES,
  MAX_WEB_CASES,
  sameButWords,
  sameEmbeddedChecks,
} from './validate-tests.js';
import type { WebTestsSpec } from '@cyberstars/shared/webTests';
import type { EmbeddedTestsSpec } from '@cyberstars/shared/embeddedTests';

// The corpus regression: if anyone edits a -tests.json / -solution.md so an
// inject key no longer resolves, or drops a RO tests file for an injection
// lesson, this goes red, so anti-hardcoding can't be silently disabled anymore.
describe('validate-tests corpus', () => {
  it('has no unpaired locales or dead inject keys', async () => {
    const problems = await collectProblems();
    expect(problems, JSON.stringify(problems, null, 2)).toEqual([]);
  });
});

// auditSolution is the pure per-lesson check; drive it with synthetic inputs to
// prove the gate actually bites on the drift it exists to catch.
describe('auditSolution', () => {
  it('passes a Python solution whose inject key and required var resolve', async () => {
    const code = 'age = 5\nprint(age)';
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'variable', name: 'age' }] },
      cases: [{ inject: { age: 10 } }],
    };
    expect(await auditSolution('python', code, spec)).toEqual([]);
  });

  it('finds a required call that a Python solution makes only inside an f-string', async () => {
    const code = 'log = ["a"]\nprint(f"{len(log)}")\nn = sorted(log)\nprint(f"{n}")';
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'call', name: 'sorted' }] },
      cases: [],
    };
    expect(await auditSolution('python', code, spec)).toEqual([]);
  });

  it('flags a Python inject key that is a typo (absent from the solution)', async () => {
    const code = 'age = 5\nprint(age)';
    const spec: LessonTestsSpec = { cases: [{ inject: { aeg: 10 } }] };
    const problems = await auditSolution('python', code, spec);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('aeg');
  });

  it('flags a renamed required variable (honest solution would fail structure)', async () => {
    const code = 'age = 5\nprint(age)';
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'variable', name: 'varsta' }] },
      cases: [{ inject: { age: 10 } }],
    };
    const problems = await auditSolution('python', code, spec);
    expect(problems.some((p) => p.includes('varsta'))).toBe(true);
  });

  it('ignores strings/comments so an identifier only in text does not count', async () => {
    const code = '# score is nice\nx = "score"\nprint(x)';
    const spec: LessonTestsSpec = { cases: [{ inject: { score: 3 } }] };
    expect(await auditSolution('python', code, spec)).toHaveLength(1);
  });

  it('flags a Java inject key that does not match the declared local', async () => {
    const code =
      'public class Main { public static void main(String[] a) { int score = 5; System.out.println(score); } }';
    expect(await auditSolution('java', code, { cases: [{ inject: { scor: 3 } }] })).toHaveLength(1);
    expect(await auditSolution('java', code, { cases: [{ inject: { score: 3 } }] })).toEqual([]);
  });

  it('accepts a C inject key that is a real initializer', async () => {
    const code =
      '#include <stdio.h>\nint main(void) { int temperature = 20; printf("%d", temperature); return 0; }';
    const spec: LessonTestsSpec = { cases: [{ inject: { temperature: 5 } }] };
    expect(await auditSolution('c', code, spec)).toEqual([]);
  });

  it('flags a C inject key that has no initializer (scanf var, injection no-ops)', async () => {
    const code =
      '#include <stdio.h>\nint main(void) { int temperature; scanf("%d", &temperature); printf("%d", temperature); return 0; }';
    const spec: LessonTestsSpec = { cases: [{ inject: { temperature: 5 } }] };
    const problems = await auditSolution('c', code, spec);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('temperature');
  });

  it('flags a named method or base class the solution never writes', async () => {
    const code =
      'class Alarma:\n    def sun(self):\n        pass\n\nclass Sirena(Alarma):\n    def sun(self):\n        pass\n';
    const spec: LessonTestsSpec = {
      structure: {
        requires: [
          { kind: 'extends', name: 'Alarma' },
          { kind: 'override', name: 'descrie' },
        ],
      },
      cases: [{}],
    };
    const problems = await auditSolution('python', code, spec);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('descrie');
  });

  it('handles a case with no inject block (structure-only lesson)', async () => {
    const code = 'age = 5\nprint(age)';
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'variable', name: 'age' }] },
      cases: [{}],
    };
    expect(await auditSolution('python', code, spec)).toEqual([]);
  });

  it('flags a C solution missing a required structure name', async () => {
    const code =
      '#include <stdio.h>\nint main(void) { int temperature = 20; printf("%d", temperature); return 0; }';
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'variable', name: 'ghost' }] },
      cases: [{ inject: { temperature: 5 } }],
    };
    const problems = await auditSolution('c', code, spec);
    expect(problems.some((p) => p.includes('ghost'))).toBe(true);
  });
});

describe('auditCases', () => {
  const stdinCase = (extra: object = {}) => ({ stdin: '1\n', ...extra });

  it('accepts a spec within the limit with hidden generated cases', () => {
    const spec: LessonTestsSpec = {
      cases: [stdinCase({ visible: true }), stdinCase({ generated: true })],
    };
    expect(auditCases('python', spec)).toEqual([]);
  });

  it('flags a spec over the language limit', () => {
    const spec: LessonTestsSpec = {
      cases: Array.from({ length: MAX_CASES.java + 1 }, () => stdinCase()),
    };
    expect(auditCases('java', spec)).toEqual([expect.stringMatching(/exceeds the java limit/)]);
    expect(auditCases('python', spec)).toEqual([]);
  });

  it('flags a visible generated case', () => {
    const spec: LessonTestsSpec = { cases: [stdinCase({ visible: true, generated: true })] };
    expect(auditCases('c', spec)).toEqual([expect.stringMatching(/always hidden/)]);
  });

  it('flags generated cases on a nondeterministic comparator', () => {
    const spec: LessonTestsSpec = {
      comparator: 'unordered',
      cases: [stdinCase({ generated: true })],
    };
    expect(auditCases('c', spec)).toEqual([expect.stringMatching(/not deterministic/)]);
  });

  it('accepts one hidden load test at the end', () => {
    const spec: LessonTestsSpec = {
      cases: [stdinCase({ visible: true }), stdinCase({ load: true })],
    };
    expect(auditCases('python', spec)).toEqual([]);
  });

  it('flags a second, misplaced or visible load test', () => {
    expect(
      auditCases('python', { cases: [stdinCase({ load: true }), stdinCase({ load: true })] }),
    ).toEqual([expect.stringMatching(/2 load tests/)]);
    expect(auditCases('python', { cases: [stdinCase({ load: true }), stdinCase()] })).toEqual([
      expect.stringMatching(/not the last case/),
    ]);
    expect(auditCases('python', { cases: [stdinCase({ load: true, visible: true })] })).toEqual([
      expect.stringMatching(/marked visible/),
    ]);
  });
});

describe('auditKinds', () => {
  it('flags a kind the language does not implement, and a loop type it lacks', () => {
    const spec: LessonTestsSpec = {
      structure: {
        requires: [{ kind: 'try' }, { kind: 'loop', type: 'comprehension' }, { kind: 'operator' }],
      },
      cases: [],
    };
    expect(auditKinds('c', spec)).toEqual([
      'structure kind "try" is not implemented for c',
      'loop type "comprehension" does not exist in c',
      'a operator rule needs a name',
    ]);
    expect(auditKinds('python', { ...spec, structure: { requires: [{ kind: 'try' }] } })).toEqual(
      [],
    );
  });

  it('takes a named recursion rule only in c and java, the judges that check the name', () => {
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'recursion', name: 'fib' }] },
      cases: [],
    };
    expect(auditKinds('c', spec)).toEqual([]);
    expect(auditKinds('java', spec)).toEqual([]);
    expect(auditKinds('python', spec)).toEqual([
      'a recursion rule with a name is only for c and java',
    ]);
  });
});

describe('auditHarness', () => {
  const harness = { source: '{{code: solve}}\n\nprint(solve())\n', entry: 'solve', lineOffset: 0 };

  it('passes a stdin lesson whose solution defines the function the hidden part calls', () => {
    const spec: LessonTestsSpec = { cases: [{ stdin: '1\n' }] };
    expect(auditHarness(harness, spec, 'def solve():\n    return 1\n')).toEqual([]);
  });

  it('flags structure rules and injection, which would see the hidden code too', () => {
    const spec: LessonTestsSpec = {
      structure: { requires: [{ kind: 'loop' }] },
      cases: [{ inject: { n: 3 } }],
    };
    expect(auditHarness(harness, spec, 'def solve():\n    return 1\n')).toEqual([
      'structure rules on a lesson with a hidden part would see the hidden code too',
      'injection on a lesson with a hidden part could land in the hidden code',
    ]);
  });

  it("flags a solution that doesn't define the function", () => {
    expect(auditHarness(harness, { cases: [] }, 'def other():\n    return 1\n')).toEqual([
      "the solution doesn't define solve, which the hidden part calls",
    ]);
  });
});

describe('auditWebSpec', () => {
  const site = new Set(['index.html', 'crew.html', 'data/crew.json', 'img/earth-small.jpg']);
  const spec = (cases: unknown[]) => ({ cases }) as WebTestsSpec;
  const one = (steps: unknown[], extra: object = {}) =>
    auditWebSpec(spec([{ name: 'A case', steps, ...extra }]), site);

  it('takes every kind of step with what it needs', () => {
    expect(
      one([
        { exists: 'h1', label: 'a heading' },
        { count: 'li', atLeast: 2, label: 'crew members' },
        { text: 'h1', equals: 'Hi', label: 'the heading' },
        { attr: 'html', name: 'lang', equals: 'en', label: 'the page' },
        { style: 'h1', prop: 'color', equals: 'rgb(0, 0, 0)', label: 'the heading' },
        { style: 'h1', pseudo: '::before', prop: 'content', equals: '"★"', label: 'its mark' },
        { layout: '.card', arrange: 'row', label: 'the cards' },
        { layout: '.card', arrange: 'column', gap: 12, label: 'the cards' },
        { layout: '.card', arrange: 'row', align: 'start', label: 'the cards' },
        { style: '.card', prop: 'border-top-style', not: 'none', label: 'a card' },
        { style: 'body', prop: 'font-family', endsWith: 'sans-serif', label: 'the page' },
        {
          style: '.card',
          prop: 'padding-top',
          atLeast: 8,
          atMost: 40,
          every: true,
          label: 'a card',
        },
        { contrast: 'p', atLeast: 4.5, on: 'dark', every: true, label: 'a paragraph' },
        {
          differs: '.warning',
          from: 'p:not(.warning)',
          props: ['color', 'background-color'],
          fromLabel: 'the other paragraphs',
          label: 'the warnings',
        },
        { centered: 'main', label: 'the column' },
        { fills: 'table', label: 'the table' },
        { outline: true },
        { size: '.card', maxWidth: 300, label: 'a card' },
        { click: 'a', label: 'the link' },
        { hover: 'a', label: 'the link' },
        { fill: 'input', text: 'Ada', label: 'the name box' },
        { press: 'Enter' },
        { submit: 'form', label: 'the form' },
        { wait: 500 },
        { open: 'crew.html' },
        { at: 'crew.html' },
        { fits: true },
        { logged: 'ready' },
        { noErrors: true },
      ]),
    ).toEqual([]);
  });

  it('refuses a step the judge does not know, or without what it needs', () => {
    expect(one([{ focus: 'a' }])).toEqual([expect.stringMatching(/none of the known keys/)]);
    expect(one([{ hover: 'a' }])).toEqual([expect.stringMatching(/without a label/)]);
    expect(
      one([{ style: 'h1', pseudo: '::selection', prop: 'color', equals: 'red', label: 'x' }]),
    ).toEqual([expect.stringMatching(/pseudo is one of ::before, ::after/)]);
    expect(one([{ exists: 'h1' }])).toEqual([expect.stringMatching(/without a label/)]);
    expect(one([{ logged: 'ready', none: 'false' }])).toEqual([
      expect.stringMatching(/none is true or left out/),
    ]);
    expect(one([{ text: 'h1', label: 'x' }])).toEqual([expect.stringMatching(/exactly one of/)]);
    expect(one([{ text: 'h1', equals: 'a', contains: 'a', label: 'x' }])).toEqual([
      expect.stringMatching(/exactly one of/),
    ]);
    expect(one([{ count: 'li', label: 'x' }])).toEqual([
      expect.stringMatching(/equals or atLeast/),
    ]);
    expect(one([{ layout: '.c', arrange: 'grid', label: 'x' }])).toEqual([
      expect.stringMatching(/row or a column/),
    ]);
    expect(one([{ size: '.c', label: 'x' }])).toEqual([expect.stringMatching(/needs a bound/)]);
    expect(one([{ style: 'h1', prop: 'color', label: 'x' }])).toEqual([
      expect.stringMatching(/exactly one of equals, not, endsWith, or atLeast/),
    ]);
    expect(one([{ style: 'h1', prop: 'margin', equals: '0px', atLeast: 2, label: 'x' }])).toEqual([
      expect.stringMatching(/exactly one of equals, not, endsWith, or atLeast/),
    ]);
    expect(one([{ style: 'h1', prop: 'margin', atLeast: '8px', label: 'x' }])).toEqual([
      expect.stringMatching(/bounds are px numbers/),
    ]);
    expect(one([{ contrast: 'p', atLeast: 30, label: 'x' }])).toEqual([
      expect.stringMatching(/ratio from 1 to 21/),
    ]);
    expect(one([{ differs: 'p', from: 'h1', props: [], fromLabel: 'y', label: 'x' }])).toEqual([
      expect.stringMatching(/needs props/),
    ]);
    expect(one([{ differs: 'p', props: ['color'], fromLabel: 'y', label: 'x' }])).toEqual([
      expect.stringMatching(/needs from/),
    ]);
    expect(one([{ layout: '.c', arrange: 'row', gap: 0, label: 'x' }])).toEqual([
      expect.stringMatching(/gap is a number of px above 0/),
    ]);
    expect(one([{ outline: 'yes' }])).toEqual([expect.stringMatching(/outline must be true/)]);
    expect(one([{ wait: 10_000 }])).toEqual([expect.stringMatching(/wait must be/)]);
    expect(one([{ exists: 'h1', label: 'x', equal: 'typo' }])).toEqual([
      expect.stringMatching(/keys it doesn't take: equal/),
    ]);
  });

  it('takes the form, scroll and layout steps with what they need', () => {
    expect(
      one([
        { select: '#seat', option: 'window', label: 'the seat list' },
        { write: '.card h3', text: 'A long name', label: 'a name' },
        { copy: '.card', label: 'a card' },
        { copy: '.card', after: '#cards', label: 'a card' },
        { remove: '.card:nth-child(n + 3)' },
        { set: 'html', name: 'class', to: 'light', label: 'the page' },
        { scroll: 600 },
        { scroll: 'end' },
        { value: '#name', equals: 'Ida', label: 'the name field' },
        { value: '#name', empty: true, label: 'the name field' },
        { checked: '#meal', off: true, label: 'the meal box' },
        { sent: { name: 'Ida' } },
        { sent: {} },
        { notSent: true },
        { inView: 'header', out: true, label: 'the header' },
        { onTop: '.badge', label: 'the badge' },
        {
          against: '.badge',
          in: '.card',
          side: 'top right',
          within: 16,
          inLabel: 'its card',
          label: 'the badge',
        },
        { order: ['#a', '#b'], label: 'the links' },
        { wraps: '.tag', label: 'the tags' },
        { visible: '#menu', label: 'the menu' },
        { hidden: '#menu', label: 'the menu' },
      ]),
    ).toEqual([]);
    expect(one([{ select: '#seat', label: 'x' }])).toEqual([
      expect.stringMatching(/without its option/),
    ]);
    expect(one([{ write: '.card h3', label: 'x' }])).toEqual([
      expect.stringMatching(/write step without its text/),
    ]);
    expect(one([{ copy: '.card', after: '', label: 'x' }])).toEqual([
      expect.stringMatching(/copy step's after/),
    ]);
    expect(one([{ set: 'html', name: 'class', label: 'x' }])).toEqual([
      expect.stringMatching(/set step needs name/),
    ]);
    expect(one([{ scroll: 0 }])).toEqual([expect.stringMatching(/scroll is a number/)]);
    expect(one([{ value: '#n', label: 'x' }])).toEqual([
      expect.stringMatching(/exactly one of equals/),
    ]);
    expect(one([{ sent: { name: 3 } }])).toEqual([expect.stringMatching(/text values/)]);
    expect(one([{ sent: 'name=Ida' }])).toEqual([expect.stringMatching(/sent names the fields/)]);
    expect(one([{ order: ['#a'], label: 'x' }])).toEqual([expect.stringMatching(/two or more/)]);
    expect(one([{ against: '.b', in: '.c', side: 'middle', inLabel: 'y', label: 'x' }])).toEqual([
      expect.stringMatching(/side is one of/),
    ]);
    expect(one([{ against: '.b', side: 'top', inLabel: 'y', label: 'x' }])).toEqual([
      expect.stringMatching(/needs in/),
    ]);
    expect(one([{ onTop: '.b' }])).toEqual([expect.stringMatching(/without a label/)]);
  });

  it('wants every page a case opens in the site', () => {
    expect(one([{ open: 'wiki.html' }])).toEqual([expect.stringMatching(/doesn't have/)]);
    expect(one([{ exists: 'h1', label: 'x' }], { page: 'wiki.html' })).toEqual([
      expect.stringMatching(/opens wiki.html/),
    ]);
    // A case may bring the page itself
    expect(
      one([{ exists: 'h1', label: 'x' }], { page: 'wiki.html', files: { 'wiki.html': '<h1>' } }),
    ).toEqual([]);
  });

  it('checks the case itself: a name, a width a window has, whole fetch addresses', () => {
    expect(auditWebSpec(spec([{ steps: [{ fits: true }] }]), site)).toEqual([
      expect.stringMatching(/no name/),
    ]);
    expect(one([{ fits: true }], { width: 100 })).toEqual([expect.stringMatching(/width 100/)]);
    expect(one([{ fits: true }], { fetch: { '/api/crew': { body: '[]' } } })).toEqual([
      expect.stringMatching(/whole http/),
    ]);
    expect(one([], {})).toEqual([expect.stringMatching(/no steps/)]);
    expect(auditWebSpec(spec([]), site)).toEqual(['no cases']);
    const many = Array.from({ length: MAX_WEB_CASES + 1 }, () => ({
      name: 'x',
      steps: [{ fits: true }],
    }));
    expect(auditWebSpec(spec(many), site)).toEqual([expect.stringMatching(/web limit/)]);
  });

  it('takes fetch answers by address or by method, held a while, and requested checks', () => {
    const API = 'https://cyberstars.app/api/practice/starships';
    expect(
      one(
        [
          { requested: API },
          { requested: API, method: 'POST', json: { name: 'Comet' } },
          { requested: `${API}/9`, none: true },
        ],
        {
          fetch: {
            [API]: { body: '[]', delay: 1500 },
            [`POST ${API}`]: { status: 201, body: '{"id":6}', type: 'application/json' },
          },
        },
      ),
    ).toEqual([]);
    expect(one([{ fits: true }], { fetch: { [`FETCH ${API}`]: { body: '' } } })).toEqual([
      expect.stringMatching(/a method and one/),
    ]);
    expect(one([{ fits: true }], { fetch: { [API]: { body: '', wait: 2 } } })).toEqual([
      expect.stringMatching(/keys it doesn't take: wait/),
    ]);
    expect(one([{ fits: true }], { fetch: { [API]: { body: '', status: 1000 } } })).toEqual([
      expect.stringMatching(/status/),
    ]);
    expect(one([{ fits: true }], { fetch: { [API]: { body: '', delay: 5000 } } })).toEqual([
      expect.stringMatching(/delay/),
    ]);
    expect(
      one([{ fits: true }], {
        clock: '2031-05-14T09:30:00',
        fetch: { [API]: { body: '', delay: 500 } },
      }),
    ).toEqual([expect.stringMatching(/clock/)]);
    expect(one([{ requested: '/api/practice' }])).toEqual([expect.stringMatching(/whole http/)]);
    expect(one([{ requested: API, method: 'FETCH' }])).toEqual([expect.stringMatching(/method/)]);
    expect(one([{ requested: API, json: ['name'] }])).toEqual([expect.stringMatching(/json/)]);
    expect(one([{ requested: API, none: true, json: {} }])).toEqual([
      expect.stringMatching(/none/),
    ]);
    expect(one([{ requested: API, label: 'x' }])).toEqual([
      expect.stringMatching(/keys it doesn't take: label/),
    ]);
  });

  it('takes a clock, a color scheme, less movement and what localStorage holds', () => {
    const page = {
      clock: '2031-05-14T09:30:00',
      colorScheme: 'dark',
      reducedMotion: true,
      storage: { theme: 'dark' },
    };
    expect(
      one(
        [
          { focused: '#name', label: 'the name field' },
          { animated: '.live', label: 'the live label' },
          { animated: '.live', off: true, label: 'the live label' },
          { shows: 'img', file: 'img/earth-small.jpg', label: 'the picture' },
        ],
        page,
      ),
    ).toEqual([]);
    expect(one([{ fits: true }], { clock: '2031-05-14 09:30' })).toEqual([
      expect.stringMatching(/clock/),
    ]);
    expect(one([{ fits: true }], { clock: '2031-13-40T09:30:00' })).toEqual([
      expect.stringMatching(/clock/),
    ]);
    // Days and hours that don't exist, which Date.parse rolls on
    for (const clock of ['2031-02-30T09:30:00', '2031-04-31T09:30:00', '2031-05-14T24:00:00']) {
      expect(one([{ fits: true }], { clock })).toEqual([expect.stringMatching(/clock/)]);
    }
    expect(one([{ fits: true }], { clock: '2032-02-29T23:59:59' })).toEqual([]);
    expect(one([{ fits: true }], { colorScheme: 'blue' })).toEqual([
      expect.stringMatching(/colorScheme/),
    ]);
    expect(one([{ fits: true }], { reducedMotion: false })).toEqual([
      expect.stringMatching(/reducedMotion/),
    ]);
    expect(one([{ fits: true }], { storage: { theme: 1 } })).toEqual([
      expect.stringMatching(/storage/),
    ]);
    expect(one([{ shows: 'img', label: 'the picture' }])).toEqual([
      expect.stringMatching(/shows step names the file/),
    ]);
    expect(one([{ shows: 'img', file: 'img/earth-smal.jpg', label: 'the picture' }])).toEqual([
      "case 0, step 0: shows names img/earth-smal.jpg, which the site doesn't have",
    ]);
    expect(one([{ focused: '#name' }])).toEqual([expect.stringMatching(/without a label/)]);
    expect(one([{ animated: '.live', off: false, label: 'it' }])).toEqual([
      expect.stringMatching(/off is true or left out/),
    ]);
  });
});

// A RO web spec graded on the English site may change only its words
describe('sameButWords', () => {
  const english = {
    cases: [
      {
        name: 'The tab has a name',
        steps: [{ text: 'title', nonEmpty: true, label: 'a <title>' }],
      },
    ],
  };
  const write = (spec: unknown, en: unknown = english) => {
    const base = fs.mkdtempSync(path.join(os.tmpdir(), 'web-ro-'));
    fs.mkdirSync(path.join(base, 'ro'));
    fs.writeFileSync(path.join(base, 'page-tests.json'), JSON.stringify(en));
    fs.writeFileSync(path.join(base, 'ro', 'page-tests.json'), JSON.stringify(spec));
    return base;
  };

  it('passes a spec with only its names and labels in Romanian', () => {
    const base = write({
      cases: [
        {
          name: 'Tab-ul are un nume',
          steps: [{ text: 'title', nonEmpty: true, label: 'un <title>' }],
        },
      ],
    });
    expect(sameButWords(base, path.join(base, 'ro'), 'page')).toBeNull();
  });

  it('passes a spec whose differs and against checks name the others in Romanian', () => {
    const steps = (from: string, inside: string, label: string) => [
      { differs: 'p.note', from: 'p', props: ['color'], fromLabel: from, label },
      { against: '.badge', in: 'h2', side: 'top', inLabel: inside, label },
    ];
    const base = write(
      {
        cases: [
          {
            name: 'Nota iese în evidență',
            steps: steps('celelalte paragrafe', 'titlul ei', 'nota'),
          },
        ],
      },
      {
        cases: [
          {
            name: 'The note stands out',
            steps: steps('the other paragraphs', 'its heading', 'the note'),
          },
        ],
      },
    );
    expect(sameButWords(base, path.join(base, 'ro'), 'page')).toBeNull();
  });

  it('refuses a spec that checks something else', () => {
    const base = write({
      cases: [
        {
          name: 'Tab-ul are un nume',
          steps: [{ text: 'title', equals: 'Statia', label: 'un <title>' }],
        },
      ],
    });
    expect(sameButWords(base, path.join(base, 'ro'), 'page')).toMatch(/more than names and labels/);
  });

  it('refuses a spec with no English one to match', () => {
    const base = write(english);
    fs.rmSync(path.join(base, 'page-tests.json'));
    expect(sameButWords(base, path.join(base, 'ro'), 'page')).toMatch(/no English tests file/);
  });
});

// A RO sketch of its own may print Romanian words, so its spec may expect them
describe('sameEmbeddedChecks', () => {
  const spec = (name: string, label: string, output: string, seconds = 5) =>
    ({
      cases: [
        {
          name,
          visible: true,
          scenario: { seconds, devices: ['motors'] },
          checks: [{ kind: 'serial', output, label }],
        },
      ],
    }) as unknown as EmbeddedTestsSpec;
  const english = spec('The report', 'One report', 'Battery: 87%\nDone');

  it('passes a spec with its names, labels and printed words in Romanian', () => {
    const romanian = spec('Raportul', 'Un singur raport', 'Baterie: 87%\nGata');
    expect(sameEmbeddedChecks(english, romanian)).toBeNull();
  });

  it('refuses another number, a missing line or another run', () => {
    for (const romanian of [
      spec('Raportul', 'Un singur raport', 'Baterie: 78%\nGata'),
      spec('Raportul', 'Un singur raport', 'Baterie: 87%'),
      spec('Raportul', 'Un singur raport', 'Baterie: 87%\nGata', 6),
    ]) {
      expect(sameEmbeddedChecks(english, romanian)).toMatch(/more than names, labels/);
    }
  });
});

describe('auditEmbeddedSpec', () => {
  const blink = { kind: 'blink', pin: 13, period: 1, label: 'The LED blinks' };
  const audit = (cases: object[]) => auditEmbeddedSpec({ cases } as unknown as EmbeddedTestsSpec);
  const one = (check: object, scenario: object = { seconds: 5, devices: ['motors', 'led'] }) =>
    audit([{ name: 'A case', visible: true, scenario, checks: [check] }]);

  it('marks a "fix it" lesson with fix, true or false, and knows no other top-level key', () => {
    const cases = [{ name: 'Blinks', visible: true, scenario: { seconds: 3 }, checks: [blink] }];
    const spec = (extra: object) => ({ ...extra, cases }) as unknown as EmbeddedTestsSpec;
    expect(auditEmbeddedSpec(spec({ fix: true }))).toEqual([]);
    expect(auditEmbeddedSpec(spec({ fix: false }))).toEqual([]);
    expect(auditEmbeddedSpec(spec({ fix: 'yes' }))).toEqual(['fix must be true or false']);
    expect(auditEmbeddedSpec(spec({ fixed: true }))).toEqual(['unknown key "fixed"']);
  });

  it('passes a spec the judge reads', () => {
    expect(
      audit([
        { name: 'Blinks', visible: true, scenario: { seconds: 3 }, checks: [blink] },
        {
          name: 'Drives',
          scenario: { seconds: 10, devices: ['motors'], randomRocks: { count: 5, within: 10 } },
          checks: [
            { kind: 'noCrash', label: 'No crash' },
            { kind: 'distance', min: 2, label: 'Two metres' },
            { kind: 'neverHigh', pin: 5, while: { pin: 8, level: 1 }, label: 'Stops' },
            { kind: 'serial', output: 'GO', comparator: 'exact', label: 'Says GO' },
            { kind: 'number', perMetre: 100, within: 5, label: 'Counts centimetres' },
            { kind: 'number', value: 614, within: 3, label: 'Reads the light' },
          ],
        },
      ]),
    ).toEqual([]);
  });

  it('refuses an unknown check, a key a check does not take and a check with no label', () => {
    expect(one({ kind: 'glows', pin: 13, label: 'x' })).toEqual(['case 0: unknown check "glows"']);
    expect(one({ ...blink, colour: 'red' })).toEqual(['case 0: blink: unknown key "colour"']);
    expect(one({ ...blink, label: ' ' })).toEqual(['case 0: blink: no label']);
  });

  it('refuses a pin the board does not have', () => {
    expect(one({ ...blink, pin: 20 })).toEqual([
      'case 0: blink: pin 20 is not a pin of the board (0-19)',
    ]);
    expect(one({ kind: 'neverHigh', pin: 5, while: { pin: -1, level: 1 }, label: 'x' })).toEqual([
      'case 0: neverHigh: while.pin -1 is not a pin of the board (0-19)',
    ]);
  });

  it('refuses a moment outside the run and checks that miss what they need', () => {
    expect(one({ kind: 'level', pin: 13, at: 6, level: 1, label: 'x' })).toEqual([
      'case 0: level: at must be a moment of the run (0 to 5 s)',
    ]);
    expect(one({ ...blink, from: 3, to: 2 })).toEqual(['case 0: blink: from must come before to']);
    expect(one({ ...blink, high: 2 })).toEqual([
      'case 0: blink: high must be shorter than the period',
    ]);
    expect(one({ kind: 'distance', label: 'x' })).toEqual([
      'case 0: distance: needs a min, a max or both',
    ]);
    expect(one({ kind: 'noCrash', label: 'x' }, { seconds: 5 })).toEqual([
      "case 0: noCrash: the rover's checks need the scenario's motors",
    ]);
    expect(one({ kind: 'number', within: 1, label: 'x' })).toEqual([
      'case 0: number: needs a value or a perMetre, one of them',
    ]);
    expect(one({ kind: 'number', value: 3, perMetre: 100, within: 1, label: 'x' })).toEqual([
      'case 0: number: needs a value or a perMetre, one of them',
    ]);
    expect(one({ kind: 'number', value: 3, within: 0, label: 'x' })).toEqual([
      'case 0: number: within must be a number above 0',
    ]);
    expect(one({ kind: 'number', perMetre: 100, within: 1, label: 'x' }, { seconds: 5 })).toEqual([
      "case 0: number: perMetre needs the scenario's motors",
    ]);
  });

  it('holds the line, battery and held heading checks to what they need', () => {
    const line = {
      seconds: 5,
      devices: ['motors', 'lineSensor'],
      line: { parts: [{ straight: 2 }] },
    };
    expect(one({ kind: 'line', within: 0.1, label: 'x' }, line)).toEqual([]);
    expect(one({ kind: 'line', label: 'x' })).toEqual([
      "case 0: line: needs the scenario's lineSensor",
    ]);
    expect(one({ kind: 'line', within: 0, label: 'x' }, line)).toEqual([
      'case 0: line: within must be a number above 0',
    ]);
    expect(one({ kind: 'line', within: 1, label: 'x' }, line)).toEqual([
      'case 0: line: within must be below 1 m, the furthest a run tells apart',
    ]);
    const power = { seconds: 5, power: { capacity: 0.04 } };
    expect(one({ kind: 'battery', min: 0.5, label: 'x' }, power)).toEqual([]);
    expect(one({ kind: 'battery', label: 'x' })).toEqual([
      "case 0: battery: needs the scenario's power, a battery that runs down",
    ]);
    expect(one({ kind: 'battery', min: 2, label: 'x' }, power)).toEqual([
      'case 0: battery: min must be a share above 0, up to 1',
    ]);
    expect(one({ kind: 'heading', degrees: 0, within: 3, from: 1, to: 4, label: 'x' })).toEqual([]);
    expect(one({ kind: 'heading', degrees: 0, within: 3, from: 4, to: 1, label: 'x' })).toEqual([
      'case 0: heading: from must come before to',
    ]);
  });

  it('refuses a scenario that does not read, two cases of one name and no checks', () => {
    expect(
      audit([
        { name: 'A', scenario: { seconds: 5, devices: ['laser'] }, checks: [blink] },
        { name: 'A', scenario: { seconds: 5 }, checks: [] },
      ]),
    ).toEqual([
      'case 0: devices[0] must be one of motors, led, button, bumper, distanceSensor, lightSensor, temperatureSensor, battery, wheelCounters, gyro, lineSensor',
      'case 1: another case is named "A"',
      'case 1: no checks',
    ]);
    expect(audit([])).toEqual(['no cases']);
  });

  it('refuses a case or a lesson over its time', () => {
    expect(one(blink, { seconds: 21 })).toEqual(["case 0: 21 s is past a case's 20 s"]);
    const long = { name: 'x', scenario: { seconds: 15 }, checks: [blink] };
    expect(audit([long, { ...long, name: 'y' }, { ...long, name: 'z' }])).toEqual([
      "the cases run 45 s together, past a lesson's 30 s",
    ]);
  });
});
