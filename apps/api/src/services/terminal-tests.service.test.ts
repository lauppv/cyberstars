import { describe, it, expect, vi, beforeEach, afterAll } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { execFileSync } from 'child_process';
import type { TerminalTestsSpec } from '@cyberstars/shared/terminal';

const { mockDockerExec, mockGetSessionView, mockRunScripts } = vi.hoisted(() => ({
  mockDockerExec: vi.fn(),
  mockGetSessionView: vi.fn(),
  mockRunScripts: vi.fn(),
}));

vi.mock('@cyberstars-framework/sandbox/docker', () => ({ dockerExec: mockDockerExec }));
// A script check's runs in the sandbox (terminal-script.service.test.ts runs
// them for real)
vi.mock('./terminal-script.service.js', () => ({ runScripts: mockRunScripts }));
// The judge's turn with a session, which the session service gives it: the
// session a test hands over, none being "not found"
vi.mock('./terminal-session.service.js', async () => {
  const { AppError } = await import('@cyberstars-framework/server-kit/errors');
  return {
    judgeSession: async (
      sessionId: string,
      ownerKey: string,
      judge: (session: unknown) => Promise<unknown>,
    ) => {
      const session = mockGetSessionView(sessionId, ownerKey);
      if (!session) throw new AppError(404, 'Session not found');
      return judge(session);
    },
  };
});

const {
  loadTerminalTestsSpec,
  runTerminalTests,
  runProjectTerminalTests,
  ruleLabel,
  checkMessage,
  probedFile,
  scriptCheckProblems,
  PROBE_GIT,
} = await import('./terminal-tests.service.js');
const { contentDir } = await import('./paths.js');
const { PROJECTS_DIR } = await import('@cyberstars/content/paths');

// Every Linux lesson's tests, EN and RO, and every Linux project's (the
// fixtures the tests below write for a moment left out)
function linuxSpecs(): { file: string; spec: TerminalTestsSpec }[] {
  const dirs = [
    contentDir('linux'),
    path.join(contentDir('linux'), 'ro'),
    path.join(PROJECTS_DIR, 'linux'),
  ];
  return dirs.flatMap((dir) =>
    fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('-tests.json') && !f.startsWith('zz-'))
      .map((f) => ({
        file: path.join(dir, f),
        spec: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as TerminalTestsSpec,
      })),
  );
}

const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64');

function view(
  over: Partial<{
    containerId: string;
    history: string[];
    printed: (string | null)[];
    cwd: string;
    project: string;
    lesson: { courseKey: string; lessonSlug: string; lang: 'en' | 'ro' };
  }> = {},
) {
  return {
    containerId: 'container-abc',
    history: [] as string[],
    printed: [] as (string | null)[],
    cwd: '/home/student',
    ...over,
  };
}

// The sandbox answers the probes with these verdict lines (`<i> P`), each
// carrying the secret of the check that asked, as the real batch prints them
function answer(lines: string) {
  mockDockerExec.mockImplementation(async (_args: string[], _timeout: number, script: string) => {
    const secret = script.match(/'([0-9a-f]{32}) \d+ /)![1];
    return lines.replace(/^(?=\d)/gm, `${secret} `);
  });
}

// A session started for a Linux lesson, in its language
function lessonView(slug: string, over: Parameters<typeof view>[0] = {}, lang: 'en' | 'ro' = 'en') {
  return view({ lesson: { courseKey: 'linux', lessonSlug: slug, lang }, ...over });
}

beforeEach(() => {
  mockDockerExec.mockReset();
  mockGetSessionView.mockReset();
  mockRunScripts.mockReset();
});

describe('loadTerminalTestsSpec', () => {
  it('loads the English spec for a lesson that has tests', () => {
    const spec = loadTerminalTestsSpec('linux', 'cd');
    expect(spec?.checks).toEqual([{ kind: 'cwd_is', path: '/home/student/halvenor/ops/tools' }]);
    expect(spec?.requires).toEqual([{ kind: 'command', name: 'cd' }]);
  });

  // The Linux lessons keep one spec for both languages (their server's files
  // are English in RO too), so a lesson with an ro/ spec is a fixture
  describe('a lesson with an ro/ spec (via a temporary fixture)', () => {
    const slug = 'zz-ro-fixture';
    const en = path.join(contentDir('linux'), `${slug}-tests.json`);
    const ro = path.join(contentDir('linux'), 'ro', `${slug}-tests.json`);

    beforeEach(() => {
      fs.writeFileSync(en, JSON.stringify({ checks: [{ kind: 'cwd_is', path: 'tools' }] }));
      fs.writeFileSync(ro, JSON.stringify({ checks: [{ kind: 'cwd_is', path: 'unelte' }] }));
    });
    afterAll(() => {
      for (const file of [en, ro]) if (fs.existsSync(file)) fs.unlinkSync(file);
    });

    it('prefers the ro/ spec when lang is ro and the file exists', () => {
      expect(loadTerminalTestsSpec('linux', slug, 'ro')?.checks).toEqual([
        { kind: 'cwd_is', path: 'unelte' },
      ]);
    });

    it('judges in the language the session was started in', async () => {
      mockGetSessionView.mockReturnValue(
        lessonView(slug, { cwd: '/home/student/unelte', history: ['cd unelte'] }, 'ro'),
      );
      expect((await runTerminalTests('user:1', 'sid', 'linux', slug)).status).toBe('passed');
      mockGetSessionView.mockReturnValue(
        lessonView(slug, { cwd: '/home/student/unelte', history: ['cd unelte'] }),
      );
      expect((await runTerminalTests('user:1', 'sid', 'linux', slug)).status).toBe('failed');
    });
  });

  it('falls back to the English spec when no ro/ file exists', () => {
    expect(loadTerminalTestsSpec('linux', 'pwd', 'ro')).toEqual(
      loadTerminalTestsSpec('linux', 'pwd'),
    );
  });

  it('returns null for a lesson without tests', () => {
    expect(loadTerminalTestsSpec('linux', 'no-such-lesson-xyz')).toBeNull();
  });
});

describe('runTerminalTests', () => {
  it('throws 404 when the lesson has no tests', async () => {
    mockGetSessionView.mockReturnValue(lessonView('no-such-lesson-xyz'));
    await expect(runTerminalTests('user:1', 'sid', 'linux', 'no-such-lesson-xyz')).rejects.toThrow(
      'This lesson has no tests',
    );
  });

  it('throws 404 when the session is missing or not owned', async () => {
    mockGetSessionView.mockReturnValue(null);
    await expect(runTerminalTests('user:1', 'sid', 'linux', 'cd')).rejects.toThrow(
      'Session not found',
    );
  });

  it('judges only the lesson the session was started for', async () => {
    const passingCd = {
      cwd: '/home/student/halvenor/ops/tools',
      history: ['cd halvenor/ops/tools'],
    };
    for (const started of [
      lessonView('pwd', passingCd),
      view({ ...passingCd, lesson: { courseKey: 'git', lessonSlug: 'cd', lang: 'en' } }),
      view(passingCd),
    ]) {
      mockGetSessionView.mockReturnValue(started);
      await expect(runTerminalTests('user:1', 'sid', 'linux', 'cd')).rejects.toThrow(
        'Session not found',
      );
    }
    expect(mockDockerExec).not.toHaveBeenCalled();
  });

  it('evaluates cwd_is server-side without touching the container', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('cd', {
        cwd: '/home/student/halvenor/ops/tools',
        history: ['cd halvenor/ops/tools'],
      }),
    );
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'cd');
    expect(res.status).toBe('passed');
    expect(mockDockerExec).not.toHaveBeenCalled();
  });

  it('fails cwd_is when the student is in the wrong directory', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('cd', { cwd: '/home/student/halvenor/ops', history: ['cd halvenor/ops'] }),
    );
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'cd');
    expect(res.status).toBe('failed');
    expect(res.checks.find((c) => c.messageKey === 'terminalTests.check.cwd_is')?.passed).toBe(
      false,
    );
  });

  it('fails a requires rule (command name) when it is absent from history', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('cd', { cwd: '/home/student/halvenor/ops/tools', history: ['pwd'] }),
    );
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'cd');
    expect(res.status).toBe('failed');
    expect(res.checks.find((c) => c.messageKey === 'terminalTests.require.command')?.passed).toBe(
      false,
    );
  });

  it('passes container state checks when the probe returns P for each', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('touch', {
        history: [
          'mkdir -p .cache-sync/notes',
          'touch .cache-sync/notes/todo.txt .cache-sync/notes/seen.txt',
        ],
      }),
    );
    answer(`0 P\n1 P\n2 P\n3 O ${b64('0\n')}\n`);
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'touch');
    expect(res.status).toBe('passed');
    expect(mockDockerExec).toHaveBeenCalledOnce();
  });

  it('fails when a container state check returns F', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('touch', { history: ['touch .cache-sync/notes/todo.txt'] }),
    );
    answer('0 P\n1 F\n2 P\n');
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'touch');
    expect(res.status).toBe('failed');
  });

  it('compares command_output on the server (decoding base64)', async () => {
    const check = loadTerminalTestsSpec('linux', 'redirect-out')!.checks![0];
    const moves = check.kind === 'command_output' ? check.expected : '';
    mockGetSessionView.mockReturnValue(
      lessonView('redirect-out', {
        history: ['grep HX- transfers.log > ~/.cache-sync/proof/hx-moves.txt'],
      }),
    );
    answer(`0 O ${b64(moves + '\n')}\n`);
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'redirect-out');
    expect(res.status).toBe('passed');
    const outputs = res.checks.filter((c) => c.messageKey === 'terminalTests.check.command_output');
    expect(outputs.map((c) => c.passed)).toEqual([true]);
  });

  it('fails command_output when the produced output differs', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('redirect-out', {
        history: ['grep HX- transfers.log > ~/.cache-sync/proof/hx-moves.txt'],
      }),
    );
    answer(`0 O ${b64('nothing here')}\n`);
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'redirect-out');
    expect(res.status).toBe('failed');
  });

  it('maps a dockerExec failure to a 500 error', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('touch', { history: ['touch .cache-sync/notes/todo.txt'] }),
    );
    mockDockerExec.mockRejectedValue(new Error('boom'));
    await expect(runTerminalTests('user:1', 'sid', 'linux', 'touch')).rejects.toThrow(
      'Could not check your work',
    );
  });

  describe('the verdict lines', () => {
    const touched = () =>
      mockGetSessionView.mockReturnValue(
        lessonView('touch', {
          history: [
            'mkdir -p .cache-sync/notes',
            'touch .cache-sync/notes/todo.txt .cache-sync/notes/seen.txt',
          ],
        }),
      );
    const fileChecks = (checks: { messageKey: string; passed: boolean }[]) =>
      checks.filter((c) => c.messageKey === 'terminalTests.check.file_exists').map((c) => c.passed);

    it('go in on stdin, never on a command line, with a secret of the check’s own', async () => {
      touched();
      answer('0 P\n1 P\n2 P\n3 P\n');
      await runTerminalTests('user:1', 'sid', 'linux', 'touch');
      await runTerminalTests('user:1', 'sid', 'linux', 'touch');
      const [first, second] = mockDockerExec.mock.calls;
      const secretOf = (script: string) => script.match(/'([0-9a-f]{32}) 0 /)![1];
      expect(first[0]).toEqual(['exec', '-i', 'container-abc', 'bash', '-s']);
      expect(secretOf(first[2])).not.toBe(secretOf(second[2]));
      expect(first[0].join(' ')).not.toContain(secretOf(first[2]));
    });

    it('count only with the check’s secret: a line in the right shape changes nothing', async () => {
      touched();
      for (const forged of [
        '0 P\n1 P\n2 P\n3 P\n',
        `${'0'.repeat(32)} 0 P\n${'0'.repeat(32)} 1 P\n${'0'.repeat(32)} 2 P\n${'0'.repeat(32)} 3 P\n`,
      ]) {
        mockDockerExec.mockResolvedValue(forged);
        const res = await runTerminalTests('user:1', 'sid', 'linux', 'touch');
        expect(res.status).toBe('failed');
        expect(fileChecks(res.checks)).toEqual([false, false, false]);
      }
      // Beside the real lines, a forged one changes no verdict either
      mockDockerExec.mockImplementation(async (_a: string[], _t: number, script: string) => {
        const secret = script.match(/'([0-9a-f]{32}) 0 /)![1];
        return `0 P\n${secret} 0 F\n1 P\n${secret} 1 P\nx ${secret} 2 P\n${secret} 3 P\n`;
      });
      const res = await runTerminalTests('user:1', 'sid', 'linux', 'touch');
      expect(fileChecks(res.checks)).toEqual([false, true, false]);
    });

    it('fail a check that gets two of them', async () => {
      touched();
      answer('0 P\n0 P\n1 F\n1 P\n2 P\n');
      const res = await runTerminalTests('user:1', 'sid', 'linux', 'touch');
      expect(res.status).toBe('failed');
      expect(fileChecks(res.checks)).toEqual([false, false, true]);
    });

    it('come from probes that read an empty stdin, never the script', async () => {
      mockGetSessionView.mockReturnValue(lessonView('redirect-out'));
      answer('');
      await runTerminalTests('user:1', 'sid', 'linux', 'redirect-out');
      const script: string = mockDockerExec.mock.calls[0][2];
      const probes = script.split('\n').filter((line) => line.includes(' O '));
      expect(probes).toHaveLength(1);
      for (const probe of probes) expect(probe).toMatch(/\) <\/dev\/null 2>&1 \| base64/);
    });

    it('come from file probes that read an empty stdin too, never the script', async () => {
      // cmp and diff read files the student made, which can link to /dev/stdin
      mockGetSessionView.mockReturnValue(lessonView('cp'));
      answer('');
      await runTerminalTests('user:1', 'sid', 'linux', 'cp');
      const script: string = mockDockerExec.mock.calls[0][2];
      expect(script).toContain('cmp -s');
      expect(script).toContain('diff -rq');
      const probes = script.split('\n').filter((line) => line.startsWith('if '));
      expect(probes.length).toBeGreaterThan(1);
      for (const probe of probes) {
        expect(probe).toMatch(/^if \{ .*; \} <\/dev\/null; then /);
      }
    });
  });

  it('covers files_equal + dirs_equal check messages (cp)', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('cp', {
        history: [
          'cp lantern-part1.txt lantern-part2.txt ~/.cache-sync/proof/',
          'cp -r finance ~/.cache-sync/proof/',
        ],
      }),
    );
    answer('0 P\n1 P\n2 P\n3 P\n');
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'cp');
    expect(res.status).toBe('passed');
    expect(res.checks.some((c) => c.messageKey === 'terminalTests.check.files_equal')).toBe(true);
    expect(res.checks.some((c) => c.messageKey === 'terminalTests.check.dirs_equal')).toBe(true);
  });

  it('covers the file_mode check message (chmod-numeric)', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('chmod-numeric', {
        history: [
          'chmod 700 ~/.cache-sync tools/collect.sh',
          'chmod 600 proof/hx-moves.txt proof/report.txt',
        ],
      }),
    );
    answer('0 P\n1 P\n2 P\n3 P\n');
    const res = await runTerminalTests('user:1', 'sid', 'linux', 'chmod-numeric');
    expect(res.status).toBe('passed');
    const shown = res.checks.filter((c) => c.messageKey === 'terminalTests.check.file_mode');
    expect(shown.length).toBeGreaterThan(0);
    // The path only: the expected value can be the mission's answer.
    for (const c of shown) expect(Object.keys(c.params ?? {})).toEqual(['path']);
  });

  describe('the file_contains check message (via a temporary fixture)', () => {
    const slug = 'zz-contains-fixture';
    const file = path.join(contentDir('linux'), `${slug}-tests.json`);

    beforeEach(() => {
      fs.writeFileSync(
        file,
        JSON.stringify({
          checks: [{ kind: 'file_contains', path: 'notes/errors.log', text: 'No such file' }],
        }),
      );
    });
    afterAll(() => {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    });

    it('shows the path only', async () => {
      mockGetSessionView.mockReturnValue(
        lessonView(slug, { history: ['ls ghost.txt 2> notes/errors.log'] }),
      );
      answer('0 P\n');
      const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
      expect(res.status).toBe('passed');
      const shown = res.checks.filter((c) => c.messageKey === 'terminalTests.check.file_contains');
      expect(shown.length).toBeGreaterThan(0);
      // The path only: the expected value can be the mission's answer.
      for (const c of shown) expect(Object.keys(c.params ?? {})).toEqual(['path']);
    });
  });

  it('covers dir_exists (mkdir) and path_absent (rm) checks', async () => {
    mockGetSessionView.mockReturnValue(
      lessonView('mkdir', {
        history: ['mkdir -p .cache-sync/notes .cache-sync/proof .cache-sync/tools'],
      }),
    );
    answer('0 P\n1 P\n2 P\n');
    expect((await runTerminalTests('user:1', 'sid', 'linux', 'mkdir')).status).toBe('passed');

    mockGetSessionView.mockReturnValue(
      lessonView('rm', {
        history: ['rm notes/draft-1.txt notes/draft-2.txt proof/copy-of-todo.txt'],
      }),
    );
    answer('0 P\n1 P\n2 P\n3 P\n4 P\n5 P\n');
    expect((await runTerminalTests('user:1', 'sid', 'linux', 'rm')).status).toBe('passed');
  });

  describe('path_exists check + empty rule (via a temporary fixture)', () => {
    const slug = 'zz-extra-fixture';
    const file = path.join(contentDir('linux'), `${slug}-tests.json`);

    beforeEach(() => {
      fs.writeFileSync(
        file,
        JSON.stringify({
          checks: [{ kind: 'path_exists', path: 'somefile' }],
          requires: [{ kind: 'command' }],
        }),
      );
    });
    afterAll(() => {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    });

    it('passes path_exists but fails the empty (no name/pattern) rule', async () => {
      mockGetSessionView.mockReturnValue(lessonView(slug, { history: ['ls'] }));
      answer('0 P\n');
      const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
      expect(
        res.checks.find((c) => c.messageKey === 'terminalTests.check.path_exists')?.passed,
      ).toBe(true);
      expect(res.status).toBe('failed');
    });
  });

  describe('absolute paths, empty command_output, pattern forbids (via a temporary fixture)', () => {
    const slug = 'zz-abs-fixture';
    const file = path.join(contentDir('linux'), `${slug}-tests.json`);

    beforeEach(() => {
      fs.writeFileSync(
        file,
        JSON.stringify({
          checks: [
            { kind: 'path_exists', path: '/etc/hostname' },
            { kind: 'command_output', cmd: 'true', expected: '' },
          ],
          forbids: [{ kind: 'command', pattern: 'rm\\s' }],
          requires: [{ kind: 'command', pattern: '^(?=.*\\bls\\b)(?=.*-l)' }],
        }),
      );
    });
    afterAll(() => {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    });

    it('handles an absolute path, an empty-data O verdict, and a pattern-only forbid', async () => {
      mockGetSessionView.mockReturnValue(lessonView(slug, { history: ['ls -l'] }));
      // Index 1 is an O verdict with no base64 payload -> decodes to ''.
      answer('0 P\n1 O\n');
      const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
      expect(res.status).toBe('passed');
      const forbid = res.checks.find((c) => c.messageKey === 'terminalTests.forbid.command');
      // Only the command's name, never the pattern that pins it.
      expect(forbid?.params?.name).toBe('rm');
      const require = res.checks.find((c) => c.messageKey === 'terminalTests.require.command');
      expect(require).toMatchObject({ passed: true, params: { name: 'ls' } });
    });
  });

  describe('forbids with neither name nor pattern (via a temporary fixture)', () => {
    const slug = 'zz-empty-forbid-fixture';
    const file = path.join(contentDir('linux'), `${slug}-tests.json`);

    beforeEach(() => {
      fs.writeFileSync(file, JSON.stringify({ forbids: [{ kind: 'command' }] }));
    });
    afterAll(() => {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    });

    it('falls back to an empty name and passes (an empty rule never matches)', async () => {
      mockGetSessionView.mockReturnValue(lessonView(slug, { history: ['ls'] }));
      const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
      expect(res.status).toBe('passed');
      const forbid = res.checks.find((c) => c.messageKey === 'terminalTests.forbid.command');
      expect(forbid?.params?.name).toBe('');
    });
  });

  describe('forbids (via a temporary fixture)', () => {
    const slug = 'zz-forbids-fixture';
    const file = path.join(contentDir('linux'), `${slug}-tests.json`);

    beforeEach(() => {
      fs.writeFileSync(
        file,
        JSON.stringify({
          requires: [{ kind: 'command', name: 'ls' }],
          forbids: [{ kind: 'command', name: 'rm' }],
        }),
      );
    });
    afterAll(() => {
      if (fs.existsSync(file)) fs.unlinkSync(file);
    });

    it('passes when the forbidden command is absent', async () => {
      mockGetSessionView.mockReturnValue(lessonView(slug, { history: ['ls'] }));
      const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
      expect(res.status).toBe('passed');
    });

    it('fails when the forbidden command was used', async () => {
      mockGetSessionView.mockReturnValue(lessonView(slug, { history: ['ls', 'rm junk.txt'] }));
      const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
      expect(res.status).toBe('failed');
      expect(res.checks.find((c) => c.messageKey === 'terminalTests.forbid.command')?.passed).toBe(
        false,
      );
    });
  });
});

describe('the printed check', () => {
  const slug = 'zz-printed-fixture';
  const file = path.join(contentDir('linux'), `${slug}-tests.json`);
  const write = (spec: TerminalTestsSpec) => fs.writeFileSync(file, JSON.stringify(spec));
  afterAll(() => {
    if (fs.existsSync(file)) fs.unlinkSync(file);
  });

  const run = async (history: string[], printed: (string | null)[]) => {
    mockGetSessionView.mockReturnValue(lessonView(slug, { history, printed }));
    return runTerminalTests('user:1', 'sid', 'linux', slug);
  };

  describe('exact (the default)', () => {
    beforeEach(() =>
      write({
        checks: [
          {
            kind: 'printed',
            by: { kind: 'command', name: 'tail' },
            expected: 'oxygen low\nairlock open',
          },
        ],
      }),
    );

    it('passes when the command printed those lines, on the server', async () => {
      const res = await run(['ls', 'tail -n 2 log'], ['log', '  oxygen low \nairlock open\n\n']);
      expect(res.status).toBe('passed');
      expect(mockDockerExec).not.toHaveBeenCalled();
    });

    it('fails when another command printed them', async () => {
      const res = await run(['echo "oxygen low\nairlock open"'], ['oxygen low\nairlock open']);
      expect(res.status).toBe('failed');
    });

    it('fails when the command printed other lines, more or fewer', async () => {
      for (const out of [
        'airlock open',
        'oxygen low\nairlock open\nall clear',
        'airlock open\noxygen low',
      ]) {
        expect((await run(['tail log'], [out])).status, out).toBe('failed');
      }
    });

    it('fails for a command whose output wasn’t kept (timed out, dropped)', async () => {
      expect((await run(['tail -n 2 log'], [null])).status).toBe('failed');
      // A kept project's earlier commands have no output beside them
      expect((await run(['tail -n 2 log'], [])).status).toBe('failed');
    });

    it('tells which command should have printed it, never what', async () => {
      const res = await run(['tail log'], ['nothing']);
      expect(res.checks).toEqual([
        { passed: false, messageKey: 'terminalTests.check.printed', params: { name: 'tail' } },
      ]);
      expect(JSON.stringify(res)).not.toMatch(/oxygen|airlock/);
    });
  });

  describe('contains, by a pattern', () => {
    beforeEach(() =>
      write({
        checks: [
          {
            kind: 'printed',
            by: { kind: 'command', pattern: '^grep\\s.*-i' },
            expected: 'ERROR disk full\nerror fan stopped',
            match: 'contains',
          },
        ],
      }),
    );

    it('passes when every expected line is among the printed ones', async () => {
      const res = await run(
        ['grep -i error log'],
        ['error fan stopped\nsome other line\nERROR disk full'],
      );
      expect(res.status).toBe('passed');
      expect(res.checks[0].params).toEqual({ name: 'grep' });
    });

    it('fails when a line is missing, or the pattern doesn’t match the command', async () => {
      expect((await run(['grep -i error log'], ['ERROR disk full'])).status).toBe('failed');
      expect((await run(['grep error log'], ['ERROR disk full\nerror fan stopped'])).status).toBe(
        'failed',
      );
    });
  });

  describe('paths', () => {
    beforeEach(() =>
      write({
        checks: [
          {
            kind: 'printed',
            by: { kind: 'command', name: 'find' },
            expected: 'ops/old/plan.txt\ndata/plan.txt',
            match: 'paths',
          },
        ],
      }),
    );

    it('passes on the same paths in any order, from wherever they were typed', async () => {
      for (const out of [
        'ops/old/plan.txt\ndata/plan.txt',
        './data/plan.txt\n./ops/old/plan.txt',
        '/home/student/halvenor/ops/old/plan.txt\n/home/student/halvenor/data/plan.txt',
      ]) {
        expect((await run(['find . -name plan.txt'], [out])).status, out).toBe('passed');
      }
    });

    it('fails on a path more or less, or a name that only ends the same', async () => {
      for (const out of [
        './data/plan.txt',
        './data/plan.txt\n./ops/old/plan.txt\n./ops/plan.txt',
        './data/plan.txt\n./ops/gold/plan.txt',
        './data/myplan.txt\n./ops/old/plan.txt',
        './data/plan.txt\n./data/plan.txt',
      ]) {
        expect((await run(['find . -name plan.txt'], [out])).status, out).toBe('failed');
      }
    });
  });

  describe('ends', () => {
    beforeEach(() =>
      write({
        checks: [
          {
            kind: 'printed',
            by: { kind: 'command', pattern: '^ls\\s+-\\S*l' },
            expected: 'salaries.txt',
            match: 'ends',
          },
        ],
      }),
    );

    it('passes when a printed line ends with each expected one, after a space or a /', async () => {
      const long =
        'total 8\n---------- 1 student student 9 Nov  2 09:00 salaries.txt\n-rw-r--r-- 1 student student 4 Nov  2 09:00 notes.txt';
      expect((await run(['ls -l'], [long])).status).toBe('passed');
      expect((await run(['ls -l vault'], ['vault/salaries.txt'])).status).toBe('passed');
    });

    it('fails on a name that only ends the same, or another command', async () => {
      expect(
        (await run(['ls -l'], ['-rw------- 1 student student 9 Nov  2 old-salaries.txt'])).status,
      ).toBe('failed');
      expect((await run(['ls'], ['salaries.txt'])).status).toBe('failed');
    });
  });
});

describe('the head lesson', () => {
  const check = loadTerminalTestsSpec('linux', 'head')!.checks![0];
  const shown = check.kind === 'printed' ? check.expected : '';

  it('passes on head’s six lines and fails without head, in both languages', async () => {
    const solution = fs.readFileSync(path.join(contentDir('linux'), 'head-solution.md'), 'utf8');
    expect(solution).toContain('head -n 6 clients.csv');
    expect(shown.split('\n')).toHaveLength(6);
    for (const lang of ['en', 'ro'] as const) {
      mockGetSessionView.mockReturnValue(
        lessonView('head', { history: ['head -n 6 clients.csv'], printed: [shown] }, lang),
      );
      expect((await runTerminalTests('user:1', 'sid', 'linux', 'head')).status).toBe('passed');
      for (const other of [
        'sed -n 1,6p clients.csv',
        'sed -n 1,6p clients.csv; head /dev/null',
        'sed -n 1,6p clients.csv | head',
        'cat clients.csv && head -n 6 clients.csv',
        'head -n 6 <(sed -n 1,6p clients.csv) clients.csv',
      ]) {
        mockGetSessionView.mockReturnValue(
          lessonView('head', { history: [other], printed: [shown] }, lang),
        );
        expect((await runTerminalTests('user:1', 'sid', 'linux', 'head')).status).toBe('failed');
      }
    }
  });

  it('takes head by its full path or in a subshell', async () => {
    for (const command of ['/usr/bin/head -n 6 clients.csv', '(head -n 6 clients.csv)']) {
      mockGetSessionView.mockReturnValue(
        lessonView('head', { history: [command], printed: [shown] }),
      );
      expect((await runTerminalTests('user:1', 'sid', 'linux', 'head')).status).toBe('passed');
    }
  });
});

describe('what a command rule shows', () => {
  it('names a command, never a file or a word the pattern searches for', () => {
    const wrong: string[] = [];
    for (const { file, spec } of linuxSpecs()) {
      for (const rule of [...(spec.requires ?? []), ...(spec.forbids ?? [])]) {
        const label = ruleLabel(rule);
        const command = /^[a-z][\w-]*$/.test(label) || label === '>' || label === '>>';
        const fileName = rule.pattern?.includes(`${label}\\.`);
        if (!command || fileName) wrong.push(`${path.basename(file)}: ${label}`);
      }
    }
    expect(wrong).toEqual([]);
  });
});

describe('the kill lesson', () => {
  it('takes every way of sending SIGKILL, and nothing politer', () => {
    for (const lang of ['en', 'ro'] as const) {
      const rule = loadTerminalTestsSpec('linux', 'kill', lang)!.requires![0];
      const re = new RegExp(rule.pattern!);
      for (const ok of [
        'kill -9 31',
        'kill -KILL 31',
        'kill -SIGKILL 31',
        'kill -s KILL 31',
        'kill -s SIGKILL 31',
        'kill -s 9 31',
        'kill -n 9 31',
        '/bin/kill --signal KILL 31',
      ]) {
        expect(re.test(ok), ok).toBe(true);
      }
      for (const no of ['kill 31', 'kill -15 31', 'kill -s TERM 31', 'pkill -9 export-clients']) {
        expect(re.test(no), no).toBe(false);
      }
    }
  });
});

describe('what a check shows', () => {
  it('shows a check by its label when the spec gives one', () => {
    expect(
      checkMessage({
        kind: 'command_output',
        cmd: 'git -C site log -1 --format=%an',
        expected: 'You',
        label: 'Your commit is the newest on main',
      }),
    ).toEqual({
      messageKey: 'terminalTests.check.label',
      params: { label: 'Your commit is the newest on main' },
    });
  });

  it('shows a probe only by the one file it reads, never its search or count', () => {
    expect(probedFile("grep -vc '^45.9.148.3 ' report/intruder.txt")).toBe('report/intruder.txt');
    expect(probedFile('grep -c Fikus shop/clean.csv')).toBe('shop/clean.csv');
    expect(probedFile('wc -l < report/not-found.txt')).toBe('report/not-found.txt');
    expect(probedFile("tail -n 1 x/top.txt | awk '{print $11}'")).toBe('x/top.txt');
    // Several paths can be what the student had to find
    expect(probedFile('ls phone/2022 phone/2023 phone/2024')).toBeNull();
    expect(probedFile("ps -eo args= | grep -c '^/usr/bin/nav-computer'")).toBeNull();
  });

  it('never hands over a probe, what was to be printed or the original a copy is checked against', () => {
    const leaks: string[] = [];
    for (const { file, spec } of linuxSpecs()) {
      for (const check of spec.checks ?? []) {
        if (check.kind === 'script') continue;
        const shown = Object.values(checkMessage(check).params ?? {});
        if (check.kind === 'command_output' && shown.some((v) => v === check.cmd)) {
          leaks.push(`${path.basename(file)}: ${check.cmd}`);
        }
        if (check.kind === 'files_equal' && shown.includes(check.a)) {
          leaks.push(`${path.basename(file)}: ${check.a}`);
        }
        if (
          check.kind === 'printed' &&
          check.expected
            .split('\n')
            .some((line) => line.trim() && shown.some((v) => v.includes(line.trim())))
        ) {
          leaks.push(`${path.basename(file)}: ${check.expected}`);
        }
      }
    }
    expect(leaks).toEqual([]);
  });
});

describe('the script check', () => {
  const slug = 'zz-script-fixture';
  const file = path.join(contentDir('linux'), `${slug}-tests.json`);
  afterAll(() => {
    if (fs.existsSync(file)) fs.unlinkSync(file);
  });

  const cases = [
    {
      name: 'a folder with no keys in it',
      files: [{ path: 'data/a.conf', content: 'port=80\n' }],
      args: ['data'],
      expected: '',
    },
    {
      name: 'a folder with one key',
      files: [{ path: 'data/b.conf', content: 'password=hunter2\n' }],
      args: ['data'],
      expected: 'data/b.conf',
    },
    { name: 'no folder given', expected: 'usage: find-keys.sh FOLDER', exit: 2 },
  ];
  const check = { kind: 'script' as const, path: 'tools/find-keys.sh', cases };

  const run = async (runs: unknown[], spec: TerminalTestsSpec = { checks: [check] }) => {
    fs.writeFileSync(file, JSON.stringify(spec));
    mockRunScripts.mockResolvedValue([runs]);
    mockGetSessionView.mockReturnValue(lessonView(slug));
    return runTerminalTests('user:1', 'sid', 'linux', slug);
  };

  it('passes when every case printed its lines and ended as asked, judged on the server', async () => {
    const res = await run([
      { stdout: '', status: 0 },
      { stdout: '  data/b.conf \n\n', status: 0 },
      { stdout: 'usage: find-keys.sh FOLDER\n', status: 2 },
    ]);
    expect(res.status).toBe('passed');
    expect(res.checks.map((c) => c.params?.name)).toEqual(cases.map((c) => c.name));
    expect(mockRunScripts).toHaveBeenCalledWith(
      expect.objectContaining({ containerId: 'container-abc' }),
      [check],
      expect.any(Number),
    );
  });

  it('shows a line per case with its name alone', async () => {
    const res = await run([null, null, null]);
    expect(res.status).toBe('failed');
    expect(res.checks).toEqual(
      cases.map((c) => ({
        passed: false,
        messageKey: 'terminalTests.check.script',
        params: { name: c.name },
      })),
    );
  });

  it('fails a case on other lines, another exit status, or no answer', async () => {
    const res = await run([
      { stdout: 'data/a.conf', status: 0 },
      { stdout: 'data/b.conf', status: 1 },
      null,
    ]);
    expect(res.checks.map((c) => c.passed)).toEqual([false, false, false]);
  });

  it('never takes a verdict from what the script printed', async () => {
    const res = await run([
      { stdout: 'PASSED\nall tests passed', status: 0 },
      { stdout: 'data/b.conf', status: 0 },
      { stdout: 'usage: find-keys.sh FOLDER', status: 2 },
    ]);
    expect(res.checks.map((c) => c.passed)).toEqual([false, true, true]);
  });

  it('runs the scripts after the state probes, with what is left of the check’s time', async () => {
    const order: string[] = [];
    mockDockerExec.mockImplementation(async (_a: string[], _t: number, script: string) => {
      order.push('probes');
      const secret = script.match(/'([0-9a-f]{32}) \d+ /)![1];
      return `${secret} 0 P`;
    });
    mockRunScripts.mockImplementation(async () => {
      order.push('scripts');
      return [[{ stdout: '', status: 0 }]];
    });
    fs.writeFileSync(
      file,
      JSON.stringify({
        checks: [
          { kind: 'file_exists', path: 'tools/find-keys.sh' },
          { ...check, cases: [cases[0]] },
        ],
      }),
    );
    mockGetSessionView.mockReturnValue(lessonView(slug));
    const res = await runTerminalTests('user:1', 'sid', 'linux', slug);
    expect(order).toEqual(['probes', 'scripts']);
    expect(res.status).toBe('passed');
    const budget = mockRunScripts.mock.calls[0][2] as number;
    expect(budget).toBeGreaterThan(11_000);
    expect(budget).toBeLessThanOrEqual(12_000);
  });

  it('refuses a broken script check before running anything', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    await expect(run([], { checks: [{ ...check, path: '../../etc/passwd' }] })).rejects.toThrow(
      'Could not check your work',
    );
    expect(mockRunScripts).not.toHaveBeenCalled();
  });

  it('finds what is wrong with a script check', () => {
    expect(scriptCheckProblems(check)).toEqual([]);
    const name = (n: number) => ({ name: `case ${n}`, expected: '' });
    const problems = scriptCheckProblems({
      kind: 'script',
      path: 'tools/../x.sh',
      cases: [
        { name: '', expected: '' },
        { name: 'twice', expected: '' },
        { name: 'twice', expected: '' },
        { name: 'files', expected: '', files: [{ path: '/etc/x', content: '' }] },
        { name: 'exit', expected: '', exit: 300 },
        { name: 'big', expected: '', stdin: 'x'.repeat(64 * 1024 + 1) },
        { name: 'arg', expected: '', args: ['a\0b'] },
        name(8),
        name(9),
      ],
    });
    expect(problems).toEqual([
      "the script's path tools/../x.sh",
      '9 cases, 1 to 8 allowed',
      'case name (no name)',
      'two cases named twice',
      'files: file /etc/x',
      'exit: exit 300',
      'big: 65537 bytes of input',
      'arg: an argument',
    ]);
  });

  it('keeps every lesson’s script checks to their limits', () => {
    const wrong: string[] = [];
    for (const { file: specFile, spec } of linuxSpecs()) {
      for (const c of spec.checks ?? []) {
        if (c.kind !== 'script') continue;
        for (const problem of scriptCheckProblems(c)) {
          wrong.push(`${path.basename(specFile)}: ${problem}`);
        }
      }
    }
    expect(wrong).toEqual([]);
  });
});

describe('runProjectTerminalTests', () => {
  it('throws 404 for a slug that is not a Linux project, before any session lookup', async () => {
    for (const slug of ['library-desk', 'no-such-project', '../lessons/linux/cd']) {
      await expect(runProjectTerminalTests('user:1', 'sid', slug)).rejects.toThrow(
        'This project has no tests',
      );
    }
    expect(mockGetSessionView).not.toHaveBeenCalled();
  });

  it('judges only a session started for that project', async () => {
    mockGetSessionView.mockReturnValue(view({ project: 'photo-archive' }));
    await expect(runProjectTerminalTests('user:1', 'sid', 'downloads-cleanup')).rejects.toThrow(
      'Session not found',
    );
    mockGetSessionView.mockReturnValue(view());
    await expect(runProjectTerminalTests('user:1', 'sid', 'downloads-cleanup')).rejects.toThrow(
      'Session not found',
    );
    expect(mockDockerExec).not.toHaveBeenCalled();
  });

  it('runs the project’s checks and command rules on its session', async () => {
    mockGetSessionView.mockReturnValue(
      view({ project: 'downloads-cleanup', history: ['mv a b', 'rm c', 'find .'] }),
    );
    answer('');
    const res = await runProjectTerminalTests('user:1', 'sid', 'downloads-cleanup');
    expect(res.status).toBe('failed');
    expect(mockDockerExec).toHaveBeenCalledOnce();
    const rules = res.checks.filter((c) => c.messageKey === 'terminalTests.require.command');
    expect(rules.length).toBeGreaterThan(0);
    expect(rules.every((c) => c.passed)).toBe(true);
  });
});

describe('a lesson check on a project session', () => {
  it('is refused, so a project’s files never finish a lesson', async () => {
    mockGetSessionView.mockReturnValue(view({ project: 'downloads-cleanup' }));
    await expect(runTerminalTests('user:1', 'sid', 'linux', 'cd')).rejects.toThrow(
      'Session not found',
    );
  });
});

// The probes' git, on the host's git: a repository whose settings would run
// programs of the student's on a read runs none of them under PROBE_GIT
describe.skipIf(!fs.existsSync('/usr/bin/git'))('the probes’ git', () => {
  function trapped() {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'probe-git-'));
    const marks = path.join(dir, 'marks');
    const trap = path.join(dir, 'trap.sh');
    fs.writeFileSync(trap, `#!/bin/sh\necho ran >> ${marks}\nexit 1\n`, { mode: 0o755 });
    const git = (...args: string[]) =>
      execFileSync('/usr/bin/git', ['-C', path.join(dir, 'repo'), ...args], {
        env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' },
      });
    execFileSync('/usr/bin/git', ['init', '-q', path.join(dir, 'repo')]);
    fs.writeFileSync(path.join(dir, 'repo', 'a.txt'), 'a\n');
    git('add', 'a.txt');
    git('-c', 'user.name=A', '-c', 'user.email=a@example.com', 'commit', '-q', '-m', 'one');
    for (const [key, value] of [
      ['core.fsmonitor', trap],
      ['log.showSignature', 'true'],
      ['gpg.program', trap],
      ['core.pager', trap],
      ['core.hooksPath', dir],
    ]) {
      git('config', key, value);
    }
    return { dir, marks };
  }

  const probe = (dir: string, command: string) =>
    execFileSync('bash', ['-c', `${PROBE_GIT}\ncd ${dir} && ${command}`], {
      env: { PATH: process.env.PATH, HOME: dir, GIT_CONFIG_NOSYSTEM: '1' },
      encoding: 'utf8',
    });

  it('runs no program of the repository’s settings on a read', () => {
    const { dir, marks } = trapped();
    // The trap works: git without the probe's settings runs it
    execFileSync('bash', ['-c', `cd ${dir} && git -C repo status --porcelain || true`], {
      env: { PATH: process.env.PATH, HOME: dir, GIT_CONFIG_NOSYSTEM: '1' },
    });
    expect(fs.existsSync(marks)).toBe(true);
    fs.rmSync(marks);

    const out = probe(
      dir,
      'git -C repo log --format=%s; git -C repo rev-parse HEAD; git -C repo ls-files; git -C repo status --porcelain',
    );
    expect(out).toContain('one');
    expect(out).toContain('a.txt');
    expect(fs.existsSync(marks)).toBe(false);
    fs.rmSync(dir, { recursive: true, force: true });
  });
});

// A Git lesson's probes read the student's repository, which the student
// wrote: a probe may only run git's read-only commands (under PROBE_GIT), and
// none that would run a program of theirs (an external diff, a textconv
// filter, a refresh of the index through fsmonitor), nor any other program
// than these plain readers
describe('the Git lessons’ probes', () => {
  const READS = new Set([
    'log',
    'rev-parse',
    'rev-list',
    'cat-file',
    'for-each-ref',
    'ls-files',
    'ls-tree',
    'check-ignore',
    'merge-base',
    'show-ref',
    'symbolic-ref',
    'config',
    'stash',
    'diff-index',
    'diff-tree',
    'tag',
    'branch',
    'remote',
  ]);
  const NEVER =
    /(?:^|\s)(?:-p|--patch|--stat|--ext-diff|--textconv|--filters|-m|--modified|--show-signature|--edit-description|-[dDmMcC]\b)(?=\s|$)/;
  const PROGRAMS = new Set([
    'git',
    'test',
    '[',
    'echo',
    'printf',
    'cat',
    'wc',
    'grep',
    'sort',
    'head',
    'tail',
    'tr',
    'cut',
    'true',
    'false',
  ]);

  function gitSpecs() {
    const dir = contentDir('git');
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('-tests.json'))
      .map((f) => ({
        file: f,
        spec: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as TerminalTestsSpec,
      }));
  }

  // The commands of a probe: split at ; && || | ( $( and ), a word in single
  // quotes read as Q (the shell runs nothing in it; one in double quotes
  // still runs its $( )), with -C <dir> and the redirections dropped
  function commandsOf(cmd: string): string[][] {
    return cmd
      .replace(/'[^']*'/g, 'Q')
      .split(/;|&&|\|\||\||\$\(|\(|\)/)
      .map((part) => part.replace(/\d?>\s*\S+/g, '').trim())
      .filter(Boolean)
      .map((part) => part.split(/\s+/));
  }

  it('run only git’s read-only commands, and no other program than plain readers', () => {
    const wrong: string[] = [];
    for (const { file, spec } of gitSpecs()) {
      for (const check of spec.checks ?? []) {
        if (check.kind !== 'command_output') continue;
        for (const words of commandsOf(check.cmd)) {
          if (!PROGRAMS.has(words[0])) wrong.push(`${file}: runs ${words[0]}`);
          if (words[0] !== 'git') continue;
          const rest = words[1] === '-C' ? words.slice(3) : words.slice(1);
          if (!READS.has(rest[0])) wrong.push(`${file}: git ${rest[0]}`);
          if (rest[0] === 'config' && rest[1] !== '--get' && rest[2] !== '--get')
            wrong.push(`${file}: git config writes`);
          if (rest[0] === 'stash' && rest[1] !== 'list')
            wrong.push(`${file}: git stash ${rest[1]}`);
          if (
            ['tag', 'branch', 'remote'].includes(rest[0]) &&
            rest.length > 1 &&
            !/^(?:-l|--list|-v|--format=\S+|--points-at|--merged|--no-merged|--show-current|get-url)$/.test(
              rest[1],
            )
          )
            wrong.push(`${file}: git ${rest.join(' ')}`);
          // cat-file's -p prints an object as it is (no textconv without
          // --textconv); everywhere else -p is a patch
          const options = rest.slice(1).filter((w) => !(rest[0] === 'cat-file' && w === '-p'));
          if (NEVER.test(` ${options.join(' ')}`)) wrong.push(`${file}: git ${rest.join(' ')}`);
        }
      }
    }
    expect(wrong).toEqual([]);
  });

  it('catch a probe that would run the student’s programs', () => {
    expect(commandsOf('git -C quiz status --porcelain')[0].slice(3)[0]).toBe('status');
    expect(READS.has('status')).toBe(false);
    expect(NEVER.test(' log -p')).toBe(true);
    expect(commandsOf('cd quiz && sh run.sh').map((w) => w[0])).toEqual(['cd', 'sh']);
  });
});
