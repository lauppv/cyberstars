import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { Project } from '@cyberstars/shared/projects';

vi.mock('../services/projectsService', () => ({ getCode: vi.fn(), saveCode: vi.fn() }));

const projectsService = await import('../services/projectsService');
const { useProjectCode, SAVE_EVERY_MS } = await import('./useProjectCode');

const project = { language: 'python', slug: 'shop' } as Project;
const KEY = 'cyberstars.project.python.shop';
const UNSAVED = `${KEY}.unsaved`;
const OWNER = `${KEY}.owner`;
const WRITER = { writer: expect.any(String), seq: expect.any(Number) };

function hidePage(hidden: boolean) {
  Object.defineProperty(document, 'hidden', { configurable: true, value: hidden });
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    value: hidden ? 'hidden' : 'visible',
  });
  document.dispatchEvent(new Event('visibilitychange'));
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  vi.mocked(projectsService.getCode).mockResolvedValue({ code: null });
  vi.mocked(projectsService.saveCode).mockResolvedValue(undefined);
});

afterEach(() => {
  vi.useRealTimers();
  hidePage(false);
});

describe('useProjectCode', () => {
  it('keeps a guest’s code on the device only', () => {
    localStorage.setItem(KEY, 'print(1)');
    const { result } = renderHook(() => useProjectCode(project, null));
    expect(result.current.code).toBe('print(1)');
    act(() => result.current.change('print(2)'));
    expect(localStorage.getItem(KEY)).toBe('print(2)');
    expect(localStorage.getItem(UNSAVED)).toBeNull();
    expect(projectsService.getCode).not.toHaveBeenCalled();
  });

  it('opens on the account’s code, over what the device kept', async () => {
    localStorage.setItem(KEY, 'old');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'from the account' });
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.code).toBe('from the account'));
    expect(localStorage.getItem(KEY)).toBe('from the account');
  });

  it('keeps the device’s newer work of the same student', async () => {
    localStorage.setItem(KEY, 'newer');
    localStorage.setItem(UNSAVED, '7');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'older' });
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(projectsService.getCode).toHaveBeenCalled());
    await act(async () => {});
    expect(result.current.code).toBe('newer');
  });

  it('keeps the device’s newer work when sign-in loads after the page', async () => {
    localStorage.setItem(KEY, 'newer');
    localStorage.setItem(UNSAVED, '7');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'older' });
    const { result, rerender } = renderHook(({ id }) => useProjectCode(project, id), {
      initialProps: { id: null as number | null },
    });
    rerender({ id: 7 });
    await waitFor(() => expect(projectsService.getCode).toHaveBeenCalled());
    await act(async () => {});
    expect(result.current.code).toBe('newer');
  });

  it('keeps what was typed while sign-in was loading', async () => {
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'older' });
    const { result, rerender } = renderHook(({ id }) => useProjectCode(project, id), {
      initialProps: { id: null as number | null },
    });
    act(() => result.current.change('typed'));
    rerender({ id: 7 });
    await waitFor(() => expect(projectsService.getCode).toHaveBeenCalled());
    await act(async () => {});
    expect(result.current.code).toBe('typed');
    expect(localStorage.getItem(UNSAVED)).toBe('7');
  });

  it('leaves another account’s unsaved work on the device out', async () => {
    localStorage.setItem(KEY, 'someone else’s');
    localStorage.setItem(UNSAVED, '8');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'mine' });
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.code).toBe('mine'));
    // The device holds this account's code now, which isn't the other's to send
    expect(localStorage.getItem(UNSAVED)).toBeNull();
  });

  it('never sends another student’s code to an account that has none', async () => {
    vi.useFakeTimers();
    localStorage.setItem(KEY, 'someone else’s');
    localStorage.setItem(OWNER, '8');
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    expect(result.current.code).toBe('');
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).not.toHaveBeenCalled();
    expect(localStorage.getItem(UNSAVED)).toBeNull();
  });

  it('marks who typed the code on the device', () => {
    const { result, rerender } = renderHook(({ id }) => useProjectCode(project, id), {
      initialProps: { id: 7 as number | null },
    });
    act(() => result.current.change('print(1)'));
    expect(localStorage.getItem(OWNER)).toBe('7');
    rerender({ id: null });
    act(() => result.current.change('print(2)'));
    expect(localStorage.getItem(OWNER)).toBeNull();
  });

  it('saves every five minutes only when the code changed', async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).not.toHaveBeenCalled();

    act(() => result.current.change('print(1)'));
    expect(localStorage.getItem(UNSAVED)).toBe('7');
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'print(1)',
      WRITER,
      false,
    );
    expect(localStorage.getItem(UNSAVED)).toBeNull();

    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).toHaveBeenCalledTimes(1);
  });

  it('sends code typed before the account kept it', async () => {
    vi.useFakeTimers();
    localStorage.setItem(KEY, 'print(1)');
    renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'print(1)',
      WRITER,
      false,
    );
  });

  it('keeps the change marked when the save fails, and tries again', async () => {
    vi.useFakeTimers();
    vi.mocked(projectsService.saveCode).mockRejectedValueOnce(new Error('down'));
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(localStorage.getItem(UNSAVED)).toBe('7');
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).toHaveBeenCalledTimes(2);
    expect(localStorage.getItem(UNSAVED)).toBeNull();
  });

  it('saves at once, outliving the page, when the student leaves the tab', async () => {
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => hidePage(true));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'print(1)',
      WRITER,
      true,
    );
  });

  it('numbers the saves of a tab, so the server keeps its newest', async () => {
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => result.current.save());
    act(() => result.current.change('print(2)'));
    await act(async () => hidePage(true));
    const [first, second] = vi.mocked(projectsService.saveCode).mock.calls.map((c) => c[3]);
    expect(second.writer).toBe(first.writer);
    expect(second.seq).toBeGreaterThan(first.seq);
  });

  it('saves when the page closes', async () => {
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => window.dispatchEvent(new Event('pagehide')));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'print(1)',
      WRITER,
      true,
    );
  });

  it('saves when the student leaves the project, and stays quiet with nothing new', async () => {
    const { result, unmount } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    await act(async () => hidePage(true));
    expect(projectsService.saveCode).not.toHaveBeenCalled();
    hidePage(false);
    act(() => result.current.change('print(1)'));
    unmount();
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'print(1)',
      WRITER,
      true,
    );
  });

  it('saves nothing on its own while the account’s code is unknown', async () => {
    vi.mocked(projectsService.getCode).mockRejectedValue(new Error('down'));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const { result, unmount } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.loadFailed).toBe(true));
    act(() => result.current.change('print(1)'));
    await act(async () => hidePage(true));
    expect(projectsService.saveCode).not.toHaveBeenCalled();

    // Save asks before replacing it
    await act(async () => result.current.save());
    expect(confirm).toHaveBeenCalled();
    expect(projectsService.saveCode).not.toHaveBeenCalled();
    unmount();
    confirm.mockRestore();
  });

  it('reads the account’s code again on Try again', async () => {
    vi.mocked(projectsService.getCode).mockRejectedValueOnce(new Error('down'));
    vi.mocked(projectsService.getCode).mockResolvedValueOnce({ code: 'mine' });
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.loadFailed).toBe(true));
    act(() => result.current.retryLoad());
    await waitFor(() => expect(result.current.code).toBe('mine'));
    expect(result.current.loadFailed).toBe(false);
  });

  it('saves on Save and says so', async () => {
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => result.current.save());
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'print(1)',
      WRITER,
      false,
    );
    expect(result.current.saved).toBe(true);
    expect(localStorage.getItem(UNSAVED)).toBeNull();
  });
});
