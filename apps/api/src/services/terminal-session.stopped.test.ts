import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// What a student gets of a command that didn't run to its end (#886), with
// docker mocked: terminal-session.service.test.ts runs a real sandbox when the
// image is there.

const { dockerExec, dockerOutcome } = vi.hoisted(() => ({
  dockerExec: vi.fn(),
  dockerOutcome: vi.fn(),
}));
vi.mock('@cyberstars-framework/sandbox/docker', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  dockerExec,
  dockerOutcome,
  killLeftovers: vi.fn(async () => {}),
}));

const { createSession, execCommand, getSessionView, destroyAllSessions } =
  await import('./terminal-session.service.js');

const CWD = '/home/student';

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, 'error').mockImplementation(() => {});
  dockerExec.mockImplementation(async (args: string[]) => (args[0] === 'run' ? 'c0ffee' : CWD));
});
afterEach(async () => {
  await destroyAllSessions();
  vi.restoreAllMocks();
});

// Runs one command that ends as `outcome` says, in a session of its own
async function run(outcome: object) {
  const { sessionId } = await createSession('linux', 'no-such-lesson-xyz', 'user:1');
  dockerOutcome.mockResolvedValueOnce({ stdout: '', stderr: '', ...outcome });
  const result = await execCommand(sessionId, 'a command', 'user:1');
  return { result, printed: getSessionView(sessionId, 'user:1')!.printed };
}

describe('a command that did not run to its end', () => {
  it('keeps what it printed before the time limit, and says it was stopped', async () => {
    const { result, printed } = await run({ stdout: 'hi\n', status: 124 });
    expect(result).toEqual({ output: 'hi', cwd: CWD, stopped: 'time' });
    // It counts as one that didn't run to its end for the checks
    expect(printed).toEqual([null]);
  });

  it('is stopped the same way when it ignores the polite stop', async () => {
    const { result } = await run({ stdout: 'hi\n', status: null, stopped: 'time' });
    expect(result).toEqual({ output: 'hi', cwd: CWD, stopped: 'time' });
  });

  it('keeps the start of an output past the limit, and says it was cut', async () => {
    const { result, printed } = await run({ stdout: 'y\ny\n', status: null, stopped: 'output' });
    expect(result).toEqual({ output: 'y\ny', cwd: CWD, stopped: 'output' });
    expect(printed).toEqual([null]);
  });

  it('sends only the start of an output past the limit, so the page can draw it', async () => {
    const stdout = 'y\n'.repeat(512 * 1024);
    const { result } = await run({ stdout, status: null, stopped: 'output' });
    expect(result.stopped).toBe('output');
    expect(result.output).toBe(stdout.slice(0, 32 * 1024).trimEnd());
  });

  it('shows only what a shell that ended by itself printed', async () => {
    const { result } = await run({ stdout: 'a\n', status: 1 });
    expect(result).toEqual({ output: 'a', cwd: CWD });
  });

  it('says its shell was killed, as when the sandbox runs out of memory', async () => {
    const { result, printed } = await run({ stdout: 'before\n', status: 137 });
    expect(result).toEqual({ output: 'before', cwd: CWD, stopped: 'killed' });
    expect(printed).toEqual([null]);
  });

  it("shows bash's own words about a script it gave up on", async () => {
    const said = 'bash: line 5: syntax error: unexpected end of file';
    const { result } = await run({ stderr: said + '\n', status: 2 });
    expect(result).toEqual({ output: said, cwd: CWD });
  });

  it("keeps docker's words and the sandbox's id from the student", async () => {
    const gone = { stderr: 'Error response from daemon: No such container: c0ffee', status: 1 };
    expect((await run(gone)).result).toEqual({ output: '', cwd: CWD, stopped: 'failed' });
    expect(console.error).toHaveBeenCalledWith(expect.any(String), gone.stderr);

    const notStarted = {
      stdout: 'OCI runtime exec failed: exec failed: unable to start container process: ...\n',
      status: 126,
    };
    expect((await run(notStarted)).result).toEqual({ output: '', cwd: CWD, stopped: 'failed' });
    expect(console.error).toHaveBeenCalledWith(expect.any(String), notStarted.stdout.trimEnd());

    const { sessionId } = await createSession('linux', 'no-such-lesson-xyz', 'user:2');
    dockerOutcome.mockRejectedValueOnce(new Error('spawn docker ENOENT'));
    expect(await execCommand(sessionId, 'ls', 'user:2')).toEqual({
      output: '',
      cwd: CWD,
      stopped: 'failed',
    });
  });
});

it('gives a finished command its output, a first line with spaces too', async () => {
  const { result, printed } = await run({ stdout: '  3 a.txt\n', status: 0 });
  expect(result).toEqual({ output: '  3 a.txt', cwd: CWD });
  expect(printed).toEqual(['  3 a.txt']);
});
