import { describe, it, expect, vi, afterEach } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { TYPING_SEND_MS, TYPING_SHOW_MS } from '@cyberstars/shared/messages';
import { typingThrottle, useTypingIndicator } from './typing';

describe('typingThrottle', () => {
  it('sends on the first key, then at most once every TYPING_SEND_MS', () => {
    let now = 1000;
    const send = vi.fn();
    const throttle = typingThrottle(send, () => now);

    throttle.typed();
    now += 100;
    throttle.typed();
    now += TYPING_SEND_MS - 200;
    throttle.typed();
    expect(send).toHaveBeenCalledTimes(1);

    now += 100;
    throttle.typed();
    expect(send).toHaveBeenCalledTimes(2);
  });

  it('sends again at once after a reset, as when a message went', () => {
    let now = 1000;
    const send = vi.fn();
    const throttle = typingThrottle(send, () => now);
    throttle.typed();
    throttle.reset();
    now += 10;
    throttle.typed();
    expect(send).toHaveBeenCalledTimes(2);
  });
});

describe('useTypingIndicator', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('shows on a signal and hides TYPING_SHOW_MS after the last one', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useTypingIndicator());
    expect(result.current.typing).toBe(false);

    act(() => result.current.heard());
    expect(result.current.typing).toBe(true);

    // A new signal before the end keeps it up for another TYPING_SHOW_MS
    act(() => vi.advanceTimersByTime(TYPING_SHOW_MS - 1));
    act(() => result.current.heard());
    act(() => vi.advanceTimersByTime(TYPING_SHOW_MS - 1));
    expect(result.current.typing).toBe(true);

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.typing).toBe(false);
  });

  it('hides at once when their message comes', () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useTypingIndicator());
    act(() => result.current.heard());
    act(() => result.current.stop());
    expect(result.current.typing).toBe(false);
    // The old timer can't bring it back or hide a later one early
    act(() => result.current.heard());
    act(() => vi.advanceTimersByTime(TYPING_SHOW_MS - 1));
    expect(result.current.typing).toBe(true);
  });
});
