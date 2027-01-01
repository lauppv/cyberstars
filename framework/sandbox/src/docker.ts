import { execFile, spawn } from 'child_process';

// What a sandbox runs as its first process, while commands arrive via `docker
// exec`. Unlike `sleep infinity` the shell collects finished processes, so
// whatever a program leaves behind doesn't pile up against the pids limit
export const SANDBOX_KEEPALIVE = ['sh', '-c', 'while :; do sleep 3600; done'];

// One `docker` CLI call: buffers stdout (1MB cap), rejects with stderr on
// failure, and optionally pipes `stdin` into the process. Its stdout comes
// back trimmed at both ends.
export function dockerExec(args: string[], timeout = 10_000, stdin?: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const proc = execFile(
      'docker',
      args,
      { maxBuffer: 1024 * 1024, timeout },
      (err, stdout, stderr) => {
        if (err) reject(new Error(stderr || err.message));
        else resolve(stdout.trim());
      },
    );
    if (stdin != null) {
      // A process that ends before reading it all makes the write fail (EPIPE);
      // the callback above reports the outcome, and the error must not crash us
      proc.stdin?.on('error', () => {});
      proc.stdin?.end(stdin);
    }
  });
}

// One `docker` CLI call whose exit status is part of the answer: resolves
// with stdout, stderr and the status whatever the status is, and rejects only
// when docker couldn't be started, ran out of time, or stdout went past
// `maxBuffer` (the process is killed then).
export function dockerRun(
  args: string[],
  timeout: number,
  stdin = '',
  maxBuffer = 1024 * 1024,
): Promise<{ stdout: string; stderr: string; status: number }> {
  return new Promise((resolve, reject) => {
    const proc = execFile('docker', args, { maxBuffer, timeout }, (err, stdout, stderr) => {
      if (!err) resolve({ stdout, stderr, status: 0 });
      else if (typeof err.code === 'number' && !err.killed) {
        resolve({ stdout, stderr, status: err.code });
      } else reject(new Error(stderr || err.message));
    });
    proc.stdin?.on('error', () => {});
    proc.stdin?.end(stdin);
  });
}

// How a `docker` CLI call whose output is shown to someone ended. `stopped`
// says what cut it short, with what it printed until then in `stdout`: `time`
// is this call's own `timeout`, `output` stdout past `maxBuffer`. `status` is
// null for one that was stopped.
export interface DockerOutcome {
  stdout: string;
  stderr: string;
  status: number | null;
  stopped?: 'time' | 'output';
}

// As `dockerRun`, but a call stopped halfway is an answer too, with the output
// it had: it rejects only when docker couldn't be started.
export function dockerOutcome(
  args: string[],
  timeout: number,
  stdin = '',
  maxBuffer = 1024 * 1024,
): Promise<DockerOutcome> {
  return new Promise((resolve, reject) => {
    const proc = execFile('docker', args, { maxBuffer, timeout }, (err, stdout, stderr) => {
      // Node hands over the output up to the limit, and stops the process
      if ((err?.code as unknown) === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER') {
        resolve({ stdout, stderr, status: null, stopped: 'output' });
        // Asked of the process, not the error: docker ends with 0 when stopped
      } else if (proc.killed) resolve({ stdout, stderr, status: null, stopped: 'time' });
      else if (!err) resolve({ stdout, stderr, status: 0 });
      else if (typeof err.code === 'number') resolve({ stdout, stderr, status: err.code });
      else reject(err);
    });
    proc.stdin?.on('error', () => {});
    proc.stdin?.end(stdin);
  });
}

// Stops everything left running in a sandbox once a run or a command is over,
// like a program's own `&` children, so they can't keep the CPU busy while
// the sandbox sits idle. `kill -9 -1` reaches every process but PID 1 and the
// shell sending it. Best effort: a sandbox already gone has nothing to stop
export function killLeftovers(containerId: string): Promise<void> {
  return dockerExec(['exec', containerId, 'sh', '-c', 'kill -9 -1'], 5_000).then(
    () => {},
    () => {},
  );
}

// Empties /work, the folder a sandbox's programs run in, before the next one
// is written there. Names starting with a dot go too, which `rm -rf /work/*`
// left behind
export const EMPTY_WORK = 'find /work -mindepth 1 -delete';

// Every folder a program in a sandbox can write to, all kept in memory: the two
// pool.ts mounts, and the two Docker gives any container for shared memory and
// message queues, writable under --read-only too
const WRITABLE = '/work /tmp /dev/shm /dev/mqueue';

// Ends a run in a sandbox kept for the owner's next one: stops everything
// left running, as killLeftovers does, then empties the folders a program can
// write to, or what a run left there would be held in memory for as long as
// the sandbox sits idle. A folder the program locked (`chmod 000`) is opened
// first, or it couldn't be emptied. Resolves true only when nothing is known
// to be left: the script says so itself on its last line, so a sandbox already
// gone, a cleanup that ran out of time or a file that couldn't be removed is
// false, and the sandbox is then removed instead of kept. So is one where the
// program made System V shared memory, queues or semaphores, which outlive it
// outside any folder: /proc/sysvipc lists them, under a header line per file.
// `keep` is a folder left as it is, for a sandbox only the app's own programs
// run in
export function cleanAfterRun(containerId: string, keep?: string): Promise<boolean> {
  const left = `find ${WRITABLE} -mindepth 1${keep ? ` ! -path '${keep}' ! -path '${keep}/*'` : ''}`;
  const script =
    'kill -9 -1 2>/dev/null; ' +
    `chmod -R u+rwx ${WRITABLE} 2>/dev/null; ` +
    `${left} -delete 2>/dev/null; ` +
    `[ -z "$(${left} 2>&1 | head -n 1)" ] && ` +
    '[ "$(cat /proc/sysvipc/shm /proc/sysvipc/msg /proc/sysvipc/sem | wc -l)" -eq 3 ] && ' +
    'echo clean';
  return dockerExec(['exec', containerId, 'sh', '-c', script], 5_000).then(
    (stdout) => stdout === 'clean',
    () => false,
  );
}

// Removes the sandboxes carrying `label` that a previous run of the server
// left behind. A restart that kills the server before its shutdown is through
// leaves them running, and nothing tracks them any more: they hold memory
// forever. Run it once at start, before any sandbox of its own
export async function removeStraySandboxes(label: string): Promise<number> {
  const ids = (await dockerExec(['ps', '-aq', '--filter', `label=${label}`]))
    .split('\n')
    .filter(Boolean);
  if (ids.length) await dockerExec(['rm', '-f', ...ids], 30_000);
  return ids.length;
}

// A stdout line longer than this means the process is misbehaving (a judge
// runner's lines are capped program outputs), so it is killed.
const MAX_LINE = 4 * 1024 * 1024;

/**
 * Runs `docker <args>` as a line conversation: every stdout line goes to
 * `onLine`, and a string it returns is written back to the process's stdin as
 * one line (null writes nothing). Resolves when the process exits 0; rejects
 * on a non-zero exit, the timeout, an over-long line, or an `onLine` throw,
 * killing the process in the last three cases. Used with `docker exec -i`.
 */
export function dockerConverse(
  args: string[],
  timeout: number,
  onLine: (line: string) => string | null,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const proc = spawn('docker', args, { stdio: ['pipe', 'pipe', 'pipe'] });
    let settled = false;
    let pending = '';
    let stderr = '';

    const fail = (err: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      proc.kill('SIGKILL');
      reject(err);
    };
    const timer = setTimeout(() => fail(new Error('timed out')), timeout);

    // The process may exit while a reply is in flight (EPIPE); its exit code
    // decides the outcome, not the write.
    proc.stdin.on('error', () => {});
    proc.stdout.setEncoding('utf8');
    proc.stdout.on('data', (chunk: string) => {
      pending += chunk;
      let newline: number;
      while (!settled && (newline = pending.indexOf('\n')) !== -1) {
        const line = pending.slice(0, newline);
        pending = pending.slice(newline + 1);
        if (!line.trim()) continue;
        try {
          const reply = onLine(line);
          if (reply !== null) proc.stdin.write(`${reply}\n`);
        } catch (err) {
          fail(err instanceof Error ? err : new Error(String(err)));
        }
      }
      if (pending.length > MAX_LINE) fail(new Error('output line too long'));
    });
    proc.stderr.setEncoding('utf8');
    proc.stderr.on('data', (chunk: string) => {
      if (stderr.length < 64 * 1024) stderr += chunk;
    });
    proc.on('error', (err) => fail(err));
    proc.on('close', (code) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (code === 0) resolve();
      else reject(new Error(stderr.trim() || `exited with code ${code}`));
    });
  });
}
