import { describe, it, expect, vi, afterEach } from 'vitest';
import { execSync } from 'child_process';
import type { TerminalScriptCase } from '@cyberstars/shared/terminal';

// A `script` check's cases run in a real sandbox, when the Linux image is
// there; terminal-tests.service.test.ts judges what they give back

// No lesson setup: the session starts with an empty home folder
vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const patched = {
    ...actual,
    existsSync: (p: string) => (String(p).endsWith('-setup.json') ? false : actual.existsSync(p)),
  };
  return { ...patched, default: patched };
});

const { createSession, destroySession, execCommand, judgeSession } =
  await import('./terminal-session.service.js');
const { runScripts } = await import('./terminal-script.service.js');

function dockerAvailable(): boolean {
  try {
    execSync('docker image inspect cyberstars-linux-sandbox', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}
const itDocker = dockerAvailable() ? it : it.skip;

const OWNER = 'user:711';
const sessions: string[] = [];
afterEach(async () => {
  for (const id of sessions.splice(0)) await destroySession(id, OWNER);
});

// A session whose home folder holds the student's script at tools/run.sh
async function sessionWith(script: string): Promise<string> {
  const { sessionId } = await createSession('linux', 'test', OWNER);
  sessions.push(sessionId);
  const b64 = Buffer.from(script).toString('base64');
  await execCommand(sessionId, `mkdir tools && echo ${b64} | base64 -d > tools/run.sh`, OWNER);
  return sessionId;
}

function run(sessionId: string, cases: TerminalScriptCase[], budgetMs = 12_000) {
  return judgeSession(sessionId, OWNER, (view) =>
    runScripts(view, [{ path: 'tools/run.sh', cases }], budgetMs),
  ).then((runs) => runs[0]);
}

// What the sandbox's /tmp holds of the cases' folders
async function caseFolders(sessionId: string): Promise<string> {
  const { output } = await execCommand(sessionId, 'ls -a /tmp | grep -c "^.case-" || true', OWNER);
  return output.trim();
}

describe('a script check’s cases, in a real sandbox', () => {
  itDocker(
    'runs the script in its case’s folder with its files, arguments and input',
    async () => {
      const id = await sessionWith(
        [
          'echo "args: $*"',
          'echo "here: $(ls -R "$1" | tr "\\n" " ")"',
          'grep -rl password "$1" | sort',
          'read -r line; echo "read: $line"',
          'echo "to stderr" >&2',
          'exit 3',
        ].join('\n'),
      );
      const runs = await run(id, [
        {
          name: 'keys',
          files: [
            { path: 'data/a.conf', content: 'port=80\n' },
            { path: 'data/deep/b.conf', content: 'password=x\n' },
          ],
          args: ['data', 'two words'],
          stdin: 'hello there\n',
          expected: '',
        },
      ]);
      expect(runs).toEqual([
        {
          stdout:
            'args: data two words\n' +
            'here: data: a.conf deep  data/deep: b.conf \n' +
            'data/deep/b.conf\n' +
            'read: hello there\n',
          status: 3,
        },
      ]);
      expect(await caseFolders(id)).toBe('0');
    },
    20_000,
  );

  itDocker(
    'gives each case its own folder, gone once it ran',
    async () => {
      const id = await sessionWith('ls; chmod 000 secret; mkdir locked; chmod 000 locked');
      const runs = await run(id, [
        { name: 'one', files: [{ path: 'secret', content: 'a' }], expected: '' },
        { name: 'two', files: [{ path: 'other', content: 'b' }], expected: '' },
      ]);
      expect(runs.map((r) => r?.stdout)).toEqual(['secret\n', 'other\n']);
      expect(await caseFolders(id)).toBe('0');
    },
    20_000,
  );

  itDocker(
    'stops a script that never ends, and what it left running, so the session works after',
    async () => {
      const id = await sessionWith('sleep 300 & while :; do :; done');
      const started = Date.now();
      const runs = await run(id, [{ name: 'forever', expected: '' }]);
      expect(runs).toEqual([null]);
      expect(Date.now() - started).toBeLessThan(9_000);
      const { output } = await execCommand(id, 'pgrep -f "sleep 300" | wc -l', OWNER);
      expect(output.trim()).toBe('0');
      expect(await caseFolders(id)).toBe('0');
    },
    30_000,
  );

  itDocker(
    'does not wait on a job the script left running',
    async () => {
      const id = await sessionWith('echo hi; sleep 30 & setsid sleep 30 &');
      const started = Date.now();
      const runs = await run(id, [
        { name: 'one', expected: '' },
        { name: 'two', expected: '' },
        { name: 'three', expected: '' },
      ]);
      expect(runs).toEqual(Array(3).fill({ stdout: 'hi\n', status: 0 }));
      // Docker waits 2 s for an output a process still holds, at each case
      expect(Date.now() - started).toBeLessThan(3_000);
      expect(await caseFolders(id)).toBe('0');
    },
    20_000,
  );

  itDocker(
    'gives no answer, not an error, for a script that kills everything of the student’s',
    async () => {
      const id = await sessionWith('echo hi; kill -9 -1');
      expect(await run(id, [{ name: 'all', expected: '' }])).toEqual([null]);
      expect(await caseFolders(id)).toBe('0');
    },
    20_000,
  );

  itDocker(
    'starts no case once the check’s time is spent',
    async () => {
      const id = await sessionWith('while :; do :; done');
      const started = Date.now();
      const runs = await run(
        id,
        [
          { name: 'first', expected: '' },
          { name: 'second', expected: '' },
        ],
        3_000,
      );
      expect(runs).toEqual([null, null]);
      expect(Date.now() - started).toBeLessThan(6_000);
    },
    20_000,
  );

  itDocker(
    'gives no answer for output past a command’s limit',
    async () => {
      const id = await sessionWith('head -c 2000000 /dev/zero | tr "\\0" a');
      expect(await run(id, [{ name: 'flood', expected: '' }])).toEqual([null]);
      expect(await caseFolders(id)).toBe('0');
    },
    20_000,
  );

  itDocker(
    'fails every case of a script that isn’t there',
    async () => {
      const { sessionId } = await createSession('linux', 'test', OWNER);
      sessions.push(sessionId);
      const runs = await run(sessionId, [{ name: 'missing', expected: '' }]);
      expect(runs).toEqual([{ stdout: '', status: 127 }]);
    },
    20_000,
  );
});
