import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ResultPanel } from './ResultPanel';
import type { RunTestsResponse } from '@cyberstars/shared/tests';

const base: RunTestsResponse = {
  status: 'failed',
  comparator: 'trimmed',
  structureFailures: [],
  cases: [],
  total: 5,
  passedCount: 0,
};

// The output box under a field's label, and the runs marked in it.
function field(label: string): HTMLElement {
  return screen.getByText(label).nextElementSibling as HTMLElement;
}
function marks(label: string): string[] {
  return [...field(label).querySelectorAll('mark')].map((m) => m.textContent ?? '');
}

describe('ResultPanel', () => {
  it('heads an accepted run with the full count', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          status: 'passed',
          passedCount: 5,
          cases: [
            { index: 0, visible: true, passed: true },
            { index: 1, visible: false, passed: true },
          ],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Accepted' })).toBeInTheDocument();
    expect(screen.getByText('5 / 5')).toBeInTheDocument();
    expect(screen.getByText('tests passed')).toBeInTheDocument();
    expect(screen.queryByText(/Stopped at/)).not.toBeInTheDocument();
  });

  it('shows the visible test it stopped on, with expected and actual output', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          passedCount: 2,
          cases: [
            { index: 0, visible: true, passed: true },
            { index: 1, visible: true, passed: true },
            { index: 2, visible: true, passed: false, expected: '400\n350', actual: '400\n300' },
          ],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Wrong answer' })).toBeInTheDocument();
    expect(screen.getByText('Stopped at test 3')).toBeInTheDocument();
    expect(screen.getByText('2 / 5')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test 3' })).toBeInTheDocument();
    expect(field('Expected output')).toHaveTextContent('400 350');
    expect(field('Your output')).toHaveTextContent('400 300');
    // Only the differing character is marked, on both sides.
    expect(marks('Expected output')).toEqual(['5']);
    expect(marks('Your output')).toEqual(['0']);
  });

  it('marks nothing on a lesson that ignores numbers or line order', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          comparator: 'unordered',
          cases: [{ index: 0, visible: true, passed: false, expected: 'a\nb', actual: 'b\nc' }],
        }}
      />,
    );
    expect(field('Expected output')).toHaveTextContent('a b');
    expect(document.querySelector('mark')).toBeNull();
  });

  it('shows the input but never the expected output of a hidden test', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          cases: [
            {
              index: 1,
              visible: false,
              passed: false,
              inject: { tank_a: 15, pilot: ['Rex', 'Kai'] },
              expected: 'leaked',
              actual: '45',
            },
          ],
        }}
      />,
    );
    expect(screen.getByText('Stopped at test 2 (hidden)')).toBeInTheDocument();
    expect(screen.getByText(/tank_a = 15/)).toBeInTheDocument();
    expect(screen.getByText(/pilot = "Rex" → "Kai"/)).toBeInTheDocument();
    expect(screen.queryByText('Expected output')).not.toBeInTheDocument();
    expect(screen.queryByText('leaked')).not.toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();
    expect(document.querySelector('mark')).toBeNull();
  });

  it('shows only the first failing test when an older judge sends several', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          cases: [
            { index: 0, visible: true, passed: false, actual: 'one' },
            { index: 1, visible: true, passed: false, actual: 'two' },
          ],
        }}
      />,
    );
    expect(screen.getByText('one')).toBeInTheDocument();
    expect(screen.queryByText('two')).not.toBeInTheDocument();
  });

  it('heads a syntax error with its message and no counter', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{ ...base, syntaxError: 'line 1: invalid syntax' }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Syntax error' })).toBeInTheDocument();
    expect(screen.getByText('line 1: invalid syntax')).toBeInTheDocument();
    expect(screen.queryByText('tests passed')).not.toBeInTheDocument();
  });

  it('lists failed code checks, and heads with them when every test passed', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          passedCount: 5,
          structureFailures: [
            { type: 'require', rule: { kind: 'variable', name: 'total' } },
            { type: 'forbid', rule: { kind: 'int_literal', values: [3, 4] } },
          ],
          cases: [{ index: 0, visible: true, passed: true }],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Code checks failed' })).toBeInTheDocument();
    expect(screen.getByText('Code checks')).toBeInTheDocument();
    expect(screen.getByText(/must define the variable total/)).toBeInTheDocument();
    expect(screen.getByText(/found 3, 4 in your code/)).toBeInTheDocument();
  });

  it('words every kind of code check, never showing a raw key', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          structureFailures: [
            { type: 'require', rule: { kind: 'recursion' } },
            { type: 'require', rule: { kind: 'recursion', name: 'count_ones' } },
            { type: 'require', rule: { kind: 'loop', type: 'while' } },
            { type: 'require', rule: { kind: 'function' } },
            { type: 'require', rule: { kind: 'class', name: 'Node' } },
            { type: 'forbid', rule: { kind: 'cast' } },
          ],
          cases: [{ index: 0, visible: true, passed: true }],
        }}
      />,
    );
    expect(screen.getByText(/with recursion/)).toBeInTheDocument();
    expect(screen.getByText('Make count_ones() call itself')).toBeInTheDocument();
    expect(screen.getByText('Use a while loop')).toBeInTheDocument();
    expect(screen.getByText('Write a function of your own')).toBeInTheDocument();
    expect(screen.getByText('Define the class Node')).toBeInTheDocument();
    expect(screen.getByText(/asks you to do without/)).toBeInTheDocument();
    expect(screen.queryByText(/tests\.structure/)).toBeNull();
  });

  it('words a check that may name what it asks for, with the name and without', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          structureFailures: [
            { type: 'require', rule: { kind: 'import', name: 'math' } },
            { type: 'require', rule: { kind: 'keyword_arg' } },
            { type: 'require', rule: { kind: 'extends', name: 'Exception' } },
            { type: 'require', rule: { kind: 'override' } },
            { type: 'require', rule: { kind: 'decorator', name: 'dataclass' } },
            { type: 'require', rule: { kind: 'loop', type: 'generator_expression' } },
            { type: 'require', rule: { kind: 'format_spec' } },
          ],
          cases: [{ index: 0, visible: true, passed: true }],
        }}
      />,
    );
    expect(screen.getByText('Import math')).toBeInTheDocument();
    expect(screen.getByText(/argument passed by its name \(name=value\)/)).toBeInTheDocument();
    expect(screen.getByText('Make a class inherit from Exception')).toBeInTheDocument();
    expect(
      screen.getByText('Override a method of the parent class (@Override)'),
    ).toBeInTheDocument();
    expect(screen.getByText('Use the @dataclass decorator')).toBeInTheDocument();
    expect(screen.getByText(/generator expression/)).toBeInTheDocument();
    expect(screen.getByText(/format spec, like \{x:\.2f\}/)).toBeInTheDocument();
    expect(screen.queryByText(/tests\.structure/)).toBeNull();
  });

  it('names the loop a forbid is about, never a bare loop', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          structureFailures: [
            { type: 'forbid', rule: { kind: 'loop', type: 'list_comprehension' } },
          ],
          cases: [{ index: 0, visible: true, passed: true }],
        }}
      />,
    );
    expect(screen.getByText(/Don't use a list comprehension/)).toBeInTheDocument();
    expect(screen.queryByText("Don't use a loop here")).toBeNull();
  });

  it('names a timeout and a crash', () => {
    const { unmount } = render(
      <ResultPanel
        showRuntime={false}
        results={{ ...base, cases: [{ index: 0, visible: true, passed: false, error: 'timeout' }] }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Time limit exceeded' })).toBeInTheDocument();
    expect(screen.getByText(/took too long/)).toBeInTheDocument();
    unmount();

    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          cases: [{ index: 0, visible: true, passed: false, stdin: '', error: 'NameError: x' }],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Runtime error' })).toBeInTheDocument();
    expect(screen.getByText('Your program crashed')).toBeInTheDocument();
    expect(screen.getByText('NameError: x')).toBeInTheDocument();
    expect(screen.getByText('∅')).toBeInTheDocument();
  });

  it('formats booleans, lists and dicts as Python literals, and stdin as typed', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          cases: [
            {
              index: 0,
              visible: true,
              passed: false,
              inject: {
                active: true,
                done: false,
                nums: { $list: [1, 2] },
                cfg: { $dict: { a: 1 } },
              },
              stdin: '5 3\n',
              expected: '8',
              actual: '',
            },
          ],
        }}
      />,
    );
    expect(screen.getByText(/active = True/)).toBeInTheDocument();
    expect(screen.getByText(/done = False/)).toBeInTheDocument();
    expect(screen.getByText(/nums = \[1, 2\]/)).toBeInTheDocument();
    expect(screen.getByText(/cfg = \{"a": 1\}/)).toBeInTheDocument();
    expect(screen.getByText('5 3')).toBeInTheDocument();
    expect(screen.getByText('∅')).toBeInTheDocument();
  });

  it('folds the passed tests into a list that opens on each one', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          passedCount: 2,
          cases: [
            { index: 0, visible: true, passed: true, stdin: '2 3\n', expected: '5', actual: '5' },
            {
              index: 1,
              visible: false,
              passed: true,
              inject: { pilot: ['Rex', 'Kai'] },
              expected: 'Rex Kai',
              actual: 'Rex Kai',
            },
            { index: 2, visible: true, passed: false, expected: '1', actual: '0' },
          ],
        }}
      />,
    );
    const list = screen.getByRole('button', { name: 'Passed tests (2)' });
    expect(list).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'Test 1' })).not.toBeInTheDocument();

    fireEvent.click(list);
    expect(screen.getByRole('button', { name: 'Test 1' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Test 3' })).not.toBeInTheDocument();
    expect(screen.queryByText('Rex Kai')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Test 2 (hidden)' }));
    expect(screen.getByText(/pilot = "Rex" → "Kai"/)).toBeInTheDocument();
    expect(screen.getAllByText('Rex Kai')).toHaveLength(2);
  });

  it('names the load test and says its data is too large to show, passed or failed', () => {
    const { unmount } = render(
      <ResultPanel
        showRuntime
        results={{
          ...base,
          status: 'passed',
          passedCount: 2,
          total: 2,
          cases: [
            { index: 0, visible: true, passed: true, expected: '1', actual: '1' },
            { index: 1, visible: false, passed: true, load: true, userMs: 4, solutionMs: 2 },
          ],
          runtimeMs: 4,
          referenceMs: 2,
        }}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Passed tests (2)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Test 2 (load test)' }));
    expect(screen.getByText(/too large to show/)).toBeInTheDocument();
    expect(screen.getByText('2× slower than our solution')).toBeInTheDocument();
    unmount();

    render(
      <ResultPanel
        showRuntime
        results={{
          ...base,
          passedCount: 1,
          total: 2,
          cases: [
            { index: 0, visible: true, passed: true },
            { index: 1, visible: false, passed: false, load: true, error: 'timeout' },
          ],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Test 2 (load test)' })).toBeInTheDocument();
    expect(screen.getByText(/too large to show/)).toBeInTheDocument();
    expect(screen.getByText(/took too long/)).toBeInTheDocument();
    expect(screen.queryByText('Runtime')).not.toBeInTheDocument();
  });

  it('leaves the list out when no test passed', () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{ ...base, cases: [{ index: 0, visible: true, passed: false, actual: '0' }] }}
      />,
    );
    expect(screen.queryByRole('button', { name: /Passed tests/ })).not.toBeInTheDocument();
  });

  it('shows the runtime only when asked to', () => {
    const results: RunTestsResponse = {
      ...base,
      status: 'passed',
      passedCount: 1,
      cases: [{ index: 0, visible: true, passed: true, userMs: 12, solutionMs: 10 }],
      runtimeMs: 12,
      referenceMs: 10,
    };
    const { unmount } = render(<ResultPanel showRuntime={false} results={results} />);
    expect(screen.queryByText('Runtime')).not.toBeInTheDocument();
    unmount();

    render(<ResultPanel showRuntime results={results} />);
    expect(screen.getByText('Runtime')).toBeInTheDocument();
  });

  it('falls back to a plain failed heading when nothing names the cause', () => {
    render(<ResultPanel showRuntime={false} results={{ ...base, total: 0 }} />);
    expect(screen.getByRole('heading', { name: 'Failed' })).toBeInTheDocument();
    expect(screen.getByText('0 / 0')).toBeInTheDocument();
  });

  it('leads on to the next lesson under a pass only', () => {
    const next = <button>Next lesson</button>;
    const { rerender } = render(
      <ResultPanel
        showRuntime={false}
        results={{ ...base, status: 'passed', passedCount: 5 }}
        next={next}
      />,
    );
    expect(screen.getByRole('button', { name: 'Next lesson' })).toBeInTheDocument();
    rerender(<ResultPanel showRuntime={false} results={{ ...base, passedCount: 4 }} next={next} />);
    expect(screen.queryByRole('button', { name: 'Next lesson' })).toBeNull();
  });

  it("names a web lesson's tests and says in words why one failed", () => {
    render(
      <ResultPanel
        showRuntime={false}
        results={{
          ...base,
          total: 4,
          passedCount: 1,
          cases: [
            { index: 0, name: 'The page is in English', visible: true, passed: true },
            {
              index: 1,
              name: 'The tab is named Station Log',
              visible: true,
              passed: false,
              web: {
                kind: 'text',
                label: 'a <title>',
                detail: 'equals',
                expected: 'Station Log',
                found: 'Cargo Bay',
              },
            },
          ],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Not as asked yet' })).toBeInTheDocument();
    expect(screen.getByText('1 / 4')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Test 2: The tab is named Station Log' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Expected a <title> with the text “Station Log”, found “Cargo Bay”.'),
    ).toBeInTheDocument();
    // No output to compare, so no output fields
    expect(screen.queryByText('Expected output')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Passed tests (1)' }));
    expect(screen.getByText('Test 1: The page is in English')).toBeInTheDocument();
  });

  it("says why an embedded lesson's test failed in the check's own words", () => {
    render(
      <ResultPanel
        showRuntime={false}
        embedded
        results={{
          ...base,
          total: 3,
          passedCount: 1,
          cases: [
            { index: 0, visible: false, passed: true },
            {
              index: 1,
              name: 'The LED blinks',
              visible: true,
              passed: false,
              embedded: {
                kind: 'check',
                label: 'The LED blinks once a second',
                expected: 'HIGH every 1 s',
                found: 'never HIGH',
              },
            },
          ],
        }}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Not as asked yet' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test 2: The LED blinks' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'The LED blinks once a second. Expected: HIGH every 1 s. Found: never HIGH.',
      ),
    ).toBeInTheDocument();
    // A hidden case that passed has nothing to open on
    fireEvent.click(screen.getByRole('button', { name: 'Passed tests (1)' }));
    expect(screen.getByText('Test 1 (hidden)')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Test 1 (hidden)' })).not.toBeInTheDocument();
  });

  it("puts an embedded lesson's timeout on the judge's time, not the program's", () => {
    render(
      <ResultPanel
        showRuntime={false}
        embedded
        results={{
          ...base,
          cases: [{ index: 0, name: 'Drives', visible: true, passed: false, error: 'timeout' }],
        }}
      />,
    );
    expect(screen.getByText(/judge ran out of time/)).toBeInTheDocument();
  });

  it('tells a stuck page and a page out of memory apart', () => {
    const failed = (extra: object) => ({
      ...base,
      cases: [{ index: 0, name: 'Loads', visible: true, passed: false, ...extra }],
    });
    const { unmount } = render(
      <ResultPanel showRuntime={false} results={failed({ error: 'timeout' })} />,
    );
    expect(screen.getByRole('heading', { name: 'Time limit exceeded' })).toBeInTheDocument();
    expect(screen.getByText(/didn't respond in time/)).toBeInTheDocument();
    unmount();
    render(<ResultPanel showRuntime={false} results={failed({ web: { kind: 'memory' } })} />);
    expect(screen.getByRole('heading', { name: 'Memory limit exceeded' })).toBeInTheDocument();
    expect(screen.getByText('The page used too much memory and was stopped.')).toBeInTheDocument();
  });
});
