import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { execSync } from 'child_process';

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

// One Linux project, so the tests don't hang on the real catalog
vi.mock('@cyberstars/shared/projects', () => ({
  findProject: (language: string, slug: string) =>
    language === 'linux' && slug === 'tidy' ? { slug, language } : undefined,
}));
// Tidy is in Romanian too
vi.mock('@cyberstars/shared/projects-ro', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@cyberstars/shared/projects-ro')>();
  actual.PROJECTS_RO['linux/tidy'] = { title: 'Ordine', summary: '', steps: {} };
  return actual;
});

// The Git course has no lessons yet (#703), so its key isn't a course's yet
vi.mock('./paths.js', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./paths.js')>();
  return {
    ...actual,
    contentDir: (courseKey: string) =>
      courseKey === 'git' ? '/lessons/git' : actual.contentDir(courseKey),
  };
});

const mockRepo = vi.hoisted(() => ({
  findTerminal: vi.fn(),
  saveTerminal: vi.fn(),
  deleteTerminal: vi.fn(),
}));
vi.mock('../repositories/projects.repository.js', () => mockRepo);

const {
  loadSetup,
  loadProjectSetup,
  createSession,
  createProjectSession,
  execCommand,
  destroySession,
  getSessionView,
  activeCount,
  readSessionFile,
  saveSessionFile,
  tutorTerminalView,
} = await import('./terminal-session.service.js');
const { MAX_KEPT_FILES_BYTES, FILE_PANEL_LIMITS } = await import('@cyberstars/shared/terminal');

function dockerAvailable(): boolean {
  try {
    execSync('docker image inspect cyberstars-linux-sandbox', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

const hasDocker = dockerAvailable();
const itDocker = hasDocker ? it : it.skip;

const sessionsToClean: string[] = [];
afterEach(async () => {
  for (const id of sessionsToClean.splice(0)) {
    await destroySession(id);
  }
});

describe('loadSetup', () => {
  it('returns null when setup file does not exist', () => {
    mockExistsSync.mockReturnValue(false);
    expect(loadSetup('linux', 'nonexistent')).toBeNull();
  });

  it('returns parsed JSON when file exists', () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(
      JSON.stringify({ cwd: '/home/student/docs', dirs: [], files: [] }),
    );
    const setup = loadSetup('linux', 'test-lesson');
    expect(setup).toEqual({ cwd: '/home/student/docs', dirs: [], files: [] });
  });
});

describe('loadProjectSetup', () => {
  it('reads a Linux project’s files from beside its steps', () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify({ cwd: '/home/student', dirs: [], files: [] }));
    expect(loadProjectSetup('tidy')).toEqual({
      cwd: '/home/student',
      dirs: [],
      files: [],
    });
    expect(mockReadFileSync.mock.lastCall?.[0]).toMatch(/projects\/linux\/tidy-setup\.json$/);
    loadProjectSetup('tidy', 'ro');
    expect(mockReadFileSync.mock.lastCall?.[0]).toMatch(/projects\/linux\/ro\/tidy-setup\.json$/);
  });

  it('is a 404 for a slug that isn’t a Linux project, before any file is read', () => {
    mockExistsSync.mockClear();
    for (const slug of ['../lessons/linux/pwd', 'nope']) {
      expect(() => loadProjectSetup(slug)).toThrow(
        expect.objectContaining({ statusCode: 404, message: 'Project not found' }),
      );
    }
    expect(mockExistsSync).not.toHaveBeenCalled();
  });
});

describe('createSession', () => {
  itDocker('creates a session and returns session info', async () => {
    mockExistsSync.mockReturnValue(false);
    const info = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(info.sessionId);
    expect(info.sessionId).toBeDefined();
    expect(info.cwd).toBe('/home/student');
  });

  itDocker('remembers the lesson it was started for, in its language', async () => {
    mockExistsSync.mockReturnValue(false);
    const en = await createSession('linux', 'test', 'user:1');
    const ro = await createSession('linux', 'test', 'user:1', 'ro');
    sessionsToClean.push(en.sessionId, ro.sessionId);
    expect(getSessionView(en.sessionId, 'user:1')?.lesson).toEqual({
      courseKey: 'linux',
      lessonSlug: 'test',
      lang: 'en',
    });
    expect(getSessionView(ro.sessionId, 'user:1')?.lesson?.lang).toBe('ro');
  });
});

describe('execCommand', () => {
  it('throws for unknown session', async () => {
    await expect(execCommand('no-such-session', 'ls', 'user:1')).rejects.toThrow(
      'Session not found',
    );
  });

  itDocker('throws for command too long', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    await expect(execCommand(sessionId, 'x'.repeat(2001), 'user:1')).rejects.toThrow(
      'Command too long',
    );
  });

  itDocker('returns output and updated cwd', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);

    const result = await execCommand(sessionId, 'echo hello', 'user:1');
    expect(result.output).toContain('hello');
    expect(result.cwd).toBe('/home/student');
  });

  itDocker('tracks cwd across commands', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);

    await execCommand(sessionId, 'cd /tmp', 'user:1');
    const result = await execCommand(sessionId, 'pwd', 'user:1');
    expect(result.cwd).toBe('/tmp');
  });

  itDocker('stops what a command left running in the background', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);

    await execCommand(sessionId, 'sleep 299 &', 'user:1');
    const result = await execCommand(sessionId, 'ps -eo args=', 'user:1');
    expect(result.output).not.toContain('sleep 299');
    // Nothing is left behind as a zombie either
    const zombies = await execCommand(sessionId, 'ps -eo stat= | grep -c Z', 'user:1');
    expect(zombies.output.trim()).toBe('0');
  });

  itDocker('runs the setup’s programs and spares them, but not the leftovers', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(
      JSON.stringify({
        cwd: '/home/student',
        dirs: [],
        files: [],
        processes: [
          { cmd: '/usr/bin/reactor-monitor --port=7700', memoryMb: 8 },
          { cmd: '/usr/bin/nav-computer --frozen', stubborn: true },
        ],
      }),
    );
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);

    await execCommand(sessionId, 'sleep 299 &', 'user:1');
    const listed = await execCommand(sessionId, 'ps -eo args= --sort=-rss', 'user:1');
    expect(listed.output.split('\n')[0]).toBe('/usr/bin/reactor-monitor --port=7700');
    expect(listed.output).toContain('/usr/bin/nav-computer --frozen');
    expect(listed.output).not.toContain('sleep 299');
    // The student's own command shows as a plain shell, not wrapped in ours
    expect(listed.output).not.toContain('/tmp/.cwd');

    // The tools that go by a process's name find it by the program's name
    const named = await execCommand(sessionId, 'ps -eo comm=; pidof reactor-monitor', 'user:1');
    expect(named.output).toContain('nav-computer');
    expect(named.output).toMatch(/^\d+$/m);

    // What the student writes to a program's pipe never runs
    await execCommand(sessionId, "echo 'touch /tmp/ran' > /tmp/.program1/pipe", 'user:1');
    const ran = await execCommand(sessionId, 'ls /tmp/ran', 'user:1');
    expect(ran.output).toContain('No such file');

    // A stubborn one ignores a polite stop, but not a forced one, and stays stopped
    await execCommand(sessionId, 'pkill nav-computer', 'user:1');
    const asked = await execCommand(sessionId, 'ps -eo args=', 'user:1');
    expect(asked.output).toContain('/usr/bin/nav-computer --frozen');
    await execCommand(sessionId, 'kill -9 $(pgrep nav-computer)', 'user:1');
    const after = await execCommand(sessionId, 'ps -eo args=', 'user:1');
    expect(after.output).not.toContain('nav-computer');
    expect(after.output).toContain('reactor-monitor');
  });

  itDocker('lists the session’s commands in history', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);

    await execCommand(sessionId, "echo 'it''s me'", 'user:1');
    const result = await execCommand(sessionId, 'history', 'user:1');
    expect(result.output).toMatch(/1\s+echo 'it''s me'\n\s+2\s+history$/);
  });

  describe('what the shell knows, from one command to the next', () => {
    async function session(): Promise<(command: string) => Promise<string>> {
      mockExistsSync.mockReturnValue(false);
      const { sessionId } = await createSession('linux', 'test', 'user:1');
      sessionsToClean.push(sessionId);
      return async (command) => (await execCommand(sessionId, command, 'user:1')).output;
    }

    itDocker(
      'keeps variables, exported ones, aliases, functions and $?',
      async () => {
        const run = await session();
        expect(await run('echo "[$?]"')).toBe('[0]');
        await run('x=5');
        expect(await run('echo "[$x]"')).toBe('[5]');
        await run('export GREETING=hello');
        await run('printf \'#!/bin/bash\\necho "from a script: $GREETING"\\n\' > s.sh');
        expect(await run('bash s.sh')).toBe('from a script: hello');
        // Not exported, so a script doesn't see it
        expect(await run('bash -c \'echo "[$x]"\'')).toBe('[]');
        await run("alias ll='ls -d'");
        expect(await run('ll /etc')).toBe('/etc');
        await run('greet() { echo "hi $1"; }');
        expect(await run('greet Ana')).toBe('hi Ana');
        await run('ls nothere');
        expect(await run('echo "status: $?"')).toBe('status: 2');
        expect(await run('echo "status: $?"')).toBe('status: 0');
        // Arrays, numbers and values over several lines come back as they were
        await run('declare -a list=(a "b c"); declare -i n=4; text=$\'one\\ntwo\'');
        expect(await run('echo "${list[1]} $((n + 1))"; echo "$text"')).toBe('b c 5\none\ntwo');
        // An exported function too
        await run('shout() { echo HEY; }; export -f shout');
        expect(await run('bash -c shout')).toBe('HEY');
        // Taken away, it stays away
        await run('unset x; unalias ll; unset -f greet');
        expect(await run('echo "[$x]"; type ll greet 2>&1 | grep -c "not found"')).toBe('[]\n2');
        // `cd -` goes back to the folder before
        await run('cd /etc');
        await run('cd /tmp');
        expect(await run('cd - >/dev/null; pwd')).toBe('/etc');
      },
      60_000,
    );

    itDocker(
      'starts no command with an error it didn’t cause',
      async () => {
        const run = await session();
        await run('x=1; readonly y=2; export Z=3');
        expect(await run('echo ok')).toBe('ok');
        expect(await run('echo "$y $Z"')).toBe('2 3');
        // The student's own cd, pwd and echo don't change ours
        await run('cd() { builtin cd "$@" && echo moved; }');
        await run("alias pwd='echo nowhere'; alias echo='echo X'");
        expect(await run('cd /etc')).toBe('moved');
        expect(await run('builtin pwd')).toBe('/etc');
        await run('unset -f cd; unalias pwd echo');
        // Shell options don't carry on, nor break what follows in the same command
        expect(await run('set -x; true')).toBe('+ true');
        await run('set -C; echo kept > ~/f; false');
        expect(await run('echo "$? $x"; cat ~/f')).toBe('1 1\nkept');
        // A command reading its input gets none, and doesn't eat what follows
        expect(await run('read -r line; echo "[$line]"; cat')).toBe('[]');
        // A closing & and a comment are the student's
        expect(await run('sleep 1 &')).toBe('');
        expect(await run('echo hi # a comment')).toBe('hi');
        expect(await run('echo hi \\')).toBe('hi');
        // Nor a shell in POSIX mode
        await run('set -o posix; x=7');
        expect(await run('echo "$x"')).toBe('7');
      },
      60_000,
    );

    itDocker(
      'keeps the state when the shell ends early, and says exit for an exit',
      async () => {
        const run = await session();
        expect(await run('x=1; echo before; exit')).toBe('before\nexit');
        expect(await run('echo "$? $x"; pwd')).toBe('0 1\n/home/student');
        expect(await run('cd /etc; y=2; exit 3')).toBe('exit');
        expect(await run('echo "$? $y"; pwd')).toBe('3 2\n/etc');
        await run('quit() { z=3; exit 4; }');
        expect(await run('quit')).toBe('exit');
        expect(await run('echo "$? $z"')).toBe('4 3');
        // A fatal error says only what it is
        expect(await run('readonly r=1; r=2; echo never')).toMatch(
          /^bash: line \d+: r: readonly variable$/,
        );
        expect(await run('echo "$? $r"')).toBe('1 1');
        expect(await run('set -e; w=5; false; echo never')).toBe('');
        expect(await run('echo "$? $w"')).toBe('1 5');
        // A subshell's exit is the student's own
        expect(await run('(exit 2); echo "$?"; v=$(exit 4); echo "$?"')).toBe('2\n4');
        // A trap of the student's own isn't run at a command's normal end...
        expect(await run("trap 'echo bye' EXIT; v=6")).toBe('');
        expect(await run('echo "$v"')).toBe('6');
        // ...and replaces ours when the command ends early
        expect(await run("trap 'echo bye' EXIT; u=7; exit")).toBe('bye');
        expect(await run('echo "[$u] $v"')).toBe('[] 6');
      },
      60_000,
    );

    itDocker(
      'leaves the state as it was when it grows past its limit',
      async () => {
        const run = await session();
        await run('cd /etc; kept=yes');
        expect(await run('big=$(head -c 300000 /dev/zero | tr "\\0" a); echo "${#big}"')).toBe(
          '300000\nbash: variables, aliases and functions over 256 KB in all, so what this command changed in them is not kept',
        );
        expect(await run('echo "${#big} $kept"; pwd')).toBe('0 yes\n/etc');
        expect(await run('ls -a /tmp | grep -c shell')).toBe('1');
      },
      60_000,
    );

    itDocker(
      'runs the command when the state can’t be read, and Reset starts clean',
      async () => {
        const run = await session();
        // A command's own changes to the files are written over as it ends,
        // so they are broken from outside, between two commands
        const container = await run('hostname');
        const between = (script: string) =>
          execSync(`docker exec ${container} sh -c ${JSON.stringify(script)}`);
        await run('x=1');
        between("echo 'declare -- broken=(' > /tmp/.shell; echo nonsense > /tmp/.exit");
        expect(await run('echo "ran [$x]"')).toBe('ran []');
        await run('x=2');
        between('chmod 000 /tmp/.shell; rm /tmp/.exit');
        expect(await run('echo "ran [$x]"')).toBe('ran []');
        // And the next one is kept again
        await run('x=3');
        expect(await run('echo "ran [$x]"')).toBe('ran [3]');
        // Each session has a state of its own
        const other = await session();
        expect(await other('echo "[$x]"')).toBe('[]');
      },
      60_000,
    );
  });

  itDocker(
    'keeps what each command printed beside it, for the printed check',
    async () => {
      mockExistsSync.mockReturnValue(false);
      const { sessionId } = await createSession('linux', 'test', 'user:1');
      sessionsToClean.push(sessionId);

      await execCommand(sessionId, 'printf "a\\nb\\n"', 'user:1');
      await execCommand(sessionId, 'ls /nope', 'user:1');
      // Stopped at the time limit: what it printed doesn't count
      await execCommand(sessionId, 'echo early; sleep 9', 'user:1');
      const { history, printed } = getSessionView(sessionId, 'user:1')!;
      expect(history).toHaveLength(3);
      expect(printed[0]).toBe('a\nb');
      expect(printed[1]).toContain('No such file');
      expect(printed[2]).toBeNull();
    },
    30_000,
  );

  itDocker(
    'says a command ran too long or printed too much, with what it printed',
    async () => {
      mockExistsSync.mockReturnValue(false);
      const { sessionId } = await createSession('linux', 'test', 'user:1');
      sessionsToClean.push(sessionId);
      const run = async (command: string) => {
        const { output, stopped } = await execCommand(sessionId, command, 'user:1');
        return { output, stopped };
      };

      expect(await run('echo hi; sleep 6')).toEqual({ output: 'hi', stopped: 'time' });
      const stubborn = "trap '' TERM; echo hi; while :; do sleep 1; done";
      expect(await run(stubborn)).toEqual({ output: 'hi', stopped: 'time' });
      const long = await run('yes | head -c 2000000');
      expect(long.stopped).toBe('output');
      expect(long.output).toMatch(/^y\ny\n/);

      // Its shell killed, by the memory limit or by the student
      const hungry = "echo a; x=$(head -c 300000000 /dev/zero | tr '\\0' a); echo b";
      expect(await run(hungry)).toEqual({ output: 'a', stopped: 'killed' });
      expect(await run('echo a; kill -9 $$')).toEqual({ output: 'a', stopped: 'killed' });

      // One that ends by itself is never "stopped"
      expect(await run('false')).toEqual({ output: '' });
      expect(await run('grep nothing /etc/hostname')).toEqual({ output: '' });
      expect((await run('ls nofile')).output).toContain('No such file');
      expect(await run('echo a; exec false')).toEqual({ output: 'a' });
    },
    40_000,
  );

  itDocker(
    'keeps a session’s outputs under its total, the oldest dropped first',
    async () => {
      mockExistsSync.mockReturnValue(false);
      const { sessionId } = await createSession('linux', 'test', 'user:1');
      sessionsToClean.push(sessionId);

      // Past the 1 MB a docker exec buffers: nothing kept, the session still works
      await execCommand(sessionId, 'head -c 1100000 /dev/zero | tr "\\0" x', 'user:1');
      // 20 outputs of 100 KB, each kept only to its first 64 KB
      for (let i = 0; i < 20; i++) {
        await execCommand(
          sessionId,
          `printf 'out${i} '; head -c 100000 /dev/zero | tr "\\0" y`,
          'user:1',
        );
      }
      await execCommand(sessionId, 'echo last', 'user:1');
      const { printed } = getSessionView(sessionId, 'user:1')!;
      expect(printed[0]).toBeNull();
      const kept = printed.filter((p): p is string => p !== null);
      expect(kept.every((p) => p.length <= 64 * 1024)).toBe(true);
      expect(kept.reduce((n, p) => n + p.length, 0)).toBeLessThanOrEqual(1024 * 1024);
      expect(printed[1]).toBeNull();
      expect(printed[20]).toMatch(/^out19 y/);
      expect(printed[21]).toBe('last');
    },
    120_000,
  );

  itDocker('rejects a command from a different user', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    await expect(execCommand(sessionId, 'whoami', 'guest:other')).rejects.toThrow(
      'Session not found',
    );
  });

  itDocker('runs a script by its path once it may be run, and nowhere but home', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    await execCommand(sessionId, "printf '#!/bin/bash\\necho hello\\n' > s.sh", 'user:1');
    const before = await execCommand(sessionId, './s.sh', 'user:1');
    expect(before.output).toContain('Permission denied');
    const after = await execCommand(sessionId, 'chmod +x s.sh && ./s.sh', 'user:1');
    expect(after.output.trim()).toBe('hello');
    const inTmp = await execCommand(sessionId, 'cp s.sh /tmp/s.sh && /tmp/s.sh', 'user:1');
    expect(inTmp.output).toContain('Permission denied');
  });

  itDocker('starts the container with every limit of the sandbox', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    // A container's hostname is the start of its id
    const { output } = await execCommand(sessionId, 'hostname', 'user:1');
    const host = JSON.parse(
      execSync(`docker inspect --format '{{json .HostConfig}}' ${output.trim()}`).toString(),
    );
    expect(host).toMatchObject({
      NetworkMode: 'none',
      Memory: 128 * 1024 * 1024,
      PidsLimit: 64,
      NanoCpus: 500_000_000,
      CapDrop: ['ALL'],
      SecurityOpt: ['no-new-privileges'],
      ReadonlyRootfs: true,
      Tmpfs: { '/home/student': 'size=16m,mode=0777,exec', '/tmp': 'size=4m,mode=0777' },
    });
  });

  // The programs the Linux course teaches; a shell's own commands (cd, alias,
  // history, jobs, read) have no page, `help` tells of them
  const TAUGHT = [
    ...['ls', 'pwd', 'mkdir', 'rmdir', 'touch', 'cp', 'mv', 'rm', 'ln', 'tree', 'file'],
    ...['cat', 'less', 'head', 'tail', 'wc', 'echo', 'tee', 'base64', 'sha256sum', 'diff'],
    ...['grep', 'find', 'xargs', 'which', 'sort', 'uniq', 'cut', 'tr', 'sed', 'awk'],
    ...['chmod', 'id', 'whoami', 'env', 'date', 'sleep', 'df', 'du', 'uptime'],
    ...['ps', 'top', 'kill', 'tar', 'gzip', 'zcat', 'zgrep', 'man'],
  ];

  itDocker('shows the manual of every program the course teaches', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    const missing = await execCommand(
      sessionId,
      `for c in ${TAUGHT.join(' ')}; do man $c 2>/dev/null | grep -q '^NAME' || echo $c; done`,
      'user:1',
    );
    expect(missing.output).toBe('');
    const found = await execCommand(sessionId, 'man -k copy', 'user:1');
    expect(found.output).toContain('cp (1)');
    const builtin = await execCommand(sessionId, 'help cd | head -1', 'user:1');
    expect(builtin.output).toContain('cd: cd [-L|[-P [-e]] [-@]] [dir]');
  });
});

describe('a setup’s commands', () => {
  const repoSetup = {
    cwd: '/home/student/app',
    dirs: ['app'],
    files: [{ path: 'app/notes.txt', content: 'v1\n' }],
    commands: [
      'git init -q',
      'git add notes.txt && git commit -qm "First notes"',
      'git switch -qc idea && echo idea >> notes.txt && git commit -qam "An idea"',
      'git switch -q main',
      'git init -q --bare /home/student/remote.git && git remote add origin /home/student/remote.git',
      'git push -q origin main idea',
      // A teammate pushes first, from a clone of their own
      `git clone -q /home/student/remote.git /tmp/mate && cd /tmp/mate &&
echo hi > mate.txt && git add mate.txt && GIT_AUTHOR_NAME=Maria git commit -qm "Maria's file" &&
git push -q origin main`,
      'rm -rf /tmp/mate',
    ],
  };

  itDocker('prepares the same repository for every student, out of their history', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify(repoSetup));
    const logs: string[] = [];
    for (const owner of ['user:1', 'user:2']) {
      const { sessionId, cwd } = await createSession('linux', 'test', owner);
      sessionsToClean.push(sessionId);
      expect(cwd).toBe('/home/student/app');
      const result = await execCommand(
        sessionId,
        'git fetch -q && git log --oneline --all --format="%h %an %s"',
        owner,
      );
      logs.push(result.output);
      // The setup's commands are nobody's but the lesson's
      expect(getSessionView(sessionId, owner)?.history).toEqual([
        'git fetch -q && git log --oneline --all --format="%h %an %s"',
      ]);
    }
    expect(logs[0]).toContain("Maria Maria's file");
    expect(logs[0]).toContain('CyberStars An idea');
    expect(logs[0]).toContain('CyberStars First notes');
    expect(logs[1]).toBe(logs[0]);
  });

  itDocker('starts no session when a command fails, and names the lesson', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(
      JSON.stringify({ ...repoSetup, commands: ['git init -q', 'git merge nowhere'] }),
    );
    const error = await createSession('linux', 'broken', 'user:1', 'ro').catch((err) => err);
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toContain('lesson linux/broken (ro)');
    expect(error.message).toContain('command 2 (git merge nowhere) failed');
    expect(error.message).toContain('nowhere');
    expect(activeCount()).toBe(0);
  });

  itDocker('runs the commands after one that reads its input', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(
      JSON.stringify({ ...repoSetup, commands: ['cat > read.txt', 'touch after.txt'] }),
    );
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    const result = await execCommand(sessionId, 'ls; wc -c < read.txt', 'user:1');
    expect(result.output).toContain('after.txt');
    expect(result.output.trim().endsWith('0')).toBe(true);
  });

  itDocker('starts each command in the setup’s folder, with the setup’s author', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(
      JSON.stringify({
        ...repoSetup,
        commands: [
          'git init -q',
          'cd /tmp && export GIT_AUTHOR_NAME=Maria',
          'pwd > where.txt && git add where.txt && git commit -qm where',
        ],
      }),
    );
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    const result = await execCommand(sessionId, 'cat where.txt; git log --format=%an', 'user:1');
    expect(result.output).toBe('/home/student/app\nCyberStars');
  });

  itDocker('lets the student make a repository in the home folder', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    const made = await execCommand(sessionId, 'git init && git status', 'user:1');
    expect(made.output).toContain('On branch main');
    expect(made.output).not.toContain('hint:');
    const manual = await execCommand(sessionId, 'git help commit | head -5', 'user:1');
    expect(manual.output).toContain('git-commit - Record changes to the repository');
    // No name or email in the image: telling git who you are is a lesson
    const unknown = await execCommand(
      sessionId,
      'touch a && git add a && git commit -m a',
      'user:1',
    );
    expect(unknown.output).toContain('Please tell me who you are');
    // Where git would open an editor it keeps its message, and an empty one is refused
    await execCommand(
      sessionId,
      'git config --global user.name A; git config --global user.email a@a',
      'user:1',
    );
    await execCommand(sessionId, 'git commit -qm first', 'user:1');
    const amended = await execCommand(
      sessionId,
      'git commit --amend -q && git log --format=%s',
      'user:1',
    );
    expect(amended.output.trim()).toBe('first');
    const empty = await execCommand(sessionId, 'touch b && git add b && git commit', 'user:1');
    expect(empty.output).toContain('Aborting commit due to empty commit message');
  });
});

describe('a Git lesson’s repository', () => {
  // Read for the tutor only: no answer to the browser carries it
  const repoOf = async (sessionId: string, courseKey = 'git') =>
    (await tutorTerminalView(sessionId, 'user:1', { courseKey, lessonSlug: 'test' })).repo;
  const gitSetup = {
    cwd: '/home/student/app',
    dirs: ['app'],
    files: [{ path: 'app/notes.txt', content: 'v1\n' }],
    commands: ['git init -q', 'git add notes.txt && git commit -qm "First notes"'],
  };

  itDocker('is read after the session’s start and every command, as they left it', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify(gitSetup));
    const info = await createSession('git', 'test', 'user:1');
    sessionsToClean.push(info.sessionId);
    expect(info).not.toHaveProperty('repo');
    expect(await repoOf(info.sessionId)).toMatchObject({
      kind: 'repo',
      head: { branch: 'main' },
      commits: [{ subject: 'First notes', parents: [] }],
      labels: [{ name: 'main', kind: 'branch' }],
    });

    const staged = await execCommand(
      info.sessionId,
      'echo v2 > notes.txt && git add notes.txt',
      'user:1',
    );
    expect(staged).not.toHaveProperty('repo');
    expect(await repoOf(info.sessionId)).toMatchObject({
      staged: [{ path: 'notes.txt', change: 'modified' }],
      changed: [],
    });

    await execCommand(
      info.sessionId,
      'git -c user.name=S -c user.email=s@x commit -qm "<b>v2</b>" && git switch -qc idea',
      'user:1',
    );
    expect(await repoOf(info.sessionId)).toMatchObject({
      head: { branch: 'idea' },
      staged: [],
      commits: [{ subject: '<b>v2</b>' }, { subject: 'First notes' }],
    });

    // Not a command of the student's: the judge's rules never see it
    const history = await execCommand(info.sessionId, 'history', 'user:1');
    expect(history.output).not.toContain('for-each-ref');

    await execCommand(info.sessionId, 'cd ..', 'user:1');
    expect(await repoOf(info.sessionId)).toEqual({ kind: 'none' });
  });

  itDocker('isn’t slowed by the student’s own git settings', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify(gitSetup));
    const { sessionId } = await createSession('git', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    const started = Date.now();
    await execCommand(
      sessionId,
      "git config core.fsmonitor 'sleep 30' && echo v2 > notes.txt",
      'user:1',
    );
    expect(Date.now() - started).toBeLessThan(5000);
    expect(await repoOf(sessionId)).toMatchObject({
      changed: [{ path: 'notes.txt', change: 'modified' }],
    });
  });

  itDocker('stops what the student’s git filters start during the read', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify(gitSetup));
    const { sessionId } = await createSession('git', 'test', 'user:1');
    sessionsToClean.push(sessionId);
    await execCommand(
      sessionId,
      `git config filter.x.clean 'sh -c "setsid sleep 1001 >/dev/null 2>&1 &"; cat' && ` +
        `echo '* filter=x' > .gitattributes && echo v2 > notes.txt`,
      'user:1',
    );
    const after = await execCommand(sessionId, 'ps -eo args=', 'user:1');
    expect(after.output).not.toContain('sleep 1001');
  });

  itDocker('is not read on a Linux lesson', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify(gitSetup));
    const info = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(info.sessionId);
    await execCommand(info.sessionId, 'git status', 'user:1');
    expect(await repoOf(info.sessionId, 'linux')).toBeUndefined();
  });
});

describe('the file panel', () => {
  const panelSetup = {
    cwd: '/home/student',
    dirs: ['app'],
    files: [
      { path: 'notes.txt', content: 'one\n' },
      { path: '.gitignore', content: '*.log\n' },
      { path: 'app/main.py', content: 'print(1)\n' },
    ],
    filePanel: true,
  };

  function withSetup(setup: object) {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify(setup));
  }

  async function start(setup: object = panelSetup, course = 'linux') {
    withSetup(setup);
    const info = await createSession(course, 'test', 'user:1');
    sessionsToClean.push(info.sessionId);
    return info;
  }

  function entries(view: unknown) {
    const files = view as {
      kind: string;
      entries: { path: string; kind: string; version: string }[];
    };
    expect(files.kind).toBe('files');
    return files.entries;
  }

  function versionOf(view: unknown, path: string) {
    return entries(view).find((e) => e.path === path)?.version;
  }

  itDocker(
    'lists the home folder as the session starts, hidden files too, never .git',
    async () => {
      const info = await start({
        ...panelSetup,
        commands: ['git init -q', 'git init -q app'],
      });
      const listed = entries(info.files).map((e) => `${e.kind} ${e.path}`);
      expect(listed.sort()).toEqual([
        'file .gitignore',
        'file app/main.py',
        'file notes.txt',
        'folder app',
      ]);
    },
  );

  itDocker('follows what the terminal does', async () => {
    const { sessionId, files } = await start();
    const before = versionOf(files, 'notes.txt');
    const result = await execCommand(
      sessionId,
      'echo more >> notes.txt && rm app/main.py && ln -s notes.txt link',
      'user:1',
    );
    const after = entries(result.files);
    expect(after.find((e) => e.path === 'notes.txt')?.version).not.toBe(before);
    expect(after.some((e) => e.path === 'app/main.py')).toBe(false);
    expect(after.find((e) => e.path === 'link')?.kind).toBe('link');
  });

  itDocker('is off, and refused, without the setting', async () => {
    const info = await start({ ...panelSetup, filePanel: undefined });
    expect(info.files).toBeUndefined();
    expect((await execCommand(info.sessionId, 'ls', 'user:1')).files).toBeUndefined();
    await expect(readSessionFile(info.sessionId, 'user:1', 'notes.txt')).rejects.toMatchObject({
      statusCode: 403,
    });
    await expect(
      saveSessionFile(info.sessionId, 'user:1', 'notes.txt', 'x', null),
    ).rejects.toMatchObject({ statusCode: 403 });
  });

  itDocker('belongs to the session’s owner alone', async () => {
    const { sessionId } = await start();
    await expect(readSessionFile(sessionId, 'user:2', 'notes.txt')).rejects.toMatchObject({
      statusCode: 404,
      message: 'Session not found',
    });
    await expect(
      saveSessionFile(sessionId, 'user:2', 'notes.txt', 'x', null),
    ).rejects.toMatchObject({ statusCode: 404 });
  });

  itDocker('opens a text file with its version', async () => {
    const { sessionId, files } = await start();
    expect(await readSessionFile(sessionId, 'user:1', 'notes.txt')).toEqual({
      kind: 'text',
      content: 'one\n',
      version: versionOf(files, 'notes.txt'),
    });
  });

  itDocker('says why a file can’t be opened', async () => {
    const { sessionId } = await start();
    await execCommand(
      sessionId,
      `head -c ${FILE_PANEL_LIMITS.fileBytes + 1} /dev/zero | tr '\\0' a > big.txt && ` +
        `printf 'a\\0b' > nul.bin && printf '\\xff\\xfe' > latin.txt && ln -s /etc/passwd pw && ` +
        `ln -s app away && echo s > secret && chmod 000 secret && mkfifo pipe`,
      'user:1',
    );
    const read = (path: string) => readSessionFile(sessionId, 'user:1', path);
    expect(await read('big.txt')).toEqual({ kind: 'tooBig' });
    expect(await read('nul.bin')).toEqual({ kind: 'binary' });
    expect(await read('latin.txt')).toEqual({ kind: 'binary' });
    expect(await read('missing.txt')).toEqual({ kind: 'gone' });
    for (const path of [
      'app',
      'pw',
      'away/main.py',
      'secret',
      'pipe',
      '../etc/passwd',
      '/etc/passwd',
    ]) {
      expect(await read(path)).toEqual({ kind: 'cannotOpen' });
    }
  });

  itDocker('keeps a byte order mark and Windows line ends as they are', async () => {
    const { sessionId } = await start();
    await execCommand(sessionId, "printf '\\xef\\xbb\\xbfa\\r\\nb\\r\\n' > win.txt", 'user:1');
    const read = await readSessionFile(sessionId, 'user:1', 'win.txt');
    expect(read).toMatchObject({ kind: 'text', content: '﻿a\r\nb\r\n' });
  });

  itDocker(
    'saves into the sandbox, where the next command sees it, and isn’t a command',
    async () => {
      const { sessionId, files } = await start();
      const script = 'for i in 1 2 3; do\n  echo "line $i"\ndone\necho "$1"\necho done\n';
      await execCommand(sessionId, 'touch run.sh', 'user:1');
      const { files: listed } = await execCommand(sessionId, 'ls', 'user:1');
      const saved = await saveSessionFile(
        sessionId,
        'user:1',
        'run.sh',
        script,
        versionOf(listed, 'run.sh')!,
      );
      expect(saved).toMatchObject({ saved: true });
      if (!saved.saved) return;
      expect(versionOf(saved.files, 'run.sh')).toBe(saved.version);
      expect(saved.version).not.toBe(versionOf(files, 'run.sh'));

      const ran = await execCommand(sessionId, 'bash run.sh hi', 'user:1');
      expect(ran.output).toBe('line 1\nline 2\nline 3\nhi\ndone');
      expect(getSessionView(sessionId, 'user:1')?.history).toEqual([
        'touch run.sh',
        'ls',
        'bash run.sh hi',
      ]);
    },
  );

  // Run by its path, so the save must have kept it executable
  itDocker('keeps the file’s mode', async () => {
    const { sessionId } = await start();
    const { files } = await execCommand(
      sessionId,
      "printf 'echo a\\n' > go.sh && chmod 755 go.sh",
      'user:1',
    );
    await saveSessionFile(sessionId, 'user:1', 'go.sh', 'echo b\n', versionOf(files, 'go.sh')!);
    const ran = await execCommand(sessionId, './go.sh && stat -c %a go.sh', 'user:1');
    expect(ran.output).toBe('b\n755');
  });

  itDocker('won’t write over a file a command changed or removed since it opened', async () => {
    const { sessionId, files } = await start();
    const opened = versionOf(files, 'notes.txt')!;
    await execCommand(sessionId, 'echo two >> notes.txt', 'user:1');
    expect(await saveSessionFile(sessionId, 'user:1', 'notes.txt', 'mine\n', opened)).toEqual({
      saved: false,
      reason: 'changed',
    });
    const { output } = await execCommand(sessionId, 'cat notes.txt', 'user:1');
    expect(output).toBe('one\ntwo');

    const { files: now } = await execCommand(sessionId, 'rm notes.txt', 'user:1');
    expect(versionOf(now, 'notes.txt')).toBeUndefined();
    expect(await saveSessionFile(sessionId, 'user:1', 'notes.txt', 'mine\n', opened)).toEqual({
      saved: false,
      reason: 'changed',
    });
    // The student chose to write it again
    expect(await saveSessionFile(sessionId, 'user:1', 'notes.txt', 'mine\n', null)).toMatchObject({
      saved: true,
    });
    expect((await execCommand(sessionId, 'cat notes.txt', 'user:1')).output).toBe('mine');
  });

  itDocker('says why a file wasn’t saved', async () => {
    const { sessionId, files } = await start();
    const { files: now } = await execCommand(
      sessionId,
      'chmod 444 notes.txt && mkdir gone && touch gone/a && ln -s app away',
      'user:1',
    );
    const save = (path: string, expected: string | null, content = 'x\n') =>
      saveSessionFile(sessionId, 'user:1', path, content, expected);
    expect(await save('notes.txt', versionOf(now, 'notes.txt')!)).toEqual({
      saved: false,
      reason: 'readOnly',
    });
    expect(await save('app', versionOf(files, 'app')!)).toEqual({
      saved: false,
      reason: 'cannotOpen',
    });
    expect(await save('away/new.txt', null)).toEqual({ saved: false, reason: 'cannotOpen' });
    expect(await save('../tmp/x', null)).toEqual({ saved: false, reason: 'cannotOpen' });
    expect(await save('big.txt', null, 'a'.repeat(FILE_PANEL_LIMITS.fileBytes + 1))).toEqual({
      saved: false,
      reason: 'tooBig',
    });
    await execCommand(sessionId, 'rm -r gone', 'user:1');
    expect(await save('gone/a', null)).toEqual({ saved: false, reason: 'gone' });
    // Nothing of it ran as a command
    expect(getSessionView(sessionId, 'user:1')?.history).toHaveLength(2);
  });

  itDocker('says when the home folder has no room for the file, and leaves it whole', async () => {
    const { sessionId, files } = await start();
    await execCommand(sessionId, 'head -c 20M /dev/zero > fill 2>/dev/null; true', 'user:1');
    const result = await saveSessionFile(
      sessionId,
      'user:1',
      'notes.txt',
      'a'.repeat(90_000),
      versionOf(files, 'notes.txt')!,
    );
    expect(result).toEqual({ saved: false, reason: 'full' });
    expect((await execCommand(sessionId, 'cat notes.txt', 'user:1')).output).toBe('one');
  });

  itDocker('isn’t done while a command runs', async () => {
    const { sessionId, files } = await start();
    const running = execCommand(sessionId, 'sleep 1', 'user:1');
    await new Promise((r) => setTimeout(r, 100));
    await expect(readSessionFile(sessionId, 'user:1', 'notes.txt')).rejects.toMatchObject({
      statusCode: 409,
    });
    await expect(
      saveSessionFile(sessionId, 'user:1', 'notes.txt', 'x', versionOf(files, 'notes.txt')!),
    ).rejects.toMatchObject({ statusCode: 409 });
    await running;
  });

  itDocker('lets a merge conflict be fixed in the editor', async () => {
    const info = await start(
      {
        cwd: '/home/student/app',
        dirs: ['app'],
        files: [{ path: 'app/plan.txt', content: 'start\n' }],
        commands: [
          'git init -q',
          'git add plan.txt && git commit -qm "Plan"',
          'git switch -qc idea && echo idea >> plan.txt && git commit -qam "Idea"',
          'git switch -q main && echo main >> plan.txt && git commit -qam "Main"',
        ],
        filePanel: true,
      },
      'git',
    );
    const merged = await execCommand(
      info.sessionId,
      'git -c user.name=S -c user.email=s@x merge idea',
      'user:1',
    );
    expect(merged.output).toContain('CONFLICT');

    const opened = await readSessionFile(info.sessionId, 'user:1', 'app/plan.txt');
    expect(opened).toMatchObject({ kind: 'text' });
    if (opened.kind !== 'text') return;
    expect(opened.content).toContain('<<<<<<< HEAD');
    const saved = await saveSessionFile(
      info.sessionId,
      'user:1',
      'app/plan.txt',
      'start\nmain\nidea\n',
      opened.version,
    );
    expect(saved).toMatchObject({ saved: true });

    const done = await execCommand(
      info.sessionId,
      'git add plan.txt && git -c user.name=S -c user.email=s@x commit -qm "Both" && git log --format=%p -1 | wc -w && cat plan.txt',
      'user:1',
    );
    expect(done.output).toBe('2\nstart\nmain\nidea');
  });
});

describe('destroySession', () => {
  itDocker('removes the session', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');

    await destroySession(sessionId);
    await expect(execCommand(sessionId, 'echo hi', 'user:1')).rejects.toThrow('Session not found');
  });

  it('is a no-op for unknown session', async () => {
    await expect(destroySession('nope')).resolves.toBeUndefined();
  });

  itDocker('ignores a non-owner actor', async () => {
    mockExistsSync.mockReturnValue(false);
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    sessionsToClean.push(sessionId);

    await destroySession(sessionId, 'guest:other');
    const stillAlive = await execCommand(sessionId, 'echo hi', 'user:1');
    expect(stillAlive.output).toContain('hi');

    await destroySession(sessionId, 'user:1');
    await expect(execCommand(sessionId, 'echo hi', 'user:1')).rejects.toThrow('Session not found');
  });
});

describe('a signed-in student’s Linux project', () => {
  const setupFile = JSON.stringify({
    cwd: '/home/student',
    dirs: ['docs'],
    files: [{ path: 'docs/a.txt', content: 'first' }],
  });

  beforeEach(() => {
    for (const fn of Object.values(mockRepo)) fn.mockReset();
  });

  function projectFiles() {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(setupFile);
  }

  async function start(
    owner: string,
    keeper?: { userId: number; fresh?: boolean },
    lang?: 'en' | 'ro',
  ) {
    const info = await createProjectSession('tidy', owner, undefined, keeper, lang);
    sessionsToClean.push(info.sessionId);
    return info;
  }

  itDocker('keeps the files, the folder and the commands after a command', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    const { sessionId } = await start('user:7', { userId: 7 });
    const result = await execCommand(sessionId, 'mkdir x && cd x', 'user:7');
    expect(result.notKept).toBeUndefined();
    const [userId, slug, lang, state] = mockRepo.saveTerminal.mock.lastCall!;
    expect([userId, slug, lang]).toEqual([7, 'tidy', 'en']);
    expect(state.cwd).toBe('/home/student/x');
    expect(state.history).toEqual(['mkdir x && cd x']);
    expect(state.files.length).toBeGreaterThan(0);
  });

  itDocker('starts where the student left it, commands and all', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    const first = await start('user:7', { userId: 7 });
    await execCommand(first.sessionId, 'mkdir x && echo hi > x/note && cd x', 'user:7');
    const kept = mockRepo.saveTerminal.mock.lastCall![3];

    mockRepo.findTerminal.mockResolvedValue(kept);
    const again = await start('user:7', { userId: 7 });
    expect(again.cwd).toBe('/home/student/x');
    const { output } = await execCommand(again.sessionId, 'cat note ../docs/a.txt', 'user:7');
    expect(output).toBe('hi\nfirst');
    expect(getSessionView(again.sessionId, 'user:7')?.history).toEqual([
      'mkdir x && echo hi > x/note && cd x',
      'cat note ../docs/a.txt',
    ]);
  });

  itDocker('keeps a file saved in the editor, as after a command', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify({ ...JSON.parse(setupFile), filePanel: true }));
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    const first = await start('user:7', { userId: 7 });
    const opened = await readSessionFile(first.sessionId, 'user:7', 'docs/a.txt');
    if (opened.kind !== 'text') throw new Error(opened.kind);
    const saved = await saveSessionFile(
      first.sessionId,
      'user:7',
      'docs/a.txt',
      'edited\n',
      opened.version,
    );
    expect(saved).toMatchObject({ saved: true });
    expect(saved).not.toHaveProperty('notKept');
    const kept = mockRepo.saveTerminal.mock.lastCall![3];
    // A save isn't one of the commands the project's checks read
    expect(kept.history).toEqual([]);

    mockRepo.findTerminal.mockResolvedValue(kept);
    const again = await start('user:7', { userId: 7 });
    const { output } = await execCommand(again.sessionId, 'cat docs/a.txt', 'user:7');
    expect(output).toBe('edited');
  });

  itDocker('says when an older session’s save can’t be kept', async () => {
    mockExistsSync.mockReturnValue(true);
    mockReadFileSync.mockReturnValue(JSON.stringify({ ...JSON.parse(setupFile), filePanel: true }));
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    const older = await start('user:7', { userId: 7 });
    await start('user:7', { userId: 7 });
    const opened = await readSessionFile(older.sessionId, 'user:7', 'docs/a.txt');
    if (opened.kind !== 'text') throw new Error(opened.kind);
    const saved = await saveSessionFile(
      older.sessionId,
      'user:7',
      'docs/a.txt',
      'x',
      opened.version,
    );
    expect(saved).toMatchObject({ saved: true, notKept: 'elsewhere' });
  });

  itDocker('starts in the project’s folder when the kept one is gone', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    const first = await start('user:7', { userId: 7 });
    await execCommand(first.sessionId, 'mkdir /tmp/work && cd /tmp/work', 'user:7');
    const kept = mockRepo.saveTerminal.mock.lastCall![3];
    expect(kept.cwd).toBe('/tmp/work');

    mockRepo.findTerminal.mockResolvedValue(kept);
    const again = await start('user:7', { userId: 7 });
    expect(again.cwd).toBe('/home/student');
    const { output } = await execCommand(again.sessionId, 'cat docs/a.txt', 'user:7');
    expect(output).toBe('first');
  });

  itDocker(
    'starts over from the project’s own files on Reset, forgetting the kept ones',
    async () => {
      projectFiles();
      mockRepo.deleteTerminal.mockResolvedValue(undefined);
      const { sessionId, cwd } = await start('user:7', { userId: 7, fresh: true });
      expect(mockRepo.deleteTerminal).toHaveBeenCalledWith(7, 'tidy', 'en');
      expect(mockRepo.findTerminal).not.toHaveBeenCalled();
      expect(cwd).toBe('/home/student');
      const { output } = await execCommand(sessionId, 'cat docs/a.txt', 'user:7');
      expect(output).toBe('first');
    },
  );

  itDocker('says when the files are too big to keep, and keeps none', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    const { sessionId } = await start('user:7', { userId: 7 });
    const result = await execCommand(
      sessionId,
      `head -c ${MAX_KEPT_FILES_BYTES * 2} /dev/urandom > big`,
      'user:7',
    );
    expect(result.notKept).toBe('tooBig');
    expect(mockRepo.saveTerminal).not.toHaveBeenCalled();
  });

  itDocker('keeps no copy missing a file it can’t read, and says so', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    const { sessionId } = await start('user:7', { userId: 7 });
    const result = await execCommand(sessionId, 'chmod 000 docs/a.txt', 'user:7');
    expect(result.notKept).toBe('unreadable');
    expect(mockRepo.saveTerminal).not.toHaveBeenCalled();
  });

  itDocker('says when the save failed', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockRejectedValue(new Error('db down'));
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { sessionId } = await start('user:7', { userId: 7 });
    expect((await execCommand(sessionId, 'ls', 'user:7')).notKept).toBe('failed');
    error.mockRestore();
  });

  itDocker('keeps each language’s files apart, so a switch forgets nothing', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    mockRepo.deleteTerminal.mockResolvedValue(undefined);
    const ro = await start('user:7', { userId: 7 }, 'ro');
    expect(mockRepo.findTerminal).toHaveBeenCalledWith(7, 'tidy', 'ro');
    expect(mockReadFileSync.mock.lastCall?.[0]).toMatch(/linux\/ro\/tidy-setup\.json$/);
    expect(getSessionView(ro.sessionId, 'user:7')?.projectLang).toBe('ro');
    // The English session doesn't take the Romanian one's place as keeper
    const en = await start('user:7', { userId: 7 }, 'en');
    expect((await execCommand(ro.sessionId, 'ls', 'user:7')).notKept).toBeUndefined();
    expect(mockRepo.saveTerminal.mock.lastCall!.slice(0, 3)).toEqual([7, 'tidy', 'ro']);
    expect((await execCommand(en.sessionId, 'ls', 'user:7')).notKept).toBeUndefined();
    expect(mockRepo.saveTerminal.mock.lastCall!.slice(0, 3)).toEqual([7, 'tidy', 'en']);
    // Reset in one language forgets that language's files only
    await start('user:7', { userId: 7, fresh: true }, 'ro');
    expect(mockRepo.deleteTerminal).toHaveBeenCalledWith(7, 'tidy', 'ro');
    expect(mockRepo.deleteTerminal).not.toHaveBeenCalledWith(7, 'tidy', 'en');
  });

  itDocker('keeps the files of the newest session only, as in a second tab', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    const older = await start('user:7', { userId: 7 });
    const newer = await start('user:7', { userId: 7 });
    expect((await execCommand(older.sessionId, 'ls', 'user:7')).notKept).toBe('elsewhere');
    expect(mockRepo.saveTerminal).not.toHaveBeenCalled();
    expect((await execCommand(newer.sessionId, 'ls', 'user:7')).notKept).toBeUndefined();
    expect(mockRepo.saveTerminal).toHaveBeenCalledTimes(1);
  });

  itDocker('lets a save still on its way land before Reset forgets the files', async () => {
    projectFiles();
    mockRepo.findTerminal.mockResolvedValue(null);
    let land!: () => void;
    mockRepo.saveTerminal.mockReturnValue(new Promise<void>((resolve) => (land = resolve)));
    mockRepo.deleteTerminal.mockResolvedValue(undefined);
    const older = await start('user:7', { userId: 7 });
    const command = execCommand(older.sessionId, 'ls', 'user:7');
    await vi.waitFor(() => expect(mockRepo.saveTerminal).toHaveBeenCalled(), { timeout: 10_000 });

    await destroySession(older.sessionId);
    const reset = start('user:7', { userId: 7, fresh: true });
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(mockRepo.deleteTerminal).not.toHaveBeenCalled();
    land();
    await reset;
    expect(mockRepo.deleteTerminal).toHaveBeenCalledWith(7, 'tidy', 'en');
    await command;
  });

  itDocker('keeps only the newest commands that fit, by count and by length', async () => {
    projectFiles();
    mockRepo.saveTerminal.mockResolvedValue(undefined);
    mockRepo.findTerminal.mockResolvedValue(null);
    const first = await start('user:7', { userId: 7 });
    await execCommand(first.sessionId, 'ls', 'user:7');
    const kept = mockRepo.saveTerminal.mock.lastCall![3];

    const long = `echo ${'a'.repeat(1990)}`;
    mockRepo.findTerminal.mockResolvedValue({ ...kept, history: Array(60).fill(long) });
    const again = await start('user:7', { userId: 7 });
    await execCommand(again.sessionId, 'pwd', 'user:7');
    const { history } = mockRepo.saveTerminal.mock.lastCall![3];
    expect(history.at(-1)).toBe('pwd');
    expect(history.join('').length).toBeLessThanOrEqual(100_000);
    expect(history.length).toBe(51);
  });

  itDocker('keeps nothing for a guest', async () => {
    projectFiles();
    const { sessionId } = await start('guest:abc');
    await execCommand(sessionId, 'mkdir x', 'guest:abc');
    expect(mockRepo.findTerminal).not.toHaveBeenCalled();
    expect(mockRepo.saveTerminal).not.toHaveBeenCalled();
  });

  it('doesn’t start when the kept files can’t be read, so none are written over', async () => {
    projectFiles();
    mockRepo.findTerminal.mockRejectedValue(new Error('db down'));
    await expect(createProjectSession('tidy', 'user:7', undefined, { userId: 7 })).rejects.toThrow(
      'db down',
    );
  });
});
