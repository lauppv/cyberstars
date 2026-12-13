import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { devTutorRoom, useDevMode } from './useDevMode';

// A window as wide as asked, which can be narrowed or widened later
function windowOf(wide: boolean) {
  const listeners = new Set<() => void>();
  const query = {
    get matches() {
      return wide;
    },
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
  };
  vi.stubGlobal('matchMedia', () => query);
  return (next: boolean) => {
    wide = next;
    act(() => listeners.forEach((fn) => fn()));
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useDevMode', () => {
  it('is on from a tablet up, off on a phone, and follows the window', () => {
    const resize = windowOf(true);
    const { result } = renderHook(() => useDevMode());
    expect(result.current).toBe(true);
    resize(false);
    expect(result.current).toBe(false);
    resize(true);
    expect(result.current).toBe(true);
  });
});

describe('devTutorRoom', () => {
  it("leaves the tutor's panel and its history their room", () => {
    expect(devTutorRoom(null)).toBe('right-0');
    expect(devTutorRoom({ open: false, historyOpen: true })).toBe('right-0');
    expect(devTutorRoom({ open: true, historyOpen: false })).toBe('right-[400px]');
    expect(devTutorRoom({ open: true, historyOpen: true })).toBe('right-[400px] lg:right-[640px]');
  });
});
