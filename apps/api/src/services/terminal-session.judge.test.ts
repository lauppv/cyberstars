import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// The terminal judge's turn with a session (`judgeSession`), with docker
// mocked: terminal-session.service.test.ts runs a real sandbox when the image
// is there.

const { dockerExec, killLeftovers, setup } = vi.hoisted(() => ({
  dockerExec: vi.fn(),
  killLeftovers: vi.fn(async () => {}),
  setup: { json: '' },
}));

vi.mock('@cyberstars-framework/sandbox/docker', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  dockerExec,
  killLeftovers,
}));
vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const patched = {
    ...actual,
    existsSync: (p: string) => (String(p).endsWith('-setup.json') ? true : actual.existsSync(p)),
    readFileSync: (p: string, ...rest: unknown[]) =>
      String(p).endsWith('-setup.json')
        ? setup.json
        : (actual.readFileSync as (...a: unknown[]) => unknown)(p, ...rest),
  };
  return { ...patched, default: patched };
});
vi.mock('./terminal-files.js', () => ({
  listFiles: vi.fn(async () => ({ kind: 'files', entries: [] })),
  readFile: vi.fn(async () => ({ kind: 'text', content: '', version: '1:1' })),
  writeFile: vi.fn(async () => ({ saved: true, version: '2:2' })),
}));

const { createSession, execCommand, judgeSession, readSessionFile, destroyAllSessions } =
  await import('./terminal-session.service.js');

let container = 0;
beforeEach(() => {
  vi.clearAllMocks();
  setup.json = JSON.stringify({ cwd: '/home/student', dirs: [], files: [], filePanel: true });
  dockerExec.mockImplementation(async (args: string[]) => {
    if (args[0] === 'run') return `container-${++container}`;
    // A setup program's pid
    if (args.join(' ').includes('mkfifo')) return '42:1234\n';
    if (args.includes('/tmp/.cwd') && args[1] !== '-i') return '/home/student';
    return '';
  });
});
afterEach(() => destroyAllSessions());

// The command's own exec, the one that runs what the student typed
const isCommand = (args: string[]) => args.includes('bash') && args.includes('-s');

describe('the judge’s turn with a session', () => {
  it('judges only the owner’s own session, someone else’s being "not found"', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    const judge = vi.fn(async () => 'verdict');
    for (const [id, owner] of [
      [sessionId, 'user:2'],
      ['no-such-session', 'user:1'],
    ]) {
      await expect(judgeSession(id, owner, judge)).rejects.toMatchObject({
        statusCode: 404,
        message: 'Session not found',
      });
    }
    expect(judge).not.toHaveBeenCalled();
    expect(await judgeSession(sessionId, 'user:1', judge)).toBe('verdict');
    expect(judge).toHaveBeenCalledWith(
      expect.objectContaining({
        containerId: expect.stringMatching(/^container-/),
        lesson: { courseKey: 'linux', lessonSlug: 'test', lang: 'en' },
      }),
    );
  });

  it('never runs beside a command: one running turns the check away', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    let finish: (out: string) => void = () => {};
    dockerExec.mockImplementationOnce(() => new Promise<string>((resolve) => (finish = resolve)));
    const running = execCommand(sessionId, 'sleep 1', 'user:1');
    await vi.waitFor(() =>
      expect(dockerExec.mock.calls.some(([args]) => isCommand(args))).toBe(true),
    );
    const judge = vi.fn(async () => 'verdict');
    await expect(judgeSession(sessionId, 'user:1', judge)).rejects.toMatchObject({
      statusCode: 409,
      message: 'A command is already running in this session',
    });
    expect(judge).not.toHaveBeenCalled();
    finish('');
    await running;
    expect(await judgeSession(sessionId, 'user:1', judge)).toBe('verdict');
  });

  it('holds the session while it judges: no command, read or save starts meanwhile', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    let done: () => void = () => {};
    const judging = judgeSession(
      sessionId,
      'user:1',
      () => new Promise<void>((resolve) => (done = resolve)),
    );
    await expect(execCommand(sessionId, 'ls', 'user:1')).rejects.toMatchObject({
      statusCode: 409,
      message: 'A command is already running in this session',
    });
    await expect(readSessionFile(sessionId, 'user:1', 'a.txt')).rejects.toMatchObject({
      statusCode: 409,
    });
    await expect(judgeSession(sessionId, 'user:1', async () => {})).rejects.toMatchObject({
      statusCode: 409,
    });
    expect(dockerExec.mock.calls.some(([args]) => isCommand(args))).toBe(false);
    done();
    await judging;
    // Once it is over, the session takes commands again
    await execCommand(sessionId, 'ls', 'user:1');
    expect(dockerExec.mock.calls.some(([args]) => isCommand(args))).toBe(true);
  });

  it('lets the session go when the judge fails', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    await expect(
      judgeSession(sessionId, 'user:1', async () => {
        throw new Error('boom');
      }),
    ).rejects.toThrow('boom');
    await execCommand(sessionId, 'ls', 'user:1');
  });

  it('stops what the student left running before the judge looks', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    dockerExec.mockClear();
    const judge = vi.fn(async () => {
      const stops = dockerExec.mock.calls.filter(([args]) => args.join(' ').includes('kill -9'));
      expect(stops).toHaveLength(1);
      expect(stops[0][0][1]).toMatch(/^container-/);
      // All at once, then it looks again and fails while something is left
      const script = stops[0][0].at(-1);
      expect(script).toContain('kill -9 -1');
      expect(script).toMatch(/\[ -z "\$left" \] && exit 0;.*exit 1$/);
    });
    await judgeSession(sessionId, 'user:1', judge);
    expect(judge).toHaveBeenCalledOnce();
  });

  it('turns the check away when the stop may not have finished', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    const answer = dockerExec.getMockImplementation()!;
    dockerExec.mockImplementation(async (args: string[]) => {
      if (args.join(' ').includes('kill -9')) throw new Error('timed out');
      return answer(args);
    });
    const judge = vi.fn(async () => 'verdict');
    await expect(judgeSession(sessionId, 'user:1', judge)).rejects.toMatchObject({
      statusCode: 500,
    });
    expect(judge).not.toHaveBeenCalled();
    // The session is free again for the next command or check
    dockerExec.mockImplementation(answer);
    expect(await judgeSession(sessionId, 'user:1', judge)).toBe('verdict');
  });

  it('spares the lesson’s own programs, as after a command', async () => {
    setup.json = JSON.stringify({
      cwd: '/home/student',
      dirs: [],
      files: [],
      processes: [{ cmd: 'reactor-monitor --watch' }],
    });
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    killLeftovers.mockClear();
    dockerExec.mockClear();
    const judge = vi.fn(async () => {
      const stops = dockerExec.mock.calls.filter(([args]) => args.join(' ').includes('kill -9'));
      expect(stops).toHaveLength(1);
      // Every process of the student's but the setup's program (pid 42,
      // started at 1234)
      expect(stops[0][0].join(' ')).toContain('" 42:1234 "');
    });
    await judgeSession(sessionId, 'user:1', judge);
    expect(judge).toHaveBeenCalledOnce();
    expect(killLeftovers).not.toHaveBeenCalled();
  });
});
