import { EventEmitter } from 'events';
import { PassThrough } from 'stream';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const { mockSpawn, mockExecFile } = vi.hoisted(() => ({
  mockSpawn: vi.fn(),
  mockExecFile: vi.fn(),
}));
vi.mock('child_process', async (importOriginal) => {
  const actual = await importOriginal<typeof import('child_process')>();
  const patched = {
    ...actual,
    spawn: (...args: unknown[]) => mockSpawn(...args),
    execFile: (...args: unknown[]) => mockExecFile(...args),
  };
  return { ...patched, default: patched };
});

const {
  dockerExec,
  dockerOutcome,
  dockerConverse,
  killLeftovers,
  cleanAfterRun,
  removeStraySandboxes,
} = await import('./docker.js');

type ExecCallback = (err: Error | null, stdout: string, stderr: string) => void;

describe('dockerExec', () => {
  it('resolves trimmed stdout and pipes stdin in', async () => {
    const stdin = new PassThrough();
    const written: string[] = [];
    stdin.on('data', (chunk: Buffer) => written.push(chunk.toString()));
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        setImmediate(() => cb(null, ' out \n', ''));
        return { stdin };
      },
    );
    await expect(dockerExec(['exec', 'cid', 'cat'], 1000, 'payload')).resolves.toBe('out');
    expect(written.join('')).toBe('payload');
  });

  it('rejects with stderr, or the error message when stderr is empty', async () => {
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        cb(new Error('exit 1'), '', 'no such container');
        return {};
      },
    );
    await expect(dockerExec(['x'])).rejects.toThrow('no such container');
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        cb(new Error('exit 1'), '', '');
        return {};
      },
    );
    await expect(dockerExec(['x'])).rejects.toThrow('exit 1');
  });

  it('rejects, not crashes, when the process ends before reading its stdin', async () => {
    const stdin = new EventEmitter() as EventEmitter & { end: () => void };
    stdin.end = () => {
      // Writing to a process already gone fails as the real pipe does
      setImmediate(() => stdin.emit('error', new Error('write EPIPE')));
    };
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        setTimeout(() => cb(new Error('exit 1'), '', 'no such container'), 5);
        return { stdin };
      },
    );
    await expect(dockerExec(['exec', '-i', 'gone', 'cat'], 1000, 'payload')).rejects.toThrow(
      'no such container',
    );
  });
});

describe('dockerOutcome', () => {
  // Ends the next docker call as execFile would
  function end(err: object | null, stdout = '', stderr = '', killed = false) {
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        const failed = err && Object.assign(new Error('Command failed: docker'), err);
        setImmediate(() => cb(failed, stdout, stderr));
        return { killed };
      },
    );
  }

  it('gives back the output as it is and the status, a failed one too', async () => {
    end(null, '  3 a\n');
    await expect(dockerOutcome(['x'], 1000)).resolves.toEqual({
      stdout: '  3 a\n',
      stderr: '',
      status: 0,
    });
    end({ code: 2, killed: false }, 'a\n', 'b\n');
    await expect(dockerOutcome(['x'], 1000)).resolves.toEqual({
      stdout: 'a\n',
      stderr: 'b\n',
      status: 2,
    });
  });

  it('keeps what was printed until the time ran out', async () => {
    const late = { stdout: 'hi\n', status: null, stopped: 'time' };
    end({ code: null, killed: true, signal: 'SIGTERM' }, 'hi\n', '', true);
    await expect(dockerOutcome(['x'], 1000)).resolves.toMatchObject(late);
    // docker may end with 0 when it is stopped, which is no error to Node
    end(null, 'hi\n', '', true);
    await expect(dockerOutcome(['x'], 1000)).resolves.toMatchObject(late);
  });

  it('keeps the start of an output past the limit', async () => {
    end({ code: 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER' }, 'yyy', '', true);
    await expect(dockerOutcome(['x'], 1000)).resolves.toMatchObject({
      stdout: 'yyy',
      status: null,
      stopped: 'output',
    });
  });

  it('rejects only when docker could not be started', async () => {
    end({ code: 'ENOENT' });
    await expect(dockerOutcome(['x'], 1000)).rejects.toThrow('Command failed: docker');
  });
});

describe('removeStraySandboxes', () => {
  // Answers each docker call with the next stdout, recording the args
  function answer(...outputs: string[]) {
    const calls: string[][] = [];
    for (const out of outputs) {
      mockExecFile.mockImplementationOnce(
        (_cmd: string, args: string[], _opts: unknown, cb: ExecCallback) => {
          calls.push(args);
          cb(null, out, '');
          return {};
        },
      );
    }
    return calls;
  }

  it('removes every labelled sandbox an earlier run left behind', async () => {
    const calls = answer('aaa\nbbb\n', '');
    await expect(removeStraySandboxes('app.sandbox')).resolves.toBe(2);
    expect(calls).toEqual([
      ['ps', '-aq', '--filter', 'label=app.sandbox'],
      ['rm', '-f', 'aaa', 'bbb'],
    ]);
  });

  it('removes nothing when there is none', async () => {
    const calls = answer('');
    await expect(removeStraySandboxes('app.sandbox')).resolves.toBe(0);
    expect(calls).toHaveLength(1);
  });
});

describe('killLeftovers', () => {
  it('kills every process in the sandbox but its first, and never throws', async () => {
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        cb(null, '', '');
        return {};
      },
    );
    await killLeftovers('cid');
    expect(mockExecFile.mock.lastCall?.[1]).toEqual(['exec', 'cid', 'sh', '-c', 'kill -9 -1']);

    // A sandbox already gone has nothing left to stop
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        cb(new Error('exit 1'), '', 'No such container');
        return {};
      },
    );
    await expect(killLeftovers('gone')).resolves.toBeUndefined();
  });
});

describe('cleanAfterRun', () => {
  const answer = (err: Error | null, stdout: string) =>
    mockExecFile.mockImplementationOnce(
      (_cmd: string, _args: string[], _opts: unknown, cb: ExecCallback) => {
        cb(err, stdout, '');
        return {};
      },
    );

  it('kills what is left, then empties every folder a program can write to, names with a dot and locked folders too', async () => {
    answer(null, 'clean\n');
    await expect(cleanAfterRun('cid')).resolves.toBe(true);
    const args = mockExecFile.mock.lastCall?.[1] as string[];
    expect(args.slice(0, 4)).toEqual(['exec', 'cid', 'sh', '-c']);
    const steps = args[4].split('; ');
    expect(steps[0]).toBe('kill -9 -1 2>/dev/null');
    const folders = '/work /tmp /dev/shm /dev/mqueue';
    expect(steps[1]).toBe(`chmod -R u+rwx ${folders} 2>/dev/null`);
    expect(steps[2]).toBe(`find ${folders} -mindepth 1 -delete 2>/dev/null`);
    expect(steps[3]).toContain(`find ${folders} -mindepth 1 2>&1`);
    // System V shared memory, queues and semaphores are in no folder
    expect(steps[3]).toMatch(/\/proc\/sysvipc\/shm .*msg .*sem .*-eq 3 \] && echo clean$/);
  });

  it('leaves the folder it is told to keep, and still checks the rest', async () => {
    answer(null, 'clean\n');
    await expect(cleanAfterRun('cid', '/tmp/ours')).resolves.toBe(true);
    const steps = (mockExecFile.mock.lastCall?.[1] as string[])[4].split('; ');
    const left =
      "find /work /tmp /dev/shm /dev/mqueue -mindepth 1 ! -path '/tmp/ours' ! -path '/tmp/ours/*'";
    expect(steps[2]).toBe(`${left} -delete 2>/dev/null`);
    expect(steps[3]).toContain(`${left} 2>&1`);
  });

  it('is false unless the sandbox itself says it is clean', async () => {
    // Something couldn't be removed
    answer(null, '');
    await expect(cleanAfterRun('cid')).resolves.toBe(false);
    // The sandbox is gone
    answer(new Error('exit 1'), '');
    await expect(cleanAfterRun('gone')).resolves.toBe(false);
    // Out of time: the docker client ends with status 0 and nothing printed
    answer(null, '');
    await expect(cleanAfterRun('slow')).resolves.toBe(false);
  });
});

class FakeProcess extends EventEmitter {
  stdin = new PassThrough();
  stdout = new PassThrough();
  stderr = new PassThrough();
  written: string[] = [];
  kill = vi.fn((signal?: string) => {
    this.emit('close', null, signal);
    return true;
  });

  constructor() {
    super();
    this.stdin.on('data', (chunk: Buffer) => this.written.push(chunk.toString()));
  }

  exit(code: number) {
    this.emit('close', code);
  }
}

let proc: FakeProcess;
beforeEach(() => {
  proc = new FakeProcess();
  mockSpawn.mockReturnValue(proc);
});
afterEach(() => {
  vi.useRealTimers();
});

const tick = () => new Promise((resolve) => setImmediate(resolve));

describe('dockerConverse', () => {
  it('hands each stdout line to onLine and writes its replies back', async () => {
    const lines: string[] = [];
    const done = dockerConverse(['exec', '-i', 'cid', 'run'], 1000, (line) => {
      lines.push(line);
      return line === 'header' ? null : 'next';
    });
    expect(mockSpawn).toHaveBeenCalledWith('docker', ['exec', '-i', 'cid', 'run'], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    // Lines may arrive split across chunks, several per chunk, with blanks.
    proc.stdout.write('head');
    proc.stdout.write('er\ncase-1\n\ncase');
    proc.stdout.write('-2\n');
    await tick();
    proc.exit(0);

    await expect(done).resolves.toBeUndefined();
    expect(lines).toEqual(['header', 'case-1', 'case-2']);
    expect(proc.written.join('')).toBe('next\nnext\n');
  });

  it('rejects with stderr on a non-zero exit', async () => {
    const done = dockerConverse(['x'], 1000, () => null);
    proc.stderr.write('boom');
    await tick();
    proc.exit(1);
    await expect(done).rejects.toThrow('boom');
  });

  it('rejects with the exit code when stderr is empty', async () => {
    const done = dockerConverse(['x'], 1000, () => null);
    proc.exit(137);
    await expect(done).rejects.toThrow('exited with code 137');
  });

  it('kills the process and rejects with what onLine throws', async () => {
    const done = dockerConverse(['x'], 1000, () => {
      throw new Error('bad line');
    });
    proc.stdout.write('{}\n');
    await expect(done).rejects.toThrow('bad line');
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
  });

  it('wraps a non-Error throw', async () => {
    const done = dockerConverse(['x'], 1000, () => {
      throw 'plain';
    });
    proc.stdout.write('{}\n');
    await expect(done).rejects.toThrow('plain');
  });

  it('kills the process when it outlives the timeout', async () => {
    vi.useFakeTimers();
    const done = dockerConverse(['x'], 50, () => null);
    vi.advanceTimersByTime(60);
    await expect(done).rejects.toThrow('timed out');
    expect(proc.kill).toHaveBeenCalledWith('SIGKILL');
  });

  it('kills the process on an over-long line', async () => {
    const done = dockerConverse(['x'], 1000, () => null);
    proc.stdout.write('x'.repeat(4 * 1024 * 1024 + 1));
    await expect(done).rejects.toThrow('output line too long');
  });

  it('rejects when docker cannot be spawned, and ignores a reply to a dead process', async () => {
    const done = dockerConverse(['x'], 1000, () => null);
    proc.stdin.emit('error', new Error('EPIPE'));
    proc.emit('error', new Error('spawn docker ENOENT'));
    await expect(done).rejects.toThrow('ENOENT');
  });
});
