import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';

const h = vi.hoisted(() => ({
  create: vi.fn(),
  createProject: vi.fn(),
  exec: vi.fn(),
  destroy: vi.fn(),
  read: vi.fn(),
  save: vi.fn(),
  touch: vi.fn(),
}));

vi.mock('react-i18next', () => ({ useTranslation: () => ({ i18n: { language: 'en' } }) }));
vi.mock('../services/terminalService', () => ({
  createTerminalSession: (...a: unknown[]) => h.create(...a),
  createProjectTerminalSession: (...a: unknown[]) => h.createProject(...a),
  execTerminalCommand: (...a: unknown[]) => h.exec(...a),
  destroyTerminalSession: (...a: unknown[]) => h.destroy(...a),
  readTerminalFile: (...a: unknown[]) => h.read(...a),
  saveTerminalFile: (...a: unknown[]) => h.save(...a),
  touchTerminalSession: (...a: unknown[]) => h.touch(...a),
}));

import i18next from 'i18next';
import { terminalText, useTerminalSession } from './useTerminalSession';

beforeEach(() => {
  vi.clearAllMocks();
  h.create.mockResolvedValue({ sessionId: 's1', cwd: '/home/student', intro: 'welcome' });
  h.createProject.mockResolvedValue({ sessionId: 'p1', cwd: '/home/student/downloads' });
  h.exec.mockResolvedValue({ output: 'hello', cwd: '/home/student' });
  h.destroy.mockResolvedValue(undefined);
  h.touch.mockResolvedValue(undefined);
});

describe('useTerminalSession', () => {
  it("opens a Linux project's sandbox by its slug", async () => {
    const { result } = renderHook(() =>
      useTerminalSession('linux', 'downloads-cleanup', undefined, 'project'),
    );

    await waitFor(() => expect(result.current.isReady).toBe(true));
    expect(h.createProject).toHaveBeenCalledWith('downloads-cleanup', 'en', false);
    expect(h.create).not.toHaveBeenCalled();
    expect(result.current.cwd).toBe('/home/student/downloads');
  });

  it('fires onCommandRun after a successful command', async () => {
    const onCommandRun = vi.fn();
    const { result } = renderHook(() => useTerminalSession('linux', 'intro', onCommandRun));

    await waitFor(() => expect(result.current.isReady).toBe(true));
    await act(async () => {
      await result.current.execute('ls');
    });

    expect(h.exec).toHaveBeenCalledWith('s1', 'ls', expect.any(String));
    expect(onCommandRun).toHaveBeenCalledTimes(1);
  });

  it('does not fire onCommandRun when the command throws', async () => {
    h.exec.mockRejectedValueOnce(new Error('boom'));
    const onCommandRun = vi.fn();
    const { result } = renderHook(() => useTerminalSession('linux', 'intro', onCommandRun));

    await waitFor(() => expect(result.current.isReady).toBe(true));
    await act(async () => {
      await result.current.execute('bad');
    });

    expect(onCommandRun).not.toHaveBeenCalled();
  });

  it('works without an onCommandRun callback', async () => {
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));

    await waitFor(() => expect(result.current.isReady).toBe(true));
    await act(async () => {
      await result.current.execute('ls');
    });

    expect(result.current.lines.some((l) => l.text === 'hello')).toBe(true);
  });

  it('starts a project over from its own files on Reset', async () => {
    const { result } = renderHook(() =>
      useTerminalSession('linux', 'downloads-cleanup', undefined, 'project'),
    );
    await waitFor(() => expect(result.current.isReady).toBe(true));
    await act(async () => result.current.reset());
    expect(h.destroy).toHaveBeenCalledWith('p1');
    expect(h.createProject).toHaveBeenLastCalledWith('downloads-cleanup', 'en', true);
  });

  it('says once when the files couldn’t be kept, and again after they were', async () => {
    const { result } = renderHook(() =>
      useTerminalSession('linux', 'downloads-cleanup', undefined, 'project'),
    );
    await waitFor(() => expect(result.current.isReady).toBe(true));
    const notes = () => result.current.lines.filter((l) => l.type === 'system').map((l) => l.text);

    h.exec.mockResolvedValue({ output: '', cwd: '/home/student', notKept: 'tooBig' });
    await act(async () => result.current.execute('head -c 9999999 /dev/zero > big'));
    await act(async () => result.current.execute('ls'));
    expect(notes()).toEqual([expect.stringMatching(/too big to keep now \(more than 512 KB/)]);

    h.exec.mockResolvedValue({ output: '', cwd: '/home/student' });
    await act(async () => result.current.execute('rm big'));
    h.exec.mockResolvedValue({ output: '', cwd: '/home/student', notKept: 'failed' });
    await act(async () => result.current.execute('ls'));
    expect(notes()).toEqual([
      expect.stringMatching(/too big to keep/),
      expect.stringMatching(/couldn't be kept/),
    ]);
  });

  it.each([
    ['en', 'time', 'This command was still running after 5 seconds, so it was stopped.'],
    ['ro', 'time', 'Comanda încă rula după 5 secunde, așa că a fost oprită.'],
    ['en', 'output', 'This command printed too much, so the rest of its output was cut.'],
    ['ro', 'output', 'Comanda a afișat prea mult, așa că restul a fost tăiat.'],
    [
      'en',
      'killed',
      'This command was killed before it finished, most often because it used too much memory.',
    ],
    [
      'ro',
      'killed',
      'Comanda a fost oprită forțat înainte să se termine, de obicei pentru că a folosit prea multă memorie.',
    ],
  ])(
    'says in %s why a command was stopped (%s), after what it printed',
    async (lang, stopped, text) => {
      await i18next.changeLanguage(lang);
      try {
        const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
        await waitFor(() => expect(result.current.isReady).toBe(true));
        h.exec.mockResolvedValue({ output: 'hi', cwd: '/home/student', stopped });
        await act(async () => result.current.execute('echo hi; sleep 6'));
        expect(result.current.lines.slice(-2)).toEqual([
          { type: 'output', text: 'hi' },
          { type: 'stopped', text },
        ]);
        // The tutor reads why too, or it takes the command for a finished one
        expect(terminalText(result.current.lines)).toBe(`$ echo hi; sleep 6\nhi\n${text}`);
      } finally {
        await i18next.changeLanguage('en');
      }
    },
  );

  it('drops an answer that comes after the lesson changed', async () => {
    const filesA = { kind: 'files', entries: [{ path: 'a', kind: 'file', version: '1:1' }] };
    const filesB = { kind: 'files', entries: [{ path: 'b', kind: 'file', version: '1:1' }] };
    h.create.mockResolvedValueOnce({ sessionId: 'a', cwd: '/home/student', files: filesA });
    let answer!: (r: unknown) => void;
    h.exec.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
    const { result, rerender } = renderHook(({ slug }) => useTerminalSession('git', slug), {
      initialProps: { slug: 'a' },
    });
    await waitFor(() => expect(result.current.files).toEqual(filesA));

    let pending!: Promise<void>;
    act(() => {
      pending = result.current.execute('git log');
    });
    h.create.mockResolvedValueOnce({ sessionId: 'b', cwd: '/home/student', files: filesB });
    rerender({ slug: 'b' });
    await waitFor(() => expect(result.current.files).toEqual(filesB));

    await act(async () => {
      answer({ output: 'from a', cwd: '/tmp', files: filesA });
      await pending;
    });
    expect(result.current.files).toEqual(filesB);
    expect(result.current.cwd).toBe('/home/student');
    expect(result.current.lines.map((l) => l.text)).not.toContain('from a');
    expect(result.current.isExecuting).toBe(false);
  });
});

describe('useTerminalSession: the file panel', () => {
  const listed = (path: string, version: string) => ({
    kind: 'files' as const,
    entries: [{ path, kind: 'file' as const, version }],
  });

  it('has no files without the panel, and the session’s after every command with it', async () => {
    const plain = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(plain.result.current.isReady).toBe(true));
    expect(plain.result.current.files).toBeUndefined();

    h.create.mockResolvedValue({
      sessionId: 's2',
      cwd: '/home/student',
      files: listed('a', '1:1'),
    });
    h.exec.mockResolvedValue({ output: '', cwd: '/home/student', files: listed('a', '2:2') });
    const { result } = renderHook(() => useTerminalSession('git', 'conflict'));
    await waitFor(() => expect(result.current.files).toEqual(listed('a', '1:1')));
    await act(async () => {
      await result.current.execute('echo x > a');
    });
    expect(result.current.files).toEqual(listed('a', '2:2'));
  });

  it('opens and saves in the session, the save bringing the files', async () => {
    h.read.mockResolvedValue({ kind: 'text', content: 'hi', version: '2:1' });
    h.save.mockResolvedValue({
      saved: true,
      version: '3:2',
      files: listed('a', '3:2'),
    });
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));

    await act(async () => {
      expect(await result.current.readFile('a')).toEqual({
        kind: 'text',
        content: 'hi',
        version: '2:1',
      });
    });
    expect(h.read).toHaveBeenCalledWith('s1', 'a');
    await act(async () => {
      await result.current.saveFile('a', 'new', '2:1');
    });
    expect(h.save).toHaveBeenCalledWith('s1', 'a', 'new', '2:1');
    expect(result.current.files).toEqual(listed('a', '3:2'));
    expect(result.current.isSaving).toBe(false);
  });

  it('says once when a save couldn’t keep a project’s files', async () => {
    h.save.mockResolvedValue({
      saved: true,
      version: '3:2',
      files: listed('a', '3:2'),
      notKept: 'tooBig',
    });
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));
    await act(async () => {
      await result.current.saveFile('a', 'x', '1:1');
      await result.current.saveFile('a', 'y', '3:2');
    });
    const notes = result.current.lines.filter((l) => l.text.includes('too big to keep'));
    expect(notes).toHaveLength(1);
  });

  it('leaves the files as they were when a save didn’t happen', async () => {
    h.create.mockResolvedValue({
      sessionId: 's1',
      cwd: '/home/student',
      files: listed('a', '1:1'),
    });
    h.save.mockResolvedValue({ saved: false, reason: 'changed' });
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.files).toBeDefined());
    let answer: unknown;
    await act(async () => {
      answer = await result.current.saveFile('a', 'x', '0:0');
    });
    expect(answer).toEqual({ saved: false, reason: 'changed' });
    expect(result.current.files).toEqual(listed('a', '1:1'));
  });

  it('sends a read after the command before it, never beside it', async () => {
    let finish: (v: unknown) => void = () => {};
    h.exec.mockImplementationOnce(() => new Promise((resolve) => (finish = resolve)));
    h.read.mockResolvedValue({ kind: 'gone' });
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));

    let running: Promise<void> = Promise.resolve();
    let reading: Promise<unknown> = Promise.resolve();
    act(() => {
      running = result.current.execute('sleep 1');
      reading = result.current.readFile('a');
    });
    await waitFor(() => expect(h.exec).toHaveBeenCalled());
    expect(h.read).not.toHaveBeenCalled();
    await act(async () => {
      finish({ output: '', cwd: '/home/student' });
      await running;
      await reading;
    });
    expect(h.read).toHaveBeenCalledTimes(1);
  });

  it('runs work given to inTurn, such as a check, after a save on its way', async () => {
    let finish: (v: unknown) => void = () => {};
    h.save.mockImplementationOnce(() => new Promise((resolve) => (finish = resolve)));
    const check = vi.fn().mockResolvedValue('passed');
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));

    let saving: Promise<unknown> = Promise.resolve();
    let checking: Promise<unknown> = Promise.resolve();
    act(() => {
      saving = result.current.saveFile('a', 'x', 'v1');
      checking = result.current.inTurn(check);
    });
    await waitFor(() => expect(h.save).toHaveBeenCalled());
    expect(check).not.toHaveBeenCalled();
    await act(async () => {
      finish({ saved: false, reason: 'changed' });
      await saving;
    });
    await expect(checking).resolves.toBe('passed');
    expect(check).toHaveBeenCalledTimes(1);
  });

  it('tells the server the editor is in use at most once a minute', async () => {
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));
    const now = vi.spyOn(Date, 'now').mockReturnValue(1_000_000);
    result.current.keepAlive();
    result.current.keepAlive();
    expect(h.touch).toHaveBeenCalledTimes(1);
    expect(h.touch).toHaveBeenCalledWith('s1');
    now.mockReturnValue(1_000_000 + 60_000);
    result.current.keepAlive();
    expect(h.touch).toHaveBeenCalledTimes(2);
    now.mockRestore();
  });

  it('goes on after a command that failed', async () => {
    h.exec.mockRejectedValueOnce(new Error('boom'));
    h.read.mockResolvedValue({ kind: 'gone' });
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));
    await act(async () => {
      await result.current.execute('bad');
    });
    await act(async () => {
      expect(await result.current.readFile('a')).toEqual({ kind: 'gone' });
    });
  });

  it('drops an answer for a session left since, and does nothing without one', async () => {
    let answer: (v: unknown) => void = () => {};
    h.read.mockImplementationOnce(() => new Promise((resolve) => (answer = resolve)));
    h.save.mockImplementationOnce(() => new Promise((resolve) => (answer = resolve)));
    let n = 0;
    h.create.mockImplementation(async () => ({ sessionId: `s${++n}`, cwd: '/home/student' }));
    const { result } = renderHook(() => useTerminalSession('linux', 'intro'));
    await waitFor(() => expect(result.current.isReady).toBe(true));

    let read: Promise<unknown> = Promise.resolve();
    act(() => {
      read = result.current.readFile('a');
    });
    await act(async () => {
      await result.current.reset();
    });
    await act(async () => {
      answer({ kind: 'gone' });
      expect(await read).toBeNull();
    });

    let saved: Promise<unknown> = Promise.resolve();
    act(() => {
      saved = result.current.saveFile('a', 'x', null);
    });
    await act(async () => {
      await result.current.reset();
    });
    await act(async () => {
      answer({ saved: true, version: '1:1', files: listed('a', '1:1') });
      expect(await saved).toBeNull();
    });
  });
});
