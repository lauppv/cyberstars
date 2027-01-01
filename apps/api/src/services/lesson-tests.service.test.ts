import path from 'path';
import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockExistsSync, mockReadFileSync } = vi.hoisted(() => ({
  mockExistsSync: vi.fn(),
  mockReadFileSync: vi.fn(),
}));

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const patched = {
    ...actual,
    existsSync: (...args: unknown[]) => mockExistsSync(...args),
    readFileSync: (...args: unknown[]) => mockReadFileSync(...args),
  };
  return { ...patched, default: patched };
});

const { mockDockerExec, mockConverse, mockCleanAfterRun } = vi.hoisted(() => ({
  mockDockerExec: vi.fn(),
  mockConverse: vi.fn(),
  mockCleanAfterRun: vi.fn(),
}));
vi.mock('@cyberstars-framework/sandbox/docker', () => ({
  dockerExec: (...args: unknown[]) => mockDockerExec(...args),
  dockerConverse: (...args: unknown[]) => mockConverse(...args),
  cleanAfterRun: (...args: unknown[]) => mockCleanAfterRun(...args),
  EMPTY_WORK: 'find /work -mindepth 1 -delete',
}));

const { mockAcquire, mockRelease, mockDestroy, mockIsRunning } = vi.hoisted(() => ({
  mockAcquire: vi.fn(),
  mockRelease: vi.fn(),
  mockDestroy: vi.fn(),
  mockIsRunning: vi.fn(),
}));

const { mockAcquireSandbox, mockReleaseSandbox } = vi.hoisted(() => ({
  mockAcquireSandbox: vi.fn(),
  mockReleaseSandbox: vi.fn(),
}));
vi.mock('./sandbox.js', () => ({
  sandbox: {
    acquireForRun: (...args: unknown[]) => mockAcquire(...args),
    releaseAfterRun: (...args: unknown[]) => mockRelease(...args),
    destroyOwner: (...args: unknown[]) => mockDestroy(...args),
    isRunning: (...args: unknown[]) => mockIsRunning(...args),
    acquireSlot: (...args: unknown[]) => mockAcquireSandbox(...args),
  },
}));

// C does structure + injection on the server via web-tree-sitter, which can't
// load its wasm under jsdom, so mock it here so dispatch is testable without a
// real parser (the parser itself is covered in c-analysis.test.ts, node env).
const { mockPrepareC } = vi.hoisted(() => ({ mockPrepareC: vi.fn() }));
vi.mock('./c-analysis.js', () => ({
  prepareC: (...args: unknown[]) => mockPrepareC(...args),
}));

const { loadTestsSpec, compareOutputs, runLessonTests, runProjectTests } =
  await import('./lesson-tests.service.js');
const { clearReferences } = await import('./reference-cache.js');

const SPEC = {
  comparator: 'trimmed',
  structure: { requires: [{ kind: 'call', name: 'print' }] },
  cases: [{ visible: true }, { inject: { tank_a: 0 } }],
};
const ONE_CASE = { comparator: 'trimmed', structure: {}, cases: [{ visible: true }] };
const SOLUTION_MD = '```py\nprint("ok")\n```\n';

// The student's container, and the judge's own, the only one our solution runs in
const STUDENT = 'cid-1';
const JUDGE = 'judge-cid';

// Every file is there but a hidden part (<slug>-harness.md), which only the
// challenges that have one ship.
const noHarness = (file: string) => !file.endsWith('-harness.md');

// Files the service reads, in order: <slug>-tests.json, <slug>-solution.md,
// then the runner script.
function stubFiles(spec: unknown = SPEC) {
  mockExistsSync.mockImplementation(noHarness);
  mockReadFileSync.mockImplementation((file: string) => {
    if (file.endsWith('-tests.json')) return JSON.stringify(spec);
    if (file.endsWith('-solution.md')) return SOLUTION_MD;
    return '# runner';
  });
}

function program(overrides: Record<string, unknown> = {}) {
  return { stdout: 'ok\n', stderr: '', exit: 0, timedOut: false, ...overrides };
}

interface StubVerdict {
  syntaxError: string | null;
  structureFailures?: unknown[];
  // Per case: `user`, what the student's program printed, and `solution`,
  // what ours prints on it, which the judge's container plays when asked
  cases: { user?: unknown; solution?: unknown; injectError?: boolean }[];
  // Our solution's runs, when not the cases' own
  solutions?: unknown[];
  // Sends each case line as written, `solution` included, as a student's
  // container that lies about our solution would
  verbatim?: boolean;
}

// Server replies to each case line of the student's run, in order ('next' | 'stop').
let replies: (string | null)[] = [];
// The student's runs to play, one per run, and our solution's, in the order
// the judge's container is asked for them (a program printing 'ok' past them)
let verdicts: StubVerdict[] = [];
let solutions: unknown[] = [];
// How long each run in the judge's container takes, and how many overlapped
let judgeDelayMs = 0;
let judgeBusy = 0;
let judgeMostBusy = 0;

// Queues the student's run, and our solution's runs it needs, so the next
// judge run plays them as the real runners would.
function stubVerdict(verdict: StubVerdict) {
  verdicts.push(verdict);
  solutions = verdict.solutions ?? verdict.cases.flatMap((c) => (c.solution ? [c.solution] : []));
}

// The payloads the service wrote to a container, in order
function payloads(container: string): Record<string, unknown>[] {
  return mockDockerExec.mock.calls
    .filter(([args]) => (args as string[])[2] === container)
    .filter(([args]) => (args as string[]).join(' ').includes('cat > /work/_payload.json'))
    .map(([, , stdin]) => JSON.parse(stdin as string) as Record<string, unknown>);
}
const studentPayload = () => payloads(STUDENT).at(-1)!;
const judgePayloads = () => payloads(JUDGE);

type OnLine = (line: string) => string | null;

// The runner in the judge's container: our solution on every case it was
// sent, its header first, as long as the server answers 'next'.
async function playSolution(onLine: OnLine) {
  judgeMostBusy = Math.max(judgeMostBusy, ++judgeBusy);
  try {
    if (judgeDelayMs) await new Promise((resolve) => setTimeout(resolve, judgeDelayMs));
    const { cases } = judgePayloads().at(-1)! as { cases: unknown[] };
    onLine(JSON.stringify({ syntaxError: null, structureFailures: [] }));
    for (let i = 0; i < cases.length; i++) {
      if (onLine(JSON.stringify({ user: solutions.shift() ?? program() })) !== 'next') return;
    }
  } finally {
    judgeBusy--;
  }
}

// The runner in the student's container: the header, then one line per case,
// stopping when the server answers anything but 'next' (the lockstep protocol
// of the real runners). Without a run queued it prints nothing.
async function playStudent(onLine: OnLine) {
  const verdict = verdicts.shift();
  if (!verdict) return;
  const { syntaxError, structureFailures = [], cases, verbatim } = verdict;
  replies = [];
  onLine(JSON.stringify(syntaxError ? { syntaxError } : { syntaxError, structureFailures }));
  if (syntaxError) return;
  for (const c of cases) {
    const line = verbatim ? c : { user: c.user, injectError: c.injectError };
    const reply = onLine(JSON.stringify(line));
    replies.push(reply);
    if (reply !== 'next') return;
  }
}

// The cases a C prep gives a program: the code itself, with each case's stdin
function prepared(code: string, spec: { cases: { stdin?: string }[] }) {
  return {
    syntaxError: null,
    structureFailures: [],
    cases: spec.cases.map((c) => ({
      userSrc: code,
      ...(c.stdin !== undefined ? { stdin: c.stdin } : {}),
    })),
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  verdicts = [];
  solutions = [];
  judgeDelayMs = 0;
  judgeBusy = 0;
  judgeMostBusy = 0;
  mockAcquire.mockImplementation(async (owner: string) =>
    owner.startsWith('judge:reference:') ? JUDGE : STUDENT,
  );
  mockDockerExec.mockResolvedValue('');
  mockCleanAfterRun.mockResolvedValue(true);
  mockConverse.mockImplementation(async (args: string[], _timeout: number, onLine: OnLine) =>
    args[2] === JUDGE ? playSolution(onLine) : playStudent(onLine),
  );
  mockPrepareC.mockImplementation(async (code: string, spec: { cases: { stdin?: string }[] }) =>
    prepared(code, spec),
  );
  mockAcquireSandbox.mockResolvedValue(mockReleaseSandbox);
  clearReferences();
});

describe('loadTestsSpec', () => {
  it('returns null when the lesson ships no tests file', () => {
    mockExistsSync.mockReturnValue(false);
    expect(loadTestsSpec('python', 'print')).toBeNull();
  });

  it('parses the tests JSON when present', () => {
    stubFiles();
    expect(loadTestsSpec('python', 'print')).toEqual(SPEC);
  });

  it('prefers the ro/ tests file when lang is ro', () => {
    const roSpec = { ...SPEC, cases: [{ visible: true }] };
    mockExistsSync.mockImplementation((file: string) => file.includes(`${path.sep}ro${path.sep}`));
    mockReadFileSync.mockImplementation((file: string) => {
      expect(file).toContain(`${path.sep}ro${path.sep}`);
      return JSON.stringify(roSpec);
    });
    expect(loadTestsSpec('python', 'print', 'ro')).toEqual(roSpec);
  });

  it('falls back to the English tests file when no ro/ variant exists', () => {
    mockExistsSync.mockImplementation((file: string) => !file.includes(`${path.sep}ro${path.sep}`));
    mockReadFileSync.mockImplementation((file: string) => {
      expect(file).not.toContain(`${path.sep}ro${path.sep}`);
      return JSON.stringify(SPEC);
    });
    expect(loadTestsSpec('python', 'print', 'ro')).toEqual(SPEC);
  });
});

describe('compareOutputs', () => {
  it('trimmed ignores trailing whitespace, CRLF, and trailing blank lines', () => {
    expect(compareOutputs('400\n350\n', '400  \r\n350\r\n\n\n', 'trimmed')).toBe(true);
  });

  it('trimmed still catches real differences', () => {
    expect(compareOutputs('400\n350', '400\n351', 'trimmed')).toBe(false);
  });

  it('exact requires byte equality', () => {
    expect(compareOutputs('a\n', 'a\n', 'exact')).toBe(true);
    expect(compareOutputs('a\n', 'a \n', 'exact')).toBe(false);
  });

  it('masked ignores differing integer runs (PIDs) but keeps surrounding text', () => {
    expect(compareOutputs('Child: my parent is 42\n', 'Child: my parent is 1337\n', 'masked')).toBe(
      true,
    );
    expect(compareOutputs('PID: 7\n', 'PIT: 7\n', 'masked')).toBe(false);
  });

  it('unordered matches the same lines in any order but catches missing lines', () => {
    expect(
      compareOutputs(
        'Child 1 ready\nChild 2 ready\n',
        'Child 2 ready\nChild 1 ready\n',
        'unordered',
      ),
    ).toBe(true);
    expect(compareOutputs('Ping\nPong\n', 'Ping\nPing\n', 'unordered')).toBe(false);
  });
});

describe('runLessonTests', () => {
  it('404s when the lesson has no tests', async () => {
    mockExistsSync.mockReturnValue(false);
    await expect(runLessonTests('user:1', 'python', 'comment', 'x')).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('passes when structure is clean and all outputs match', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ stdout: '0\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });

    const res = await runLessonTests('user:1', 'python', 'print', 'print("ok")');
    expect(res.status).toBe('passed');
    expect(res.cases).toHaveLength(2);
    expect(res.cases.every((c) => c.passed)).toBe(true);
    // What the program left running or wrote is gone before the container is reused
    expect(mockCleanAfterRun).toHaveBeenCalledWith('cid-1', undefined);
    expect(mockCleanAfterRun.mock.invocationCallOrder[0]).toBeLessThan(
      mockRelease.mock.invocationCallOrder[0],
    );
    expect(mockRelease).toHaveBeenCalledWith('user:1', STUDENT);
    expect(mockDestroy).not.toHaveBeenCalled();
    expect(mockReleaseSandbox).toHaveBeenCalledTimes(1);
    // A judge run is never stopped to make room: it takes its slot without `stop`
    expect(mockAcquireSandbox).toHaveBeenCalledWith({
      onWait: expect.any(Function),
      signal: undefined,
    });
  });

  it("passes on a guest's network and its 429 when the network is full", async () => {
    stubFiles();
    const { AppError } = await import('@cyberstars-framework/server-kit/errors');
    mockAcquire.mockRejectedValueOnce(new AppError(429, 'full'));

    await expect(
      runLessonTests('guest:g', 'python', 'print', 'print("ok")', 'en', undefined, '1.2.3.4'),
    ).rejects.toMatchObject({ statusCode: 429, message: 'full' });
    expect(mockAcquire).toHaveBeenCalledWith('guest:g', 'python', '1.2.3.4', undefined);
  });

  it("hands the request's signal to the line and the student's container, never to the judge's own", async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true, stdin: '7\n' }] });
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    const { signal } = new AbortController();

    await runLessonTests(
      'user:1',
      'python',
      'print',
      'print("ok")',
      'en',
      undefined,
      undefined,
      null,
      signal,
    );
    expect(mockAcquireSandbox).toHaveBeenCalledWith({ onWait: expect.any(Function), signal });
    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'python', undefined, signal);
    expect(mockAcquire).toHaveBeenCalledWith(
      'judge:reference:python',
      'python',
      undefined,
      undefined,
    );
  });

  it("refuses at once, without waiting for a slot, while the owner's container is in use", async () => {
    stubFiles();
    mockIsRunning.mockReturnValueOnce(true);

    await expect(runLessonTests('user:1', 'python', 'print', 'print("ok")')).rejects.toMatchObject({
      statusCode: 409,
      message: 'A run is already in progress',
    });
    expect(mockAcquireSandbox).not.toHaveBeenCalled();
    expect(mockAcquire).not.toHaveBeenCalled();
  });

  it('gives up with the busy server 503 before touching a container', async () => {
    stubFiles();
    mockAcquireSandbox.mockRejectedValueOnce(
      Object.assign(new Error('The server is busy right now, please try again in a moment'), {
        statusCode: 503,
      }),
    );

    await expect(runLessonTests('user:1', 'python', 'print', 'print("ok")')).rejects.toMatchObject({
      statusCode: 503,
    });
    expect(mockAcquire).not.toHaveBeenCalled();
  });

  it("runs a multi-language lesson from its language's folder, in that language's runtime", async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
      ],
    });

    await runLessonTests('user:1', 'trees-graphs', 'trees', 'int main(void) {}', 'en', 'c');

    const read = mockReadFileSync.mock.calls.map(([file]) => String(file));
    expect(read[0]).toContain(path.join('trees-graphs', 'c', 'trees-tests.json'));
    expect(read[1]).toContain(path.join('trees-graphs', 'c', 'trees-solution.md'));
    // The container is the C one the editor's runs in C use too, and our
    // solution runs in the judge's C one.
    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'c', undefined, undefined);
    expect(mockAcquire).toHaveBeenCalledWith('judge:reference:c', 'c', undefined, undefined);
    expect(mockPrepareC).toHaveBeenCalled();
  });

  it('runs a multi-language lesson in Python when no language is given', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
      ],
    });

    await runLessonTests('user:1', 'trees-graphs', 'trees', 'code');

    expect(String(mockReadFileSync.mock.calls[0][0])).toContain(
      path.join('trees-graphs', 'python', 'trees-tests.json'),
    );
    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'python', undefined, undefined);
  });

  it("runs an algorithm challenge in its set language's container, the one the editor uses", async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
      ],
    });

    await runLessonTests('user:1', 'algo-java', 'two-sum', 'code');

    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'java', undefined, undefined);
  });

  it("tells the page how the lesson compares outputs, 'trimmed' when the spec doesn't say", async () => {
    stubFiles({ comparator: 'unordered', structure: {}, cases: [{ visible: true }] });
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    expect((await runLessonTests('user:1', 'java', 'hashmap', 'code')).comparator).toBe(
      'unordered',
    );

    stubFiles({ structure: {}, cases: [{ visible: true }] });
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    expect((await runLessonTests('user:1', 'python', 'print', 'code')).comparator).toBe('trimmed');
  });

  it('rounds per-case timings to the microsecond and takes the runtime from the load test alone', async () => {
    stubFiles({
      comparator: 'trimmed',
      structure: {},
      cases: [{ visible: true }, { generated: true }, { stdin: '9 8 7\n', load: true }],
    });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program({ ms: 12.3456 }), solution: program({ ms: 10.0404 }) },
        { user: program({ ms: 0.0321 }), solution: program({ ms: 0.0274 }) },
        { user: program({ ms: 48.2224 }), solution: program({ ms: 20.5 }) },
      ],
    });

    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res.cases[0]).toMatchObject({ userMs: 12.346, solutionMs: 10.04 });
    expect(res.cases[1]).toMatchObject({ generated: true, userMs: 0.032, solutionMs: 0.027 });
    // The load test goes back by name: no input, no outputs, just its verdict and times.
    expect(res.cases[2]).toEqual({
      index: 2,
      visible: false,
      passed: true,
      load: true,
      userMs: 48.222,
      solutionMs: 20.5,
    });
    expect(res).toMatchObject({ runtimeMs: 48.222, referenceMs: 20.5 });
  });

  it('reports no runtime when the load test fails, or a side of it went untimed', async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{}, { stdin: '1\n', load: true }] });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program({ ms: 1 }), solution: program({ ms: 1 }) },
        { user: program({ stdout: 'wrong\n', ms: 30 }), solution: program({ ms: 20 }) },
      ],
    });
    const failed = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(failed.cases[1]).toEqual({
      index: 1,
      visible: false,
      passed: false,
      load: true,
      userMs: 30,
      solutionMs: 20,
    });
    expect(failed).not.toHaveProperty('runtimeMs');

    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ exit: 1, stderr: 'MemoryError' }), solution: program({ ms: 20 }) },
      ],
    });
    const crashed = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(crashed.cases[1]).toMatchObject({ load: true, error: 'MemoryError' });
    expect(crashed.cases[1]).not.toHaveProperty('actual');
    expect(crashed).not.toHaveProperty('runtimeMs');

    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
      ],
    });
    const untimed = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(untimed.cases[1].passed).toBe(true);
    expect(untimed).not.toHaveProperty('runtimeMs');
  });

  it('reports no runtime for a lesson without a load test, however its cases were timed', async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true }] });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program({ ms: 5 }), solution: program({ ms: 4 }) }],
    });
    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res).not.toHaveProperty('runtimeMs');
    expect(res).not.toHaveProperty('referenceMs');
  });

  it('shows expected output on a visible failed case and stops there', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program({ stdout: 'wrong\n' }), solution: program() },
        { user: program({ stdout: 'wrong\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });

    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res.status).toBe('failed');
    expect(res.cases).toHaveLength(1);
    expect(res.cases[0]).toMatchObject({ visible: true, expected: 'ok', actual: 'wrong' });
    expect(res).toMatchObject({ total: 2, passedCount: 0 });
    expect(replies).toEqual(['stop']);
  });

  it('shows both outputs on a passed case, hidden ones included', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ stdout: '0\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });

    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res.status).toBe('passed');
    expect(res.cases[0]).toMatchObject({ visible: true, expected: 'ok', actual: 'ok' });
    expect(res.cases[1]).toMatchObject({ visible: false, expected: '0', actual: '0' });
  });

  it('hides expected output on a hidden failed case, after the passed ones', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ stdout: 'wrong\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });

    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res.status).toBe('failed');
    expect(res.cases.map((c) => c.passed)).toEqual([true, false]);
    expect(res.cases[1].expected).toBeUndefined();
    expect(res.cases[1]).toMatchObject({ index: 1, visible: false, inject: { tank_a: 0 } });
    expect(res).toMatchObject({ total: 2, passedCount: 1 });
    expect(replies).toEqual(['next', 'stop']);
  });

  it('stops a long run at the first failing case and reports X / Y', async () => {
    stubFiles({
      comparator: 'trimmed',
      structure: {},
      cases: [{ visible: true }, {}, { generated: true }, { generated: true }, { generated: true }],
    });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
        { user: program(), solution: program() },
        { user: program({ stdout: 'no\n' }), solution: program() },
        { user: program(), solution: program() },
      ],
    });
    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res).toMatchObject({ status: 'failed', total: 5, passedCount: 3 });
    expect(res.cases).toHaveLength(4);
    expect(res.cases[3]).toMatchObject({ index: 3, passed: false, generated: true });
    expect(replies).toEqual(['next', 'next', 'next', 'stop']);
  });

  it('bounds the exec by a fixed ceiling, whatever the case count', async () => {
    for (const count of [1, 50]) {
      stubFiles({ comparator: 'trimmed', structure: {}, cases: Array(count).fill({}) });
      stubVerdict({
        syntaxError: null,
        cases: Array(count).fill({ user: program(), solution: program() }),
      });
      await runLessonTests('user:1', 'python', 'print', 'code');
    }
    // python: 15 s boot + 30 s case budget + 11 s for one case in flight, our
    // solution's run in the judge's container too.
    expect(mockConverse.mock.calls.map((call) => call[1])).toEqual([66_000, 66_000, 66_000]);
  });

  it('stops once the case budget runs out and reports the next case as a timeout', async () => {
    stubFiles({
      comparator: 'trimmed',
      structure: {},
      cases: [{ visible: true }, {}, { generated: true, stdin: '9\n' }, {}],
    });
    stubVerdict({
      syntaxError: null,
      cases: Array(4).fill({ user: program(), solution: program() }),
    });
    // header at t=0, case 0 done at 10 s, case 1 done past the 30 s budget.
    const now = vi.spyOn(Date, 'now');
    now.mockReturnValueOnce(0).mockReturnValueOnce(10_000).mockReturnValueOnce(30_001);
    try {
      const res = await runLessonTests('user:1', 'python', 'print', 'code');
      expect(res).toMatchObject({ status: 'failed', total: 4, passedCount: 2 });
      expect(res.cases).toHaveLength(3);
      expect(res.cases[2]).toEqual({
        index: 2,
        visible: false,
        passed: false,
        stdin: '9\n',
        generated: true,
        error: 'timeout',
      });
      expect(replies).toEqual(['next', 'stop']);
    } finally {
      now.mockRestore();
    }
  });

  it('lets the last case finish past the budget without a timeout', async () => {
    stubFiles(ONE_CASE);
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    const now = vi.spyOn(Date, 'now');
    now.mockReturnValueOnce(0).mockReturnValueOnce(99_000);
    try {
      const res = await runLessonTests('user:1', 'python', 'print', 'code');
      expect(res.status).toBe('passed');
    } finally {
      now.mockRestore();
    }
  });

  it('500s when the runner quits early without a failing case', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program(), solution: program() }],
    });
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
    expect(mockDestroy).toHaveBeenCalledWith('user:1', STUDENT);
  });

  it('500s when the runner sends no header or more cases than the spec has', async () => {
    stubFiles();
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });

    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true }] });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
      ],
    });
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
  });

  it('attaches the case stdin to failed results so the student can debug', async () => {
    stubFiles({
      comparator: 'trimmed',
      structure: {},
      cases: [{ visible: true, stdin: '1234\n' }],
    });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program({ stdout: 'wrong\n' }), solution: program() }],
    });
    const res = await runLessonTests('user:1', 'python', 'while', 'code');
    expect(res.cases[0]).toMatchObject({ visible: true, stdin: '1234\n', actual: 'wrong' });
  });

  it('reports structure failures and syntax errors', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [{ type: 'require', rule: { kind: 'call', name: 'print' } }],
      cases: [
        { user: program(), solution: program() },
        { user: program({ stdout: '0\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });
    const res = await runLessonTests('user:1', 'python', 'print', 'x = 1');
    expect(res.status).toBe('failed');
    expect(res.structureFailures).toHaveLength(1);
    // Structure failures fail the run but every case still runs.
    expect(res).toMatchObject({ passedCount: 2, total: 2 });
    expect(res.cases).toHaveLength(2);

    stubVerdict({ syntaxError: 'line 1: invalid syntax', structureFailures: [], cases: [] });
    const res2 = await runLessonTests('user:1', 'python', 'print', 'x =');
    expect(res2.status).toBe('failed');
    expect(res2.syntaxError).toContain('invalid syntax');
    expect(res2).toMatchObject({ cases: [], passedCount: 0, total: 2 });
  });

  it('maps user timeouts and crashes to case errors', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program({ timedOut: true, exit: -1, ms: 5000 }), solution: program() }],
    });
    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res.cases).toEqual([
      expect.objectContaining({ passed: false, error: 'timeout', userMs: 5000 }),
    ]);

    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ exit: 1, stderr: 'Traceback...' }), solution: program() },
      ],
    });
    const res2 = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res2.cases[1]).toMatchObject({ passed: false, error: 'Traceback...' });
    expect(res2.passedCount).toBe(1);
  });

  it.each([
    ['crashes', program({ exit: 1 })],
    ['times out', program({ timedOut: true, exit: -1 })],
  ])('treats a reference solution that %s as an internal error', async (_, broken) => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program(), solution: broken }],
    });
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
    // Both containers start clean next time, and the student's program never ran.
    expect(mockDestroy).toHaveBeenCalledWith('judge:reference:python', JUDGE);
    expect(mockDestroy).toHaveBeenCalledWith('user:1', STUDENT);
    expect(payloads(STUDENT)).toEqual([]);
  });

  it('loads the ro/ solution together with the ro/ tests spec', async () => {
    mockExistsSync.mockImplementation(
      (file: string) => file.includes(`${path.sep}ro${path.sep}`) && noHarness(file),
    );
    mockReadFileSync.mockImplementation((file: string) => {
      if (file.endsWith('-tests.json')) return JSON.stringify({ cases: [{ visible: true }] });
      if (file.endsWith('-solution.md')) {
        // The solution must come from the same locale folder as the spec.
        expect(file).toContain(`${path.sep}ro${path.sep}`);
        return SOLUTION_MD;
      }
      return '# runner';
    });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program(), solution: program() }],
    });
    const res = await runLessonTests('user:1', 'python', 'print', 'print("ok")', 'ro');
    expect(res.status).toBe('passed');
  });

  it('dispatches java lessons to the java runner', async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ stdout: '0\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });

    const res = await runLessonTests('user:1', 'java', 'variables-int', 'code');
    expect(res.status).toBe('passed');
    expect(
      mockReadFileSync.mock.calls.some((c) => String(c[0]).endsWith('lesson-tests.runner.java')),
    ).toBe(true);
    // Runner source lands in /work, emptied first, names with a dot too; the
    // bootstrap compiles it into /tmp/_judge, unless the same source is there
    // already, and hands stdout over to the runner via exec.
    const writes = mockDockerExec.mock.calls.map(([args]) => (args as string[]).join(' '));
    expect(writes.filter((w) => w.includes(STUDENT))[0]).toContain(
      'find /work -mindepth 1 -delete && cat > /work/Runner.java',
    );
    const runArgs = mockConverse.mock.calls.at(-1)![0] as string[];
    // The run is a conversation: stdin stays attached for the server's replies.
    expect(runArgs.slice(0, 3)).toEqual(['exec', '-i', 'cid-1']);
    expect(runArgs).toContain('sh');
    expect(runArgs.join(' ')).toContain('cmp -s /work/Runner.java /tmp/_judge/Runner.java');
    // The runner and its javac run on C1 alone, as the programs do.
    expect(runArgs.join(' ')).toContain(
      'javac -J-XX:TieredStopAtLevel=1 -J-XX:+UseSerialGC -d /tmp/_judge /work/Runner.java',
    );
    expect(runArgs.join(' ')).toContain(
      'exec java -XX:TieredStopAtLevel=1 -XX:+UseSerialGC -Xmx96m -cp /tmp/_judge Runner',
    );
  });

  it("removes a container that couldn't be emptied after the run, and still answers the verdict", async () => {
    stubFiles();
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [
        { user: program(), solution: program() },
        { user: program({ stdout: '0\n' }), solution: program({ stdout: '0\n' }) },
      ],
    });
    mockCleanAfterRun.mockImplementation(async (containerId: string) => containerId !== STUDENT);

    const res = await runLessonTests('user:1', 'python', 'print', 'print("ok")');
    expect(res.status).toBe('passed');
    expect(mockDestroy).toHaveBeenCalledWith('user:1', STUDENT);
    expect(mockRelease).not.toHaveBeenCalledWith('user:1', STUDENT);
    expect(mockReleaseSandbox).toHaveBeenCalledTimes(1);
  });

  it("runs our solution only in the judge's container, and sends none of it to the student's", async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true, stdin: '5\n' }] });
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });

    await runLessonTests('user:1', 'python', 'print', 'print("mine")');

    expect(mockAcquire).toHaveBeenCalledWith(
      'judge:reference:python',
      'python',
      undefined,
      undefined,
    );
    expect(judgePayloads()).toEqual([
      { userCode: 'print("ok")\n', structure: {}, cases: [{ visible: true, stdin: '5\n' }] },
    ]);
    expect(studentPayload()).toEqual({
      userCode: 'print("mine")',
      structure: {},
      cases: [{ visible: true, stdin: '5\n' }],
    });
    const sentToStudent = mockDockerExec.mock.calls
      .filter(([args]) => (args as string[])[2] === STUDENT)
      .map(([, , stdin]) => String(stdin));
    expect(sentToStudent.some((sent) => sent.includes('print("ok")'))).toBe(false);
    // What our solution left running or wrote goes too, before its container is
    // free. Only there the compiled Java runner stays, for the next reference run.
    expect(mockCleanAfterRun).toHaveBeenCalledWith(JUDGE, '/tmp/_judge');
    expect(mockCleanAfterRun).toHaveBeenCalledWith(STUDENT, undefined);
    expect(mockRelease).toHaveBeenCalledWith('judge:reference:python', JUDGE);
  });

  it("believes no word of the student's container about our solution, for them or anyone after", async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true }, {}] });
    // A program that rewrote its runner: it claims our solution printed what it did.
    const pwned = program({ stdout: 'pwned\n' });
    stubVerdict({
      syntaxError: null,
      verbatim: true,
      cases: [
        { user: pwned, solution: pwned },
        { user: pwned, solution: pwned },
      ],
      solutions: [program(), program()],
    });
    const cheat = await runLessonTests('guest:g', 'python', 'print', 'cheat');
    expect(cheat).toMatchObject({ status: 'failed', passedCount: 0 });
    expect(cheat.cases[0]).toMatchObject({ expected: 'ok', actual: 'pwned' });

    // The cache holds what our solution printed, so the next student passes.
    stubVerdict({ syntaxError: null, cases: [{ user: program() }, { user: program() }] });
    const honest = await runLessonTests('user:2', 'python', 'print', 'print("ok")');
    expect(honest).toMatchObject({ status: 'passed', passedCount: 2 });
    expect(judgePayloads()).toHaveLength(1);
  });

  it("reuses our solution's output on every case but the load test, which always runs it", async () => {
    stubFiles({
      comparator: 'trimmed',
      structure: {},
      cases: [{ visible: true }, { generated: true, stdin: '1\n' }, { stdin: '9\n', load: true }],
    });
    stubVerdict({
      syntaxError: null,
      cases: [
        { user: program({ ms: 4 }), solution: program({ ms: 3 }) },
        { user: program({ stdout: '1\n', ms: 2 }), solution: program({ stdout: '1\n', ms: 1 }) },
        { user: program({ stdout: '9\n', ms: 40 }), solution: program({ stdout: '9\n', ms: 20 }) },
      ],
    });
    const first = await runLessonTests('user:1', 'python', 'cache-pass', 'code');
    expect(first).toMatchObject({ status: 'passed', runtimeMs: 40, referenceMs: 20 });
    expect(first.cases[0]).toMatchObject({ userMs: 4, solutionMs: 3 });
    // The cases before the load test in one run, then the load test on its own
    expect(judgePayloads().map((p) => p.cases)).toEqual([
      [{ visible: true }, { generated: true, stdin: '1\n' }],
      [{ stdin: '9\n', load: true }],
    ]);

    mockDockerExec.mockClear();
    stubVerdict({
      syntaxError: null,
      cases: [
        { user: program({ ms: 4 }) },
        { user: program({ stdout: '1\n', ms: 2 }) },
        { user: program({ stdout: '9\n', ms: 38 }), solution: program({ stdout: '9\n', ms: 21 }) },
      ],
    });
    const second = await runLessonTests('user:1', 'python', 'cache-pass', 'code');
    // The load test always runs our solution, timed for the student's.
    expect(judgePayloads().map((p) => p.cases)).toEqual([[{ stdin: '9\n', load: true }]]);
    expect(second.status).toBe('passed');
    expect(second.cases[0].solutionMs).toBeUndefined();
    expect(second).toMatchObject({ runtimeMs: 38, referenceMs: 21 });
  });

  it("runs our solution on the load test only once the student's program got through it", async () => {
    const spec = {
      comparator: 'trimmed',
      structure: {},
      cases: [{ visible: true }, { stdin: '9\n', load: true }],
    };
    stubFiles(spec);
    stubVerdict({
      syntaxError: null,
      cases: [{ user: program({ stdout: 'wrong\n' }), solution: program() }],
    });
    await runLessonTests('user:1', 'python', 'load-early', 'code');
    stubVerdict({
      syntaxError: null,
      cases: [{ user: program() }, { user: program({ timedOut: true, exit: -1 }) }],
    });
    const slow = await runLessonTests('user:1', 'python', 'load-early', 'code');
    expect(slow.cases[1]).toMatchObject({ load: true, error: 'timeout' });
    stubVerdict({
      syntaxError: null,
      cases: [{ user: program() }, { user: program({ exit: 1, stderr: 'MemoryError' }) }],
    });
    const crashed = await runLessonTests('user:1', 'python', 'load-early', 'code');
    expect(crashed.cases[1]).toMatchObject({ load: true, error: 'MemoryError' });
    // Only the first run's cases before the load test: never the load test itself.
    expect(judgePayloads().map((p) => p.cases)).toEqual([[{ visible: true }]]);
  });

  it('judges a cached case against the cached output', async () => {
    const spec = { comparator: 'exact', structure: {}, cases: [{ generated: true }] };
    stubFiles(spec);
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    await runLessonTests('user:1', 'python', 'cache-fail', 'code');

    stubVerdict({ syntaxError: null, cases: [{ user: program({ stdout: 'nope\n' }) }] });
    const res = await runLessonTests('user:1', 'python', 'cache-fail', 'code');
    expect(res.status).toBe('failed');
    expect(res.cases[0]).toMatchObject({ passed: false, generated: true, actual: 'nope' });
    expect(res.cases[0].expected).toBeUndefined();

    // A cached case still needs the student's run.
    stubVerdict({ syntaxError: null, cases: [{}] });
    await expect(runLessonTests('user:1', 'python', 'cache-fail', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
    expect(judgePayloads()).toHaveLength(1);
  });

  it('never caches a broken reference run or a nondeterministic lesson', async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ generated: true }] });
    stubVerdict({
      syntaxError: null,
      cases: [{ user: program(), solution: program({ exit: 1 }) }],
    });
    await expect(runLessonTests('user:1', 'python', 'cache-broken', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    await runLessonTests('user:1', 'python', 'cache-broken', 'code');
    expect(judgePayloads()).toHaveLength(2);

    stubFiles({ comparator: 'unordered', structure: {}, cases: [{}] });
    for (let run = 0; run < 2; run++) {
      stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
      await runLessonTests('user:1', 'python', 'cache-unordered', 'code');
    }
    expect(judgePayloads()).toHaveLength(4);
  });

  it('runs our solution one run at a time per language, the second finding the first one done', async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true }] });
    judgeDelayMs = 20;
    stubVerdict({ syntaxError: null, cases: [{ user: program() }], solutions: [program()] });
    stubVerdict({ syntaxError: null, cases: [{ user: program() }], solutions: [program()] });

    const runs = await Promise.all([
      runLessonTests('user:1', 'python', 'turns', 'code'),
      runLessonTests('user:2', 'python', 'turns', 'code'),
    ]);

    expect(runs.map((r) => r.status)).toEqual(['passed', 'passed']);
    expect(judgeMostBusy).toBe(1);
    expect(judgePayloads()).toHaveLength(1);
  });

  it('prepares our C solution on its own, with only the cases it runs', async () => {
    stubFiles({
      comparator: 'trimmed',
      structure: {},
      cases: [{ stdin: '2\n' }, { stdin: '3\n' }],
    });
    stubVerdict({
      syntaxError: null,
      cases: [
        { user: program(), solution: program() },
        { user: program(), solution: program() },
      ],
    });
    await runLessonTests('user:1', 'c', 'cache-c', 'mine');
    expect(mockPrepareC.mock.calls.map(([code, spec]) => [code, spec.cases])).toEqual([
      ['mine', [{ stdin: '2\n' }, { stdin: '3\n' }]],
      ['print("ok")\n', [{ stdin: '2\n' }, { stdin: '3\n' }]],
    ]);
    expect(judgePayloads()).toEqual([
      {
        pristineUser: 'print("ok")\n',
        cases: [
          { userSrc: 'print("ok")\n', stdin: '2\n' },
          { userSrc: 'print("ok")\n', stdin: '3\n' },
        ],
      },
    ]);

    stubVerdict({ syntaxError: null, cases: [{ user: program() }, { user: program() }] });
    const res = await runLessonTests('user:1', 'c', 'cache-c', 'mine');
    expect(res.status).toBe('passed');
    // Every case cached: the solution isn't even prepared again.
    expect(mockPrepareC).toHaveBeenCalledTimes(3);
  });

  it('404s when the course language has no judge runner', async () => {
    stubFiles();
    await expect(runLessonTests('user:1', 'linux', 'print', 'code')).rejects.toMatchObject({
      statusCode: 404,
    });
    expect(mockAcquire).not.toHaveBeenCalled();
  });

  it('dispatches c lessons to the c runner with a server-prepped payload', async () => {
    stubFiles(ONE_CASE);
    mockPrepareC.mockResolvedValueOnce({
      syntaxError: null,
      structureFailures: [],
      cases: [{ userSrc: 'U', stdin: '' }],
    });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program(), solution: program() }],
    });

    const res = await runLessonTests('user:1', 'c', 'variables-int', 'code');
    expect(res.status).toBe('passed');
    expect(
      mockReadFileSync.mock.calls.some((c) => String(c[0]).endsWith('lesson-tests.runner.c.py')),
    ).toBe(true);
    // The C runner gets pre-injected sources, not the raw code + spec.
    expect(studentPayload()).toEqual({
      pristineUser: 'code',
      cases: [{ userSrc: 'U', stdin: '' }],
    });
  });

  it('short-circuits a c syntax error before touching a container', async () => {
    stubFiles({ ...SPEC, comparator: 'masked' });
    mockPrepareC.mockResolvedValue({
      syntaxError: 'line 1: syntax error',
      structureFailures: [],
      cases: [],
    });
    const res = await runLessonTests('user:1', 'c', 'variables-int', 'int x =');
    expect(res.status).toBe('failed');
    expect(res.syntaxError).toContain('syntax error');
    expect(res.comparator).toBe('masked');
    expect(mockAcquire).not.toHaveBeenCalled();
  });

  it('merges c structure failures from the server prep, not the runner', async () => {
    stubFiles(ONE_CASE);
    mockPrepareC.mockResolvedValueOnce({
      syntaxError: null,
      structureFailures: [{ type: 'require', rule: { kind: 'variable', name: 'age' } }],
      cases: [{ userSrc: 'U', stdin: '' }],
    });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program(), solution: program() }],
    });
    const res = await runLessonTests('user:1', 'c', 'variables-int', 'code');
    expect(res.status).toBe('failed');
    expect(res.structureFailures).toEqual([
      { type: 'require', rule: { kind: 'variable', name: 'age' } },
    ]);
  });

  it('409s when the owner already has a run in progress', async () => {
    stubFiles();
    mockAcquire.mockRejectedValue(new Error('A run is already in progress'));
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 409,
    });
  });

  it('500s when the solution markdown has no fenced block', async () => {
    mockExistsSync.mockImplementation(noHarness);
    mockReadFileSync.mockImplementation((file: string) => {
      if (file.endsWith('-tests.json')) return JSON.stringify(SPEC);
      if (file.endsWith('-solution.md')) return 'no fence in here';
      return '# runner';
    });
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
  });

  it("falls back to a generic 'error' label when a crashed case has no stderr", async () => {
    stubFiles({ comparator: 'trimmed', structure: {}, cases: [{ visible: true }] });
    stubVerdict({
      syntaxError: null,
      structureFailures: [],
      cases: [{ user: program({ exit: 1, stderr: '' }), solution: program() }],
    });
    const res = await runLessonTests('user:1', 'python', 'print', 'code');
    expect(res.cases[0]).toMatchObject({ passed: false, error: 'error' });
  });

  it('500s when acquiring a runner fails for an unexpected reason', async () => {
    stubFiles();
    mockAcquire.mockRejectedValue(new Error('docker daemon down'));
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
  });

  it('drops the container when the runner itself fails', async () => {
    stubFiles();
    mockDockerExec.mockRejectedValue(new Error('exec blew up'));
    await expect(runLessonTests('user:1', 'python', 'print', 'code')).rejects.toMatchObject({
      statusCode: 500,
    });
    expect(mockDestroy).toHaveBeenCalledWith('user:1', STUDENT);
    expect(mockRelease).not.toHaveBeenCalled();
  });
});

describe('runLessonTests on a challenge with a hidden part', () => {
  const ro = `${path.sep}ro${path.sep}`;
  const PY_HARNESS = {
    en: '```py\n{{code: max_depth}}\n\nprint(max_depth(None))\n```\n',
    ro: '```py\n{{code: adancime_maxima}}\n\nprint(adancime_maxima(None))\n```\n',
  };
  const C_HARNESS =
    '```c\n#include <stdio.h>\nstruct Node { int value; };\n#line 1 "main.c"\n{{code: max_depth}}\n' +
    'int main(void) { return max_depth(0); }\n```\n';

  // The trees and graphs set: one EN tests file, a solution and a hidden part
  // in each locale.
  function stubChallenge(harness: { en: string; ro: string }, solution: string) {
    mockExistsSync.mockImplementation(
      (file: string) => !(file.includes(ro) && file.endsWith('-tests.json')),
    );
    mockReadFileSync.mockImplementation((file: string) => {
      if (file.endsWith('-tests.json')) return JSON.stringify(ONE_CASE);
      if (file.endsWith('-harness.md')) return file.includes(ro) ? harness.ro : harness.en;
      if (file.endsWith('-solution.md')) return solution;
      return '# runner';
    });
  }

  const passing = () =>
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });

  it('runs the student function and the solution inside the hidden part', async () => {
    stubChallenge(PY_HARNESS, '```py\ndef max_depth(root):\n    return 0\n```\n');
    passing();

    await runLessonTests(
      'user:1',
      'algo-trees-graphs',
      'max-depth',
      'def max_depth(root):\n    return 1\n',
      'en',
      'python',
    );

    expect(studentPayload().userCode).toBe(
      'def max_depth(root):\n    return 1\n\nprint(max_depth(None))\n',
    );
    expect(judgePayloads()[0].userCode).toBe(
      'def max_depth(root):\n    return 0\n\nprint(max_depth(None))\n',
    );
  });

  it("follows the names the student's code is written in, not the page's language", async () => {
    stubChallenge(PY_HARNESS, '```py\ndef max_depth(root):\n    return 0\n```\n');
    passing();
    await runLessonTests(
      'user:1',
      'algo-trees-graphs',
      'max-depth',
      'def adancime_maxima(radacina):\n    return 1\n',
      'en',
      'python',
    );
    expect(studentPayload().userCode).toContain('print(adancime_maxima(None))');

    passing();
    await runLessonTests(
      'user:1',
      'algo-trees-graphs',
      'max-depth',
      'def max_depth(root):\n    return 1\n',
      'ro',
      'python',
    );
    expect(studentPayload().userCode).toContain('print(max_depth(None))');
  });

  it('names the line of a C syntax error in the code the student sees', async () => {
    stubChallenge(
      { en: C_HARNESS, ro: C_HARNESS },
      '```c\nint max_depth(struct Node *r) { return 0; }\n```\n',
    );
    mockPrepareC.mockResolvedValue({
      syntaxError: 'line 5: syntax error near "x"',
      structureFailures: [],
      cases: [],
    });

    const res = await runLessonTests(
      'user:1',
      'algo-trees-graphs',
      'max-depth',
      'int max_depth(struct Node *r) {\n  x\n}\n',
      'en',
      'c',
    );

    expect(res.syntaxError).toBe('line 2: syntax error near "x"');
    expect(mockPrepareC.mock.calls[0][0]).toContain('#line 1 "main.c"\nint max_depth(');
    expect(mockAcquire).not.toHaveBeenCalled();
  });

  it("names the student's line in an error the runner reports", async () => {
    stubChallenge(
      { en: C_HARNESS, ro: C_HARNESS },
      '```c\nint max_depth(struct Node *r) { return 0; }\n```\n',
    );
    stubVerdict({ syntaxError: 'line 7: error', cases: [] });

    const res = await runLessonTests('user:1', 'algo-trees-graphs', 'max-depth', 'x', 'en', 'c');

    expect(res.syntaxError).toBe('line 4: error');
  });
});

describe('runProjectTests', () => {
  it('judges a Romanian page against the Romanian tests and reference, from ro/', async () => {
    stubFiles(ONE_CASE);
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    await runProjectTests('user:1', 'python', 'library-desk', 'print("ok")', undefined, null, 'ro');
    const read = mockReadFileSync.mock.calls.map((c) => String(c[0]));
    expect(read.some((f) => /projects\/python\/ro\/library-desk-tests\.json$/.test(f))).toBe(true);
    expect(read.some((f) => /projects\/python\/ro\/library-desk-solution\.md$/.test(f))).toBe(true);
  });

  it('judges a Romanian page in English while the project has no Romanian', async () => {
    // Taken out for this test only, and put back as it was
    const { PROJECTS_RO } = await import('@cyberstars/shared/projects-ro');
    const real = PROJECTS_RO['python/library-desk'];
    delete PROJECTS_RO['python/library-desk'];
    try {
      stubFiles(ONE_CASE);
      stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
      await runProjectTests(
        'user:1',
        'python',
        'library-desk',
        'print("ok")',
        undefined,
        null,
        'ro',
      );
      const read = mockReadFileSync.mock.calls.map((c) => String(c[0]));
      expect(read.some((f) => /projects\/python\/library-desk-tests\.json$/.test(f))).toBe(true);
      expect(read.some((f) => /\/ro\//.test(f))).toBe(false);
    } finally {
      PROJECTS_RO['python/library-desk'] = real;
    }
  });

  it.each([
    ['a project not in the catalog', 'python', 'nope'],
    ['a project of another language', 'java', 'library-desk'],
    ['a Linux project, which the terminal judges', 'linux', 'downloads-cleanup'],
  ])('404s for %s', async (_, language, slug) => {
    stubFiles();
    await expect(runProjectTests('user:1', language, slug, 'x')).rejects.toMatchObject({
      statusCode: 404,
    });
    expect(mockConverse).not.toHaveBeenCalled();
  });

  it('404s for a project whose tests file is missing', async () => {
    mockExistsSync.mockReturnValue(false);
    await expect(runProjectTests('user:1', 'python', 'library-desk', 'x')).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('judges the whole program against the reference, case by case, from its own folder', async () => {
    stubFiles(ONE_CASE);
    stubVerdict({ syntaxError: null, cases: [{ user: program(), solution: program() }] });
    const res = await runProjectTests('user:1', 'python', 'library-desk', 'print("ok")');
    expect(res.status).toBe('passed');
    const read = mockReadFileSync.mock.calls.map((c) => String(c[0]));
    expect(read.some((f) => /projects\/python\/library-desk-tests\.json$/.test(f))).toBe(true);
    expect(read.some((f) => /projects\/python\/library-desk-solution\.md$/.test(f))).toBe(true);
  });
});
