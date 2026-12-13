import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';

const h = vi.hoisted(() => ({
  create: vi.fn(),
  createProject: vi.fn(),
  exec: vi.fn(),
  destroy: vi.fn(),
}));

vi.mock('react-i18next', () => ({ useTranslation: () => ({ i18n: { language: 'en' } }) }));
vi.mock('../services/terminalService', () => ({
  createTerminalSession: (...a: unknown[]) => h.create(...a),
  createProjectTerminalSession: (...a: unknown[]) => h.createProject(...a),
  execTerminalCommand: (...a: unknown[]) => h.exec(...a),
  destroyTerminalSession: (...a: unknown[]) => h.destroy(...a),
}));

import { useTerminalSession } from './useTerminalSession';

beforeEach(() => {
  vi.clearAllMocks();
  h.create.mockResolvedValue({ sessionId: 's1', cwd: '/home/student', intro: 'welcome' });
  h.createProject.mockResolvedValue({ sessionId: 'p1', cwd: '/home/student/downloads' });
  h.exec.mockResolvedValue({ output: 'hello', cwd: '/home/student' });
  h.destroy.mockResolvedValue(undefined);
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

  it('drops an answer that comes after the lesson changed', async () => {
    const repoA = {
      kind: 'repo',
      head: {},
      commits: [],
      labels: [],
      staged: [],
      changed: [],
      stashes: 1,
    };
    const repoB = { ...repoA, stashes: 2 };
    h.create.mockResolvedValueOnce({ sessionId: 'a', cwd: '/home/student', repo: repoA });
    let answer!: (r: unknown) => void;
    h.exec.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
    const { result, rerender } = renderHook(({ slug }) => useTerminalSession('git', slug), {
      initialProps: { slug: 'a' },
    });
    await waitFor(() => expect(result.current.repo).toEqual(repoA));

    let pending!: Promise<void>;
    act(() => {
      pending = result.current.execute('git log');
    });
    h.create.mockResolvedValueOnce({ sessionId: 'b', cwd: '/home/student', repo: repoB });
    rerender({ slug: 'b' });
    await waitFor(() => expect(result.current.repo).toEqual(repoB));

    await act(async () => {
      answer({ output: 'from a', cwd: '/tmp', repo: repoA });
      await pending;
    });
    expect(result.current.repo).toEqual(repoB);
    expect(result.current.cwd).toBe('/home/student');
    expect(result.current.lines.map((l) => l.text)).not.toContain('from a');
    expect(result.current.isExecuting).toBe(false);
  });
});
