import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// A lesson's playgrounds: their setups, the per-owner cap that never takes
// the mission's terminal for one, and no judge. Docker is mocked as in
// terminal-session.caps.test.ts, the lesson files as in the service's tests.

const { execFileMock, mockExistsSync, mockReadFileSync } = vi.hoisted(() => ({
  execFileMock: vi.fn(),
  mockExistsSync: vi.fn(),
  mockReadFileSync: vi.fn(),
}));

vi.mock('child_process', () => {
  const execFile = (...args: unknown[]) => execFileMock(...args);
  return { execFile, default: { execFile } };
});

vi.mock('fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('fs')>();
  const patched = {
    ...actual,
    existsSync: (...args: unknown[]) => mockExistsSync(...args),
    readFileSync: (...args: unknown[]) => mockReadFileSync(...args),
  };
  return { ...patched, default: patched };
});

const {
  loadPlayground,
  createPlaygroundSession,
  createSession,
  getSessionView,
  judgeSession,
  activeCount,
  destroyAllSessions,
} = await import('./terminal-session.service.js');
const { sandbox } = await import('./sandbox.js');

type DockerCb = (err: Error | null, stdout: string, stderr: string) => void;

const PLAY = {
  clean: { cwd: '/home/student/notes', dirs: ['notes'], files: [], commands: ['git init -q'] },
  other: { cwd: '/home/student', dirs: [], files: [] },
};

let counter = 0;
beforeEach(() => {
  vi.clearAllMocks();
  counter = 0;
  execFileMock.mockImplementation((_cmd: string, args: string[], _opts: unknown, cb: DockerCb) => {
    if (args[0] === 'run') {
      const id = `container-${++counter}`;
      setImmediate(() => cb(null, `${id}\n`, ''));
    } else cb(null, '', '');
  });
  mockExistsSync.mockImplementation((file: string) => file.endsWith('/git/git-status-play.json'));
  mockReadFileSync.mockImplementation(() => JSON.stringify(PLAY));
});

afterEach(async () => {
  await destroyAllSessions();
  await sandbox.drainAll();
});

function removed(): string[] {
  return execFileMock.mock.calls
    .map((c) => c[1] as string[])
    .filter((a) => a[0] === 'rm')
    .map((a) => a[2]);
}

describe('loadPlayground', () => {
  it('reads the named setup from the lesson’s -play.json', () => {
    expect(loadPlayground('git', 'git-status', 'clean')).toEqual(PLAY.clean);
    expect(mockReadFileSync.mock.lastCall?.[0]).toMatch(/lessons\/git\/git-status-play\.json$/);
  });

  it('is a 404 for a lesson without playgrounds or a name it doesn’t have', () => {
    for (const [slug, name] of [
      ['git-init', 'clean'],
      ['git-status', 'nope'],
      ['git-status', 'constructor'],
      ['git-status', 'toString'],
    ]) {
      expect(() => loadPlayground('git', slug, name)).toThrow(
        expect.objectContaining({ statusCode: 404, message: 'Playground not found' }),
      );
    }
  });

  it('reads no file for a slug or a name that isn’t one', () => {
    mockExistsSync.mockClear();
    for (const [slug, name] of [
      ['../linux/pwd', 'clean'],
      ['git-status', '../x'],
      ['git-status', 'Clean'],
    ]) {
      expect(() => loadPlayground('git', slug, name)).toThrow(
        expect.objectContaining({ statusCode: 404 }),
      );
    }
    expect(mockExistsSync).not.toHaveBeenCalled();
  });
});

describe('a playground’s session', () => {
  it('starts from its setup, with the repository’s picture, and names no lesson', async () => {
    const info = await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');
    expect(info.cwd).toBe('/home/student/notes');
    expect(info.repo).toBeDefined();
    expect(getSessionView(info.sessionId, 'user:p')?.lesson).toBeUndefined();
  });

  it('closes the owner’s other playground, never the lesson’s terminal', async () => {
    const lesson = await createSession('git', 'git-status', 'user:p');
    const first = await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');
    const second = await createPlaygroundSession('git', 'git-status', 'other', 'user:p');

    expect(activeCount()).toBe(2);
    expect(getSessionView(first.sessionId, 'user:p')).toBeNull();
    expect(getSessionView(second.sessionId, 'user:p')).not.toBeNull();
    expect(getSessionView(lesson.sessionId, 'user:p')).not.toBeNull();
  });

  it('goes first when a new terminal needs room among three', async () => {
    const a = await createSession('git', 'git-status', 'user:p');
    const play = await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');
    const b = await createSession('git', 'git-init', 'user:p');
    await createSession('git', 'git-add', 'user:p');

    expect(activeCount()).toBe(3);
    expect(getSessionView(play.sessionId, 'user:p')).toBeNull();
    expect(getSessionView(a.sessionId, 'user:p')).not.toBeNull();
    expect(getSessionView(b.sessionId, 'user:p')).not.toBeNull();
    expect(removed()).toContain('container-2');
  });

  it('takes its room from another lesson’s terminal, never the page’s', async () => {
    const page = await createSession('git', 'git-status', 'user:p');
    const init = await createSession('git', 'git-init', 'user:p');
    const add = await createSession('git', 'git-add', 'user:p');
    const play = await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');

    expect(activeCount()).toBe(3);
    expect(getSessionView(page.sessionId, 'user:p')).not.toBeNull();
    expect(getSessionView(init.sessionId, 'user:p')).toBeNull();
    expect(getSessionView(add.sessionId, 'user:p')).not.toBeNull();
    expect(getSessionView(play.sessionId, 'user:p')).not.toBeNull();
  });

  it('starts beside three terminals of its own lesson, closing none', async () => {
    const tabs = [
      await createSession('git', 'git-status', 'user:p'),
      await createSession('git', 'git-status', 'user:p'),
      await createSession('git', 'git-status', 'user:p'),
    ];
    await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');

    expect(activeCount()).toBe(4);
    for (const tab of tabs) expect(getSessionView(tab.sessionId, 'user:p')).not.toBeNull();
  });

  it('leaves another owner’s playground alone', async () => {
    const theirs = await createPlaygroundSession('git', 'git-status', 'clean', 'user:x');
    await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');
    expect(getSessionView(theirs.sessionId, 'user:x')).not.toBeNull();
  });

  it('gives the judge no lesson to check it against', async () => {
    const info = await createPlaygroundSession('git', 'git-status', 'clean', 'user:p');
    const lesson = await judgeSession(info.sessionId, 'user:p', async (view) => view.lesson);
    expect(lesson).toBeUndefined();
  });
});
