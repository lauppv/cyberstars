import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// The file panel's part of a session (#700), with docker and the sandbox's
// scripts mocked: terminal-session.service.test.ts runs them for real when the
// sandbox image is there.

const { dockerExec, files, gitState, repoMock, setup } = vi.hoisted(() => ({
  dockerExec: vi.fn(),
  files: { listFiles: vi.fn(), readFile: vi.fn(), writeFile: vi.fn() },
  gitState: { readGitState: vi.fn() },
  repoMock: { findTerminal: vi.fn(), saveTerminal: vi.fn(), deleteTerminal: vi.fn() },
  setup: { json: '' },
}));

vi.mock('@cyberstars-framework/sandbox/docker', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  dockerExec,
  killLeftovers: vi.fn(async () => {}),
}));
vi.mock('./terminal-files.js', () => files);
vi.mock('./git-state.js', () => gitState);
vi.mock('../repositories/projects.repository.js', () => repoMock);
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
vi.mock('@cyberstars/shared/projects', () => ({
  findProject: (language: string, slug: string) =>
    language === 'linux' && slug === 'tidy' ? { slug, language } : undefined,
}));
vi.mock('./paths.js', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./paths.js')>();
  return {
    ...actual,
    contentDir: (courseKey: string) =>
      courseKey === 'git' ? '/lessons/git' : actual.contentDir(courseKey),
  };
});

const {
  createSession,
  createProjectSession,
  execCommand,
  readSessionFile,
  saveSessionFile,
  tutorTerminalView,
  judgeSession,
  destroyAllSessions,
} = await import('./terminal-session.service.js');
const { sandbox } = await import('./sandbox.js');

// Takes every sandbox slot; the returned function gives them back
async function takeAllSlots(): Promise<Array<() => void>> {
  const { maxBusySlots } = sandbox.slots();
  return Promise.all(Array.from({ length: maxBusySlots }, () => sandbox.acquireSlot()));
}

const LISTED = { kind: 'files', entries: [{ path: 'a.txt', kind: 'file', version: '1:1' }] };
const REPO = { kind: 'none' };
// What `packFiles` reads back: a gzip's first bytes, then tar's exit status
const PACKED = `${Buffer.from([0x1f, 0x8b, 8, 0]).toString('base64')}\n0`;

let container = 0;
beforeEach(() => {
  vi.clearAllMocks();
  setup.json = JSON.stringify({ cwd: '/home/student', dirs: [], files: [], filePanel: true });
  dockerExec.mockImplementation(async (args: string[]) => {
    if (args[0] === 'run') return `container-${++container}`;
    if (args.includes('/tmp/.cwd') && args[1] !== '-i') return '/home/student';
    if (args.join(' ').includes('tar czf')) return PACKED;
    return '';
  });
  files.listFiles.mockResolvedValue(LISTED);
  files.readFile.mockResolvedValue({ kind: 'text', content: 'hi\n', version: '3:1' });
  files.writeFile.mockResolvedValue({ saved: true, version: '4:2' });
  gitState.readGitState.mockResolvedValue(REPO);
  repoMock.findTerminal.mockResolvedValue(null);
  repoMock.saveTerminal.mockResolvedValue(undefined);
});

afterEach(async () => {
  await destroyAllSessions();
});

describe('a session with the file panel', () => {
  it('lists the files as it starts and after every command', async () => {
    const info = await createSession('linux', 'test', 'user:1');
    expect(info.files).toEqual(LISTED);
    const result = await execCommand(info.sessionId, 'ls', 'user:1');
    expect(result.files).toEqual(LISTED);
    expect(files.listFiles).toHaveBeenCalledTimes(2);
    expect(files.listFiles).toHaveBeenLastCalledWith(`container-${container}`);
  });

  it('lists nothing without the setting', async () => {
    setup.json = JSON.stringify({ cwd: '/home/student', dirs: [], files: [] });
    const info = await createSession('linux', 'test', 'user:1');
    expect(info).not.toHaveProperty('files');
    expect(await execCommand(info.sessionId, 'ls', 'user:1')).not.toHaveProperty('files');
    expect(files.listFiles).not.toHaveBeenCalled();
    await expect(readSessionFile(info.sessionId, 'user:1', 'a.txt')).rejects.toMatchObject({
      statusCode: 403,
    });
  });

  it('opens a file in the session’s sandbox', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    expect(await readSessionFile(sessionId, 'user:1', 'a.txt')).toEqual({
      kind: 'text',
      content: 'hi\n',
      version: '3:1',
    });
    expect(files.readFile).toHaveBeenCalledWith(`container-${container}`, 'a.txt');
  });

  it('is "not found" for another owner’s session or one that’s gone', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    for (const [id, owner] of [
      [sessionId, 'guest:x'],
      ['no-such-session', 'user:1'],
    ]) {
      await expect(readSessionFile(id, owner, 'a.txt')).rejects.toMatchObject({
        statusCode: 404,
        message: 'Session not found',
      });
      await expect(saveSessionFile(id, owner, 'a.txt', 'x', '1:1')).rejects.toMatchObject({
        statusCode: 404,
      });
    }
    expect(files.readFile).not.toHaveBeenCalled();
    expect(files.writeFile).not.toHaveBeenCalled();
  });

  it('waits for no command: one running turns a read or a save away', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    let finish: (out: string) => void = () => {};
    dockerExec.mockImplementationOnce(() => new Promise<string>((resolve) => (finish = resolve)));
    const running = execCommand(sessionId, 'sleep 1', 'user:1');
    await vi.waitFor(() =>
      expect(dockerExec).toHaveBeenCalledWith(
        expect.arrayContaining(['bash', '-s']),
        expect.anything(),
        expect.anything(),
        { keepIndent: true },
      ),
    );
    await expect(readSessionFile(sessionId, 'user:1', 'a.txt')).rejects.toMatchObject({
      statusCode: 409,
    });
    await expect(saveSessionFile(sessionId, 'user:1', 'a.txt', 'x', '1:1')).rejects.toMatchObject({
      statusCode: 409,
    });
    finish('');
    await running;
    // And a save holds the session the same way
    let saved: (v: unknown) => void = () => {};
    files.writeFile.mockImplementationOnce(() => new Promise((resolve) => (saved = resolve)));
    const saving = saveSessionFile(sessionId, 'user:1', 'a.txt', 'x', '1:1');
    await vi.waitFor(() => expect(files.writeFile).toHaveBeenCalled());
    await expect(execCommand(sessionId, 'ls', 'user:1')).rejects.toThrow('already running');
    saved({ saved: true, version: '2:2' });
    await saving;
  });

  it('saves, then answers with the files as a command would', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    files.listFiles.mockClear();
    expect(await saveSessionFile(sessionId, 'user:1', 'a.txt', 'x\n', '1:1')).toEqual({
      saved: true,
      version: '4:2',
      files: LISTED,
    });
    expect(files.writeFile).toHaveBeenCalledWith(`container-${container}`, 'a.txt', 'x\n', '1:1');
    expect(files.listFiles).toHaveBeenCalledTimes(1);
    expect(gitState.readGitState).not.toHaveBeenCalled();
  });

  it('answers a save that didn’t happen with why, and nothing more', async () => {
    const { sessionId } = await createSession('linux', 'test', 'user:1');
    files.listFiles.mockClear();
    files.writeFile.mockResolvedValue({ saved: false, reason: 'changed' });
    expect(await saveSessionFile(sessionId, 'user:1', 'a.txt', 'x', null)).toEqual({
      saved: false,
      reason: 'changed',
    });
    expect(files.listFiles).not.toHaveBeenCalled();
    // The session is free again
    expect(await execCommand(sessionId, 'ls', 'user:1')).toHaveProperty('files');
  });

  it('reads a Git lesson’s repository again after a save, for the tutor only', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    gitState.readGitState.mockClear();
    const saved = await saveSessionFile(sessionId, 'user:1', 'a.txt', 'x', '1:1');
    expect(saved).toMatchObject({ saved: true });
    expect(saved).not.toHaveProperty('repo');
    expect(gitState.readGitState).toHaveBeenCalledWith(`container-${container}`, '/home/student');
  });

  it('keeps a signed-in student’s project after a save, its commands as they were', async () => {
    const { sessionId } = await createProjectSession('tidy', 'user:7', undefined, { userId: 7 });
    const saved = await saveSessionFile(sessionId, 'user:7', 'a.txt', 'x', '1:1');
    expect(saved).toMatchObject({ saved: true });
    expect(saved).not.toHaveProperty('notKept');
    const [userId, slug, lang, state] = repoMock.saveTerminal.mock.lastCall!;
    expect([userId, slug, lang, state.history]).toEqual([7, 'tidy', 'en', []]);

    repoMock.saveTerminal.mockRejectedValueOnce(new Error('db down'));
    vi.spyOn(console, 'error').mockImplementationOnce(() => {});
    expect(await saveSessionFile(sessionId, 'user:7', 'a.txt', 'y', '4:2')).toMatchObject({
      saved: true,
      notKept: 'failed',
    });
  });
});

describe('what the tutor gets of a lesson’s session (#734)', () => {
  const GIT = { courseKey: 'git', lessonSlug: 'test' };
  const DRAWN = {
    kind: 'repo',
    head: { branch: 'main', commit: 'a'.repeat(40) },
    commits: [{ id: 'a'.repeat(40), parents: [], subject: 'First' }],
    labels: [{ name: 'main', kind: 'branch', commit: 'a'.repeat(40) }],
    staged: [],
    changed: [{ path: 'a.txt', change: 'conflict' }],
    stashes: 0,
  };

  it('gives the repository the student has on screen and the saved file', async () => {
    gitState.readGitState.mockResolvedValue(DRAWN);
    const { sessionId } = await createSession('git', 'test', 'user:1');
    gitState.readGitState.mockClear();

    expect(await tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt')).toEqual({
      repo: DRAWN,
      file: { path: 'a.txt', content: 'hi\n' },
    });
    // The picture is the last one read, not a new read
    expect(gitState.readGitState).not.toHaveBeenCalled();
    expect(files.readFile).toHaveBeenCalledWith(`container-${container}`, 'a.txt');
  });

  it('follows the picture as commands and saves change it', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    expect(await tutorTerminalView(sessionId, 'user:1', GIT)).toEqual({ repo: REPO });
    gitState.readGitState.mockResolvedValue(DRAWN);
    await execCommand(sessionId, 'git status', 'user:1');
    expect(await tutorTerminalView(sessionId, 'user:1', GIT)).toEqual({ repo: DRAWN });
    gitState.readGitState.mockResolvedValue({ kind: 'unreadable' });
    await saveSessionFile(sessionId, 'user:1', 'a.txt', 'x', '1:1');
    expect(await tutorTerminalView(sessionId, 'user:1', GIT)).toEqual({
      repo: { kind: 'unreadable' },
    });
  });

  it('gives nothing of another owner’s session, another lesson’s or one that’s gone', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    files.readFile.mockClear();
    for (const [id, owner, lesson] of [
      [sessionId, 'user:2', GIT],
      [sessionId, 'guest:x', GIT],
      [sessionId, 'user:1', { courseKey: 'git', lessonSlug: 'other' }],
      [sessionId, 'user:1', { courseKey: 'linux', lessonSlug: 'test' }],
      ['no-such-session', 'user:1', GIT],
    ] as const) {
      expect(await tutorTerminalView(id, owner, lesson, 'a.txt')).toEqual({});
    }
    expect(files.readFile).not.toHaveBeenCalled();
  });

  it('gives no repository outside Git and no file without the panel', async () => {
    const linux = await createSession('linux', 'test', 'user:1');
    expect(
      await tutorTerminalView(linux.sessionId, 'user:1', {
        courseKey: 'linux',
        lessonSlug: 'test',
      }),
    ).toEqual({});
    setup.json = JSON.stringify({ cwd: '/home/student', dirs: [], files: [] });
    const git = await createSession('git', 'test', 'user:1');
    files.readFile.mockClear();
    expect(await tutorTerminalView(git.sessionId, 'user:1', GIT, 'a.txt')).toEqual({ repo: REPO });
    expect(files.readFile).not.toHaveBeenCalled();
  });

  it('leaves out a file that isn’t text, and doesn’t read one while a command runs', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    files.readFile.mockResolvedValueOnce({ kind: 'binary' });
    expect(await tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt')).toEqual({ repo: REPO });

    files.readFile.mockClear();
    let finish: (out: string) => void = () => {};
    dockerExec.mockImplementationOnce(() => new Promise<string>((resolve) => (finish = resolve)));
    const running = execCommand(sessionId, 'sleep 1', 'user:1');
    await vi.waitFor(() =>
      expect(dockerExec).toHaveBeenCalledWith(
        expect.arrayContaining(['bash', '-s']),
        expect.anything(),
        expect.anything(),
        { keepIndent: true },
      ),
    );
    expect(await tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt')).toEqual({ repo: REPO });
    expect(files.readFile).not.toHaveBeenCalled();
    finish('');
    await running;
  });

  it('doesn’t hold the session: a command typed during the read runs', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    let read: (v: unknown) => void = () => {};
    files.readFile.mockImplementationOnce(() => new Promise((resolve) => (read = resolve)));
    const view = tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt');
    await vi.waitFor(() => expect(files.readFile).toHaveBeenCalled());
    await expect(execCommand(sessionId, 'ls', 'user:1')).resolves.toHaveProperty('output');
    read({ kind: 'text', content: 'x', version: '1:1' });
    expect(await view).toMatchObject({ file: { path: 'a.txt', content: 'x' } });
  });

  it('waits only a moment for a slot on a busy server, then answers without the file', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    const held = await takeAllSlots();
    const timeout = vi.spyOn(AbortSignal, 'timeout').mockReturnValueOnce(AbortSignal.abort());
    try {
      expect(await tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt')).toEqual({ repo: REPO });
      expect(timeout).toHaveBeenCalledWith(2_000);
      expect(files.readFile).not.toHaveBeenCalled();
    } finally {
      timeout.mockRestore();
      held.forEach((release) => release());
    }
  });

  it('doesn’t read once a command took the session while the read waited for its slot', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    const held = await takeAllSlots();
    const view = tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt');
    const running = execCommand(sessionId, 'ls', 'user:1');
    held.forEach((release) => release());
    expect(await view).toEqual({ repo: REPO });
    expect(files.readFile).not.toHaveBeenCalled();
    await running;
  });

  it('lets the check judge only after the tutor’s read ends', async () => {
    const { sessionId } = await createSession('git', 'test', 'user:1');
    let read: (v: unknown) => void = () => {};
    files.readFile.mockImplementationOnce(() => new Promise((resolve) => (read = resolve)));
    const view = tutorTerminalView(sessionId, 'user:1', GIT, 'a.txt');
    await vi.waitFor(() => expect(files.readFile).toHaveBeenCalled());
    const judge = vi.fn(async () => 'passed');
    const judged = judgeSession(sessionId, 'user:1', judge);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(judge).not.toHaveBeenCalled();
    read({ kind: 'text', content: 'x', version: '1:1' });
    expect(await judged).toBe('passed');
    expect(await view).toMatchObject({ file: { path: 'a.txt', content: 'x' } });
  });
});
