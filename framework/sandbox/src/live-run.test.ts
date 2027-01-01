import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { EventEmitter } from 'node:events';
import { cRuntime, javaRuntime, pythonRuntime } from './languages/index.js';

const {
  spawnMock,
  execFileMock,
  acquireMock,
  releaseMock,
  destroyMock,
  acquireSlotMock,
  releaseSlotMock,
  isRunningMock,
} = vi.hoisted(() => ({
  spawnMock: vi.fn(),
  execFileMock: vi.fn(),
  acquireMock: vi.fn(),
  releaseMock: vi.fn(),
  destroyMock: vi.fn(),
  acquireSlotMock: vi.fn(),
  releaseSlotMock: vi.fn(),
  isRunningMock: vi.fn(),
}));

vi.mock('child_process', () => {
  const spawn = (...a: unknown[]) => spawnMock(...a);
  const execFile = (...a: unknown[]) => execFileMock(...a);
  return { spawn, execFile, default: { spawn, execFile } };
});

const { liveRun } = await import('./live-run.js');

// The pool and the line stand in for the real ones (pool.test.ts, slots.test.ts)
const LANGUAGES = { python: pythonRuntime, java: javaRuntime, c: cRuntime };
const runLive = liveRun({
  pool: {
    runtimeOf: (language: string) => LANGUAGES[language as keyof typeof LANGUAGES] ?? null,
    acquireForRun: (...a: unknown[]) => acquireMock(...a),
    releaseAfterRun: (...a: unknown[]) => releaseMock(...a),
    destroyOwner: (...a: unknown[]) => destroyMock(...a),
    isRunning: (...a: unknown[]) => isRunningMock(...a),
  },
  acquireSlot: (...a: unknown[]) => acquireSlotMock(...a),
});

// Minimal child_process stand-ins: only the surface the service touches. A
// stream's 'error' with no listener throws, as it would crash the server.
function fakeStdin() {
  return Object.assign(new EventEmitter(), { write: vi.fn(), end: vi.fn() });
}

class FakeProc extends EventEmitter {
  stdout = new EventEmitter();
  stderr = new EventEmitter();
  stdin = fakeStdin();
  kill = vi.fn();
  killed = false;
}

class FakeWs extends EventEmitter {
  OPEN = 1;
  readyState = 1;
  send = vi.fn();
  close = vi.fn();
}

function sent(ws: FakeWs) {
  return ws.send.mock.calls.map((c) => JSON.parse(c[0] as string));
}

beforeEach(() => {
  vi.clearAllMocks();
  acquireMock.mockResolvedValue('test-container');
  acquireSlotMock.mockResolvedValue(releaseSlotMock);
  isRunningMock.mockReturnValue(false);
  // Default: every docker exec (write source / compile / cleanup) succeeds,
  // and the cleanup after a run says the sandbox is clean.
  execFileMock.mockImplementation((...args: unknown[]) => {
    const cb = args[args.length - 1];
    if (typeof cb === 'function') {
      const script = String((args[1] as string[]).at(-1));
      (cb as (e: Error | null, o: string, s: string) => void)(
        null,
        script.includes('echo clean') ? 'clean\n' : '',
        '',
      );
    }
    return { stdin: fakeStdin() };
  });
});

afterEach(() => {
  vi.useRealTimers();
});

describe('liveRun', () => {
  it('refuses a language the pool does not run, taking no slot and no container', async () => {
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'cobol', 'user:cobol');

    expect(sent(ws)).toEqual([
      { type: 'stderr', data: 'Language not supported.\n' },
      { type: 'exit', code: 1 },
    ]);
    expect(acquireSlotMock).not.toHaveBeenCalled();
    expect(acquireMock).not.toHaveBeenCalled();
  });
  it('kills the run after exactly 20s, reports exit 124, and drops the container', async () => {
    vi.useFakeTimers();
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:1');

    vi.advanceTimersByTime(19_999);
    expect(proc.kill).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
    expect(destroyMock).toHaveBeenCalledWith('user:1');

    const messages = sent(ws);
    expect(messages.some((m) => m.type === 'stderr' && m.data.includes('20s'))).toBe(true);
    expect(messages.some((m) => m.type === 'exit' && m.code === 124)).toBe(true);
  });

  it('resets the 20s timer each time stdin is received', async () => {
    vi.useFakeTimers();
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'input()', 'python', 'user:2');

    vi.advanceTimersByTime(19_000);
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'hi\n' }));
    expect(proc.stdin.write).toHaveBeenCalledWith('hi\n');

    vi.advanceTimersByTime(19_000);
    expect(proc.kill).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1_000);
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
  });

  it('closes the program input on eof and writes nothing after it', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'input()', 'python', 'user:eof');

    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'a\n' }));
    ws.emit('message', JSON.stringify({ type: 'eof' }));
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'b\n' }));
    ws.emit('message', JSON.stringify({ type: 'eof' }));

    expect(proc.stdin.write).toHaveBeenCalledTimes(1);
    expect(proc.stdin.write).toHaveBeenCalledWith('a\n');
    expect(proc.stdin.end).toHaveBeenCalledTimes(1);
  });

  it('keeps input sent before the program starts and gives it once it runs', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    const running = runLive(ws, 'input()', 'python', 'user:early');
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'Lions 2-1 Tigers\n' }));
    ws.emit('message', JSON.stringify({ type: 'eof' }));
    expect(spawnMock).not.toHaveBeenCalled();
    await running;

    expect(proc.stdin.write).toHaveBeenCalledWith('Lions 2-1 Tigers\n');
    expect(proc.stdin.end).toHaveBeenCalledTimes(1);
  });

  it('outlives a program that ends with input it never read', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:epipe');
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'never read\n' }));
    // The pending write fails once the program is gone
    expect(() => proc.stdin.emit('error', new Error('write EPIPE'))).not.toThrow();
    proc.emit('close', 0);

    await vi.waitFor(() => expect(releaseMock).toHaveBeenCalledWith('user:epipe'));
    expect(sent(ws)).toContainEqual({ type: 'exit', code: 0 });
    expect(destroyMock).not.toHaveBeenCalled();
  });

  it('takes 1 MB of input, then stops the program past it', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'import time; time.sleep(60)', 'python', 'user:flood');
    const frame = 'x'.repeat(128 * 1024);
    for (let i = 0; i < 8; i++) ws.emit('message', JSON.stringify({ type: 'stdin', data: frame }));
    expect(proc.stdin.write).toHaveBeenCalledTimes(8);
    expect(proc.kill).not.toHaveBeenCalled();

    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'y' }));
    expect(proc.stdin.write).toHaveBeenCalledTimes(8);
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
    expect(destroyMock).toHaveBeenCalledWith('user:flood');
    expect(sent(ws)).toContainEqual({
      type: 'stderr',
      data: '\nInput limit exceeded, program stopped.\n',
    });
    expect(sent(ws)).toContainEqual({ type: 'exit', code: 124 });
  });

  it('ignores input that comes after the program ended, while the sandbox is cleaned', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();
    await runLive(ws, 'print(1)', 'python', 'user:late');

    let finishKill: (() => void) | undefined;
    execFileMock.mockImplementationOnce((_cmd: string, _args: string[], _opts, cb) => {
      finishKill = () =>
        (cb as (e: Error | null, o: string, s: string) => void)(null, 'clean\n', '');
      return { stdin: fakeStdin() };
    });
    proc.emit('close', 0);
    await vi.waitFor(() => expect(finishKill).toBeDefined());
    const frame = 'x'.repeat(128 * 1024);
    for (let i = 0; i < 9; i++) ws.emit('message', JSON.stringify({ type: 'stdin', data: frame }));
    expect(proc.stdin.write).not.toHaveBeenCalled();

    finishKill!();
    await vi.waitFor(() => expect(releaseMock).toHaveBeenCalledWith('user:late'));
    expect(destroyMock).not.toHaveBeenCalled();
    expect(sent(ws)).toContainEqual({ type: 'exit', code: 0 });
    expect(sent(ws).some((m) => m.code === 124)).toBe(false);
  });

  it('counts the input in bytes, as the program reads it', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'input()', 'python', 'user:bytes');
    // 'ă' is one character but two bytes: 512 Ki of them fill the 1 MB
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'ă'.repeat(512 * 1024) }));
    expect(proc.kill).not.toHaveBeenCalled();
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 'ă' }));
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
  });

  it('writes no input that is not text', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'input()', 'python', 'user:shape');
    ws.emit('message', JSON.stringify({ type: 'stdin', data: 5 }));
    ws.emit('message', JSON.stringify({ type: 'stdin', data: { a: 1 } }));

    expect(proc.stdin.write).not.toHaveBeenCalled();
  });

  it('releases the container for reuse on a normal exit', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:3');
    proc.emit('close', 0);

    await vi.waitFor(() => expect(releaseMock).toHaveBeenCalledWith('user:3'));
    expect(releaseSlotMock).toHaveBeenCalled();
    expect(destroyMock).not.toHaveBeenCalled();
    expect(sent(ws).some((m) => m.type === 'exit' && m.code === 0)).toBe(true);
  });

  it('stops what the program left running and empties its folders before the exit and the reuse', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();
    await runLive(ws, 'print(1)', 'python', 'user:bg');

    let finishCleanup: (() => void) | undefined;
    execFileMock.mockImplementationOnce((_cmd: string, args: string[], _opts, cb) => {
      expect(args.slice(0, 4)).toEqual(['exec', 'test-container', 'sh', '-c']);
      expect(args[4]).toMatch(
        /^kill -9 -1 .*find \/work \/tmp \/dev\/shm \/dev\/mqueue -mindepth 1 -delete/,
      );
      finishCleanup = () =>
        (cb as (e: Error | null, o: string, s: string) => void)(null, 'clean\n', '');
      return { stdin: fakeStdin() };
    });
    proc.emit('close', 0);
    await vi.waitFor(() => expect(finishCleanup).toBeDefined());
    expect(sent(ws).some((m) => m.type === 'exit')).toBe(false);
    expect(releaseMock).not.toHaveBeenCalled();

    finishCleanup!();
    await vi.waitFor(() => expect(releaseMock).toHaveBeenCalledWith('user:bg'));
    expect(sent(ws).some((m) => m.type === 'exit' && m.code === 0)).toBe(true);
    expect(destroyMock).not.toHaveBeenCalled();
  });

  it("drops a container that couldn't be emptied, and still tells the exit", async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();
    await runLive(ws, 'print(1)', 'python', 'user:full');

    // The cleanup ran, but something was left: it never says `clean`
    execFileMock.mockImplementationOnce((_cmd: string, _args: string[], _opts, cb) => {
      (cb as (e: Error | null, o: string, s: string) => void)(null, '', '');
      return { stdin: fakeStdin() };
    });
    proc.emit('close', 0);
    await vi.waitFor(() => expect(destroyMock).toHaveBeenCalledWith('user:full'));
    expect(releaseMock).not.toHaveBeenCalled();
    expect(releaseSlotMock).toHaveBeenCalled();
    expect(sent(ws).some((m) => m.type === 'exit' && m.code === 0)).toBe(true);
  });

  it('delivers every byte of a fast output burst, in order', async () => {
    vi.useFakeTimers();
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'print', 'python', 'user:burst');
    // ~49KB of output arriving within a single 50ms flush window.
    const lines = Array.from({ length: 10_000 }, (_, i) => `${i + 1}\n`);
    for (let i = 0; i < lines.length; i += 500) {
      proc.stdout.emit('data', Buffer.from(lines.slice(i, i + 500).join('')));
    }
    proc.emit('close', 0);

    const stdout = sent(ws)
      .filter((m) => m.type === 'stdout')
      .map((m) => m.data)
      .join('');
    expect(stdout).toBe(lines.join(''));
  });

  it('destroys the container when the page is closed mid-run', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'input()', 'python', 'user:4');
    ws.emit('close');

    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
    expect(destroyMock).toHaveBeenCalledWith('user:4');
    expect(releaseSlotMock).toHaveBeenCalled();
    expect(releaseMock).not.toHaveBeenCalled();
  });

  it('drops the container and starts nothing when the page closes during the compile', async () => {
    let finishCompile: (() => void) | undefined;
    let call = 0;
    execFileMock.mockImplementation((...args: unknown[]) => {
      const cb = args[args.length - 1] as (e: Error | null, o: string, s: string) => void;
      call += 1;
      if (call === 2)
        finishCompile = () => cb(null, '', ''); // compile still running
      else cb(null, '', ''); // write source
      return { stdin: fakeStdin() };
    });
    const ws = new FakeWs();

    const run = runLive(ws, 'class Main {}', 'java', 'user:8');
    await vi.waitFor(() => expect(finishCompile).toBeDefined());
    ws.readyState = 3;
    ws.emit('close');
    // The owner is freed at once, not when the compile or a 20s timeout ends.
    expect(destroyMock).toHaveBeenCalledWith('user:8');

    finishCompile!();
    await run;
    expect(spawnMock).not.toHaveBeenCalled();
    expect(releaseMock).not.toHaveBeenCalled();
    expect(destroyMock).toHaveBeenCalledTimes(1);
    expect(ws.send).not.toHaveBeenCalled();
  });

  it('drops the container when the page closes while it is still starting', async () => {
    let resolveAcquire: ((id: string) => void) | undefined;
    acquireMock.mockReturnValueOnce(new Promise((r) => (resolveAcquire = r)));
    const ws = new FakeWs();

    const run = runLive(ws, 'print(1)', 'python', 'user:9');
    await vi.waitFor(() => expect(acquireMock).toHaveBeenCalled());
    ws.readyState = 3;
    ws.emit('close');
    expect(destroyMock).toHaveBeenCalledWith('user:9');

    resolveAcquire!('test-container');
    await run;
    expect(execFileMock).not.toHaveBeenCalled();
    expect(spawnMock).not.toHaveBeenCalled();
  });

  it("leaves another run's container alone when its own acquire was refused", async () => {
    acquireMock.mockRejectedValueOnce(new Error('A run is already in progress'));
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:10');
    ws.emit('close');

    expect(destroyMock).not.toHaveBeenCalled();
  });

  it('reports an error and drops the container when the spawn fails', async () => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:err');
    proc.emit('error', new Error('spawn docker ENOENT'));

    expect(sent(ws).some((m) => m.type === 'stderr' && /Could not start/.test(m.data))).toBe(true);
    expect(sent(ws).some((m) => m.type === 'exit' && m.code === 1)).toBe(true);
    expect(destroyMock).toHaveBeenCalledWith('user:err');
    expect(releaseMock).not.toHaveBeenCalled();
  });

  it('tells the student the server is busy when no sandbox slot frees in time', async () => {
    acquireSlotMock.mockRejectedValueOnce(new Error('busy'));
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:busy');

    expect(acquireMock).not.toHaveBeenCalled();
    expect(sent(ws)).toEqual([
      { type: 'stderr', data: 'The server is busy right now, please try again in a moment.\n' },
      { type: 'busy' },
      { type: 'exit', code: 1 },
    ]);
  });

  it('tells the page when the run joins the line and when it gets its slot', async () => {
    acquireSlotMock.mockImplementationOnce(async (options: { onWait: () => void }) => {
      options.onWait();
      return releaseSlotMock;
    });
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:wait');

    expect(sent(ws).slice(0, 2)).toEqual([{ type: 'waiting' }, { type: 'slot' }]);
  });

  it('says nothing about a line to a run that got its slot at once', async () => {
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:fast');

    expect(sent(ws).some((m) => m.type === 'waiting' || m.type === 'slot')).toBe(false);
  });

  it("leaves the line, and the owner's container alone, when the page closes while waiting", async () => {
    let signal: AbortSignal | undefined;
    acquireSlotMock.mockImplementationOnce(
      ({ signal: s }: { signal: AbortSignal }) =>
        new Promise((_resolve, reject) => {
          signal = s;
          s.addEventListener('abort', () => reject(s.reason));
        }),
    );
    const ws = new FakeWs();

    const run = runLive(ws, 'print(1)', 'python', 'user:w');
    await vi.waitFor(() => expect(signal).toBeDefined());
    ws.readyState = 3;
    ws.emit('close');
    await run;

    expect(signal!.aborted).toBe(true);
    // Another run of theirs may be using the container right now
    expect(destroyMock).not.toHaveBeenCalled();
    expect(acquireMock).not.toHaveBeenCalled();
    expect(ws.send).not.toHaveBeenCalled();
  });

  it('can be stopped to make room only while its program runs', async () => {
    let stop: (() => boolean) | undefined;
    acquireSlotMock.mockImplementationOnce(async (options: { stop: () => boolean }) => {
      stop = options.stop;
      return releaseSlotMock;
    });
    let startContainer: ((id: string) => void) | undefined;
    acquireMock.mockReturnValueOnce(new Promise((r) => (startContainer = r)));
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    const run = runLive(ws, 'input()', 'python', 'user:room');
    await vi.waitFor(() => expect(startContainer).toBeDefined());
    // Still starting: it can't be stopped yet
    expect(stop!()).toBe(false);
    startContainer!('test-container');
    await run;

    expect(stop!()).toBe(true);
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
    expect(destroyMock).toHaveBeenCalledWith('user:room');
    expect(releaseSlotMock).toHaveBeenCalled();
    expect(sent(ws)).toEqual([
      {
        type: 'stderr',
        data: '\nProgram stopped to make room for others: the server is full right now. Run it again in a moment.\n',
      },
      { type: 'exit', code: 124 },
    ]);
    // Once stopped, there's nothing left to stop
    expect(stop!()).toBe(false);
  });

  it("isn't stopped to make room once its program has finished", async () => {
    let stop: (() => boolean) | undefined;
    acquireSlotMock.mockImplementationOnce(async (options: { stop: () => boolean }) => {
      stop = options.stop;
      return releaseSlotMock;
    });
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:done');
    proc.emit('close', 0);
    // Its slot frees up once the cleanup after it is done
    expect(stop!()).toBe(false);
    await vi.waitFor(() => expect(releaseMock).toHaveBeenCalledWith('user:done'));
    expect(destroyMock).not.toHaveBeenCalled();
  });

  it('refuses a second run of the owner at once, without joining the line', async () => {
    isRunningMock.mockReturnValueOnce(true);
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:two');

    expect(isRunningMock).toHaveBeenCalledWith('user:two');
    expect(acquireSlotMock).not.toHaveBeenCalled();
    expect(sent(ws)).toEqual([
      { type: 'stderr', data: 'A run is already in progress.\n' },
      { type: 'exit', code: 1 },
    ]);
    ws.emit('close');
    expect(destroyMock).not.toHaveBeenCalled();
  });

  it('tells a guest their network holds as many sandboxes as it may', async () => {
    const { AppError } = await import('@cyberstars-framework/server-kit/errors');
    acquireMock.mockRejectedValueOnce(
      new AppError(
        429,
        'Too many guest runs from your network right now. Try again in a minute, or sign in.',
      ),
    );
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'guest:g', '1.2.3.4');

    expect(acquireMock).toHaveBeenCalledWith('guest:g', 'python', '1.2.3.4');
    expect(sent(ws)).toEqual([
      {
        type: 'stderr',
        data: 'Too many guest runs from your network right now. Try again in a minute, or sign in.\n',
      },
      { type: 'exit', code: 1 },
    ]);
  });

  it('frees the slot when the container could not be had', async () => {
    acquireMock.mockRejectedValueOnce(new Error('docker daemon down'));
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:nod');

    expect(releaseSlotMock).toHaveBeenCalled();
  });

  it('reports a busy message and runs nothing when a run is already in progress', async () => {
    acquireMock.mockRejectedValueOnce(new Error('A run is already in progress'));
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:5');

    expect(spawnMock).not.toHaveBeenCalled();
    expect(sent(ws).some((m) => m.type === 'stderr' && /already in progress/.test(m.data))).toBe(
      true,
    );
    expect(sent(ws).some((m) => m.type === 'exit' && m.code === 1)).toBe(true);
    expect(destroyMock).not.toHaveBeenCalled();
    expect(releaseMock).not.toHaveBeenCalled();
  });

  it('reports a compile error and keeps the container', async () => {
    let call = 0;
    execFileMock.mockImplementation((...args: unknown[]) => {
      const cb = args[args.length - 1] as (e: Error | null, o: string, s: string) => void;
      call += 1;
      if (call === 2)
        cb(new Error('compile failed'), '', 'Main.java:1: error: bad'); // compile
      else cb(null, '', ''); // write source
      return { stdin: fakeStdin() };
    });
    const ws = new FakeWs();

    await runLive(ws, 'class Main {}', 'java', 'user:6');

    expect(spawnMock).not.toHaveBeenCalled();
    expect(sent(ws).some((m) => m.type === 'stderr' && /error/.test(m.data))).toBe(true);
    expect(releaseMock).toHaveBeenCalledWith('user:6');
    expect(destroyMock).not.toHaveBeenCalled();
  });

  it('drops the container if writing the source fails', async () => {
    execFileMock.mockImplementation((...args: unknown[]) => {
      const cb = args[args.length - 1] as (e: Error | null, o: string, s: string) => void;
      cb(new Error('write failed'), '', 'no space left'); // writeSource fails
      return { stdin: fakeStdin() };
    });
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:7');

    expect(spawnMock).not.toHaveBeenCalled();
    expect(destroyMock).toHaveBeenCalledWith('user:7');
  });

  it('reports a source write that a vanished container cut short, without crashing', async () => {
    execFileMock.mockImplementation((...args: unknown[]) => {
      const cb = args[args.length - 1] as (e: Error | null, o: string, s: string) => void;
      const stdin = fakeStdin();
      // The exec ends before it reads the code: the write fails, then the call
      setImmediate(() => {
        stdin.emit('error', new Error('write EPIPE'));
        cb(new Error('exit 1'), '', 'No such container');
      });
      return { stdin };
    });
    const ws = new FakeWs();

    await runLive(ws, 'print(1)', 'python', 'user:gone');

    expect(sent(ws)).toContainEqual({ type: 'stderr', data: 'Could not prepare the run.\n' });
    expect(destroyMock).toHaveBeenCalledWith('user:gone');
  });
});

describe('how long a run took', () => {
  const start = async (language = 'python') => {
    const proc = new FakeProc();
    spawnMock.mockReturnValue(proc);
    const ws = new FakeWs();
    const onTimes = vi.fn();
    await runLive(ws, 'x', language, 'user:times', undefined, onTimes);
    return { proc, ws, onTimes };
  };
  it('tells the wait, the compile and the run once the program ends', async () => {
    vi.useFakeTimers();
    acquireSlotMock.mockImplementation(async () => {
      await new Promise((r) => setTimeout(r, 300));
      return releaseSlotMock;
    });
    execFileMock.mockImplementation((...args: unknown[]) => {
      const cb = args[args.length - 1] as (e: Error | null, o: string, s: string) => void;
      const isCompile = String((args[1] as string[]).at(-1)).startsWith('javac');
      if (isCompile) setTimeout(() => cb(null, '', ''), 900);
      else cb(null, '', '');
      return { stdin: fakeStdin() };
    });
    const starting = start('java');
    await vi.advanceTimersByTimeAsync(1200);
    const { proc, ws, onTimes } = await starting;
    expect(onTimes).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(50);
    proc.emit('close', 0);
    await vi.advanceTimersByTimeAsync(0);
    ws.emit('close');
    expect(onTimes.mock.calls).toEqual([[{ waitMs: 300, compileMs: 900, runMs: 50 }]]);
  });

  it('has no compile time for Python', async () => {
    const { proc, onTimes } = await start();
    proc.emit('close', 0);
    expect(onTimes.mock.calls[0][0]).toMatchObject({ compileMs: null, runMs: expect.any(Number) });
  });

  it('has no run time for a program that took input or its end', async () => {
    for (const message of [{ type: 'stdin', data: 'Ana\n' }, { type: 'eof' }]) {
      const { proc, ws, onTimes } = await start();
      ws.emit('message', JSON.stringify(message));
      proc.emit('close', 0);
      expect(onTimes.mock.calls).toEqual([[expect.objectContaining({ runMs: null })]]);
    }
  });

  it('has no run time for a program the page stopped', async () => {
    const { ws, onTimes } = await start();
    ws.emit('close');
    expect(onTimes.mock.calls).toEqual([[expect.objectContaining({ runMs: null })]]);
  });

  it('has no run time for a program stopped to make room', async () => {
    const { onTimes } = await start();
    expect(acquireSlotMock.mock.calls[0][0].stop()).toBe(true);
    expect(onTimes.mock.calls).toEqual([[expect.objectContaining({ runMs: null })]]);
  });

  it('counts a program its time limit stopped for all of it', async () => {
    vi.useFakeTimers();
    const { onTimes } = await start();
    vi.advanceTimersByTime(20_000);
    expect(onTimes.mock.calls).toEqual([[expect.objectContaining({ runMs: 20_000 })]]);
  });

  it('tells the compile of a program that did not compile, and nothing when it never started', async () => {
    execFileMock.mockImplementation((...args: unknown[]) => {
      const cb = args[args.length - 1] as (e: Error | null, o: string, s: string) => void;
      const isCompile = String((args[1] as string[]).at(-1)).startsWith('javac');
      cb(isCompile ? new Error('no') : null, '', isCompile ? 'Main.java:1: error' : '');
      return { stdin: fakeStdin() };
    });
    const { onTimes } = await start('java');
    expect(onTimes.mock.calls).toEqual([
      [{ waitMs: expect.any(Number), compileMs: expect.any(Number), runMs: null }],
    ]);

    acquireSlotMock.mockRejectedValue(new Error('busy'));
    expect((await start()).onTimes).not.toHaveBeenCalled();
  });
});
