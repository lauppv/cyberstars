import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import type { Project } from '@cyberstars/shared/projects';

vi.mock('../services/projectsService', () => ({ getCode: vi.fn(), saveCode: vi.fn() }));

const projectsService = await import('../services/projectsService');
const { useProjectCode, hasDeviceCode, SAVE_EVERY_MS } = await import('./useProjectCode');

const project = { language: 'python', slug: 'shop' } as Project;
const KEY = 'cyberstars.project.python.shop';
const UNSAVED = `${KEY}.unsaved`;
const OWNER = `${KEY}.owner`;
const BASE = `${KEY}.base`;
const AT = '2026-11-30T09:00:00.000Z';
const SAVED_AT = '2026-11-30T09:05:00.000Z';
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
  vi.mocked(projectsService.getCode).mockResolvedValue({ code: null, updatedAt: null });
  vi.mocked(projectsService.saveCode).mockResolvedValue({ updatedAt: SAVED_AT });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  hidePage(false);
});

describe('useProjectCode', () => {
  it('keeps a Romanian page’s code apart, on the device and in the account', async () => {
    localStorage.setItem(KEY, 'list');
    vi.useFakeTimers();
    const { result } = renderHook(() => useProjectCode(project, 7, 'ro'));
    expect(result.current.code).toBe('');
    await act(async () => {});
    expect(projectsService.getCode).toHaveBeenCalledWith('python', 'shop', 'ro');
    act(() => result.current.change('lista'));
    expect(localStorage.getItem(`${KEY}.ro`)).toBe('lista');
    expect(localStorage.getItem(`${KEY}.ro.owner`)).toBe('7');
    expect(localStorage.getItem(KEY)).toBe('list');
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'ro',
      'lista',
      WRITER,
      false,
    );
  });

  it('tells whether the device holds this student’s code in a language', () => {
    expect(hasDeviceCode(project, 'en', 7)).toBe(false);
    localStorage.setItem(KEY, 'list');
    // Typed as a guest: the account takes it
    expect(hasDeviceCode(project, 'en', 7)).toBe(true);
    expect(hasDeviceCode(project, 'en', null)).toBe(true);
    expect(hasDeviceCode(project, 'ro', 7)).toBe(false);
    localStorage.setItem(OWNER, '8');
    expect(hasDeviceCode(project, 'en', 7)).toBe(false);
    expect(hasDeviceCode(project, 'en', 8)).toBe(true);
    expect(hasDeviceCode(project, 'en', null)).toBe(false);
  });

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
    vi.mocked(projectsService.getCode).mockResolvedValue({
      code: 'from the account',
      updatedAt: AT,
    });
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.code).toBe('from the account'));
    expect(localStorage.getItem(KEY)).toBe('from the account');
  });

  it('keeps the device’s newer work of the same student', async () => {
    localStorage.setItem(KEY, 'newer');
    localStorage.setItem(UNSAVED, '7');
    localStorage.setItem(BASE, AT);
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'older', updatedAt: AT });
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(projectsService.getCode).toHaveBeenCalled());
    await act(async () => {});
    expect(result.current.code).toBe('newer');
  });

  it('keeps the device’s newer work when sign-in loads after the page', async () => {
    localStorage.setItem(KEY, 'newer');
    localStorage.setItem(UNSAVED, '7');
    localStorage.setItem(BASE, AT);
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'older', updatedAt: AT });
    const { result, rerender } = renderHook(({ id }) => useProjectCode(project, id), {
      initialProps: { id: null as number | null },
    });
    rerender({ id: 7 });
    await waitFor(() => expect(projectsService.getCode).toHaveBeenCalled());
    await act(async () => {});
    expect(result.current.code).toBe('newer');
  });

  it('asks before the device’s work replaces code saved elsewhere since', async () => {
    localStorage.setItem(KEY, 'a week old');
    localStorage.setItem(UNSAVED, '7');
    localStorage.setItem(BASE, '2026-11-23T09:00:00.000Z');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'this week', updatedAt: AT });
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.code).toBe('this week'));
    expect(confirm).toHaveBeenCalled();
    expect(localStorage.getItem(UNSAVED)).toBeNull();
    expect(localStorage.getItem(BASE)).toBe(AT);
  });

  it('keeps the device’s work when the student says so, and sends it', async () => {
    vi.useFakeTimers();
    localStorage.setItem(KEY, 'mine here');
    localStorage.setItem(UNSAVED, '7');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'elsewhere', updatedAt: AT });
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    expect(result.current.code).toBe('mine here');
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'en',
      'mine here',
      WRITER,
      false,
    );
  });

  it('asks when the student typed on an old copy before the account’s code came', async () => {
    localStorage.setItem(KEY, 'old copy');
    localStorage.setItem(BASE, '2026-11-23T09:00:00.000Z');
    let answer: (v: { code: string; updatedAt: string }) => void = () => {};
    vi.mocked(projectsService.getCode).mockReturnValue(new Promise((r) => (answer = r)));
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { result } = renderHook(() => useProjectCode(project, 7));
    act(() => result.current.change('old copy + fix'));
    await act(async () => answer({ code: 'newer', updatedAt: AT }));
    expect(confirm).toHaveBeenCalled();
    expect(result.current.code).toBe('newer');
  });

  it('asks on Try again when the student typed while the account’s code was unknown', async () => {
    localStorage.setItem(KEY, 'old copy');
    vi.mocked(projectsService.getCode).mockRejectedValueOnce(new Error('down'));
    vi.mocked(projectsService.getCode).mockResolvedValueOnce({ code: 'newer', updatedAt: AT });
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { result } = renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(result.current.loadFailed).toBe(true));
    act(() => result.current.change('old copy + fix'));
    act(() => result.current.retryLoad());
    await waitFor(() => expect(result.current.code).toBe('newer'));
    expect(confirm).toHaveBeenCalled();
  });

  it('asks nothing when the device’s code is the account’s', async () => {
    localStorage.setItem(KEY, 'same');
    localStorage.setItem(UNSAVED, '7');
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'same', updatedAt: AT });
    const confirm = vi.spyOn(window, 'confirm');
    renderHook(() => useProjectCode(project, 7));
    await waitFor(() => expect(localStorage.getItem(UNSAVED)).toBeNull());
    expect(confirm).not.toHaveBeenCalled();
    expect(localStorage.getItem(BASE)).toBe(AT);
  });

  it('keeps what was typed while sign-in was loading', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'older', updatedAt: AT });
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
    vi.mocked(projectsService.getCode).mockResolvedValue({ code: 'mine', updatedAt: AT });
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

  it('never sends the last student’s code when another signs in on the page', async () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ id }) => useProjectCode(project, id), {
      initialProps: { id: 7 as number | null },
    });
    await act(async () => {});
    act(() => result.current.change('the first one’s'));
    // Signed out and another signed in from another tab
    rerender({ id: null });
    vi.mocked(projectsService.getCode).mockResolvedValue({
      code: 'the second one’s',
      updatedAt: AT,
    });
    const confirm = vi.spyOn(window, 'confirm');
    rerender({ id: 8 });
    await act(async () => {});
    expect(result.current.code).toBe('the second one’s');
    expect(confirm).not.toHaveBeenCalled();
    await act(async () => vi.advanceTimersByTime(SAVE_EVERY_MS));
    expect(projectsService.saveCode).not.toHaveBeenCalled();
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
      'en',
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
      'en',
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
      'en',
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
    const [first, second] = vi.mocked(projectsService.saveCode).mock.calls.map((c) => c[4]);
    expect(second.writer).toBe(first.writer);
    expect(second.seq).toBeGreaterThan(first.seq);
  });

  it('sends one save when hiding the tab and closing the page come together', async () => {
    let done: (v: { updatedAt: string }) => void = () => {};
    vi.mocked(projectsService.saveCode).mockReturnValue(new Promise((r) => (done = r)));
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => hidePage(true));
    await act(async () => window.dispatchEvent(new Event('pagehide')));
    expect(projectsService.saveCode).toHaveBeenCalledTimes(1);
    await act(async () => done({ updatedAt: SAVED_AT }));
  });

  it('saves when the page closes', async () => {
    const { result } = renderHook(() => useProjectCode(project, 7));
    await act(async () => {});
    act(() => result.current.change('print(1)'));
    await act(async () => window.dispatchEvent(new Event('pagehide')));
    expect(projectsService.saveCode).toHaveBeenCalledWith(
      'python',
      'shop',
      'en',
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
      'en',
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
    vi.mocked(projectsService.getCode).mockResolvedValueOnce({ code: 'mine', updatedAt: AT });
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
      'en',
      'print(1)',
      WRITER,
      false,
    );
    expect(result.current.saved).toBe(true);
    expect(localStorage.getItem(UNSAVED)).toBeNull();
    // The account's code is the device's now
    expect(localStorage.getItem(BASE)).toBe(SAVED_AT);
  });
});
