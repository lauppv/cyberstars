import { useLayoutEffect } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';

const h = vi.hoisted(() => ({ reopen: null as null | (() => void) }));
vi.mock('../context/UserSocketContext', () => ({
  useUserSocketReopen: (fn: () => void) => {
    h.reopen = fn;
  },
}));

import { ApiClientError } from '../services/apiClient';
import { useCatchUp } from './useCatchUp';

const read = vi.fn<(current: () => boolean) => Promise<void>>();
const reopen = () => act(async () => h.reopen?.());
const wait = (ms: number) => act(async () => vi.advanceTimersByTimeAsync(ms));

beforeEach(() => {
  vi.useFakeTimers();
  read.mockReset().mockResolvedValue(undefined);
});
afterEach(() => vi.useRealTimers());

describe('useCatchUp', () => {
  it('reads once each time the socket is back', async () => {
    renderHook(() => useCatchUp(read));
    expect(read).not.toHaveBeenCalled();
    await reopen();
    await wait(120_000);
    expect(read).toHaveBeenCalledTimes(1);
    await reopen();
    expect(read).toHaveBeenCalledTimes(2);
  });

  it('reads with what the page shows when the socket is back right after a change', () => {
    const { rerender } = renderHook(
      ({ loading }) => {
        useCatchUp(() => read(() => loading));
        // The change is on the page, and the effects haven't run yet
        useLayoutEffect(() => h.reopen?.(), [loading]);
      },
      { initialProps: { loading: true } },
    );
    rerender({ loading: false });
    expect(read.mock.calls.map(([loading]) => loading())).toEqual([true, false]);
  });

  it('tries again, waiting longer each time, until a read goes through', async () => {
    read.mockRejectedValueOnce(new ApiClientError(502, ''));
    read.mockRejectedValueOnce(new ApiClientError(0, ''));
    renderHook(() => useCatchUp(read));
    await reopen();
    await wait(2_999);
    expect(read).toHaveBeenCalledTimes(1);
    await wait(1);
    expect(read).toHaveBeenCalledTimes(2);
    await wait(5_999);
    expect(read).toHaveBeenCalledTimes(2);
    await wait(1);
    expect(read).toHaveBeenCalledTimes(3);
    await wait(120_000);
    expect(read).toHaveBeenCalledTimes(3);
  });

  it('gives up on a refusal, but not on one that asks to slow down', async () => {
    read.mockRejectedValueOnce(new ApiClientError(429, 'Too many requests'));
    read.mockRejectedValueOnce(new ApiClientError(404, 'Conversation not found'));
    renderHook(() => useCatchUp(read));
    await reopen();
    await wait(3_000);
    expect(read).toHaveBeenCalledTimes(2);
    await wait(120_000);
    expect(read).toHaveBeenCalledTimes(2);
  });

  it('counts only the newest read, and none once it is gone', async () => {
    const { unmount } = renderHook(() => useCatchUp(read));
    await reopen();
    await reopen();
    const [first, second] = read.mock.calls.map(([current]) => current);
    expect(first()).toBe(false);
    expect(second()).toBe(true);
    unmount();
    expect(second()).toBe(false);
  });

  it('stops trying once it is gone', async () => {
    read.mockRejectedValue(new Error('down'));
    const { unmount } = renderHook(() => useCatchUp(read));
    await reopen();
    unmount();
    await wait(120_000);
    expect(read).toHaveBeenCalledTimes(1);
  });
});
