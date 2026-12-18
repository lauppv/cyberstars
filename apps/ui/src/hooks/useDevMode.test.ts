import { describe, it, expect, afterEach, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { devTutorRoom, useDevMode, useDevTutorRoom } from './useDevMode';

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
  it("leaves the tutor's panel its room, and the history too while the window keeps 360px", () => {
    expect(devTutorRoom(null, 400, 1280)).toBe(0);
    expect(devTutorRoom({ open: false, historyOpen: true }, 400, 1280)).toBe(0);
    expect(devTutorRoom({ open: true, historyOpen: false }, 400, 1280)).toBe(400);
    expect(devTutorRoom({ open: true, historyOpen: true }, 400, 1024)).toBe(640);
    expect(devTutorRoom({ open: true, historyOpen: true }, 400, 900)).toBe(400);
  });

  it('follows the width the panel was dragged to', () => {
    expect(devTutorRoom({ open: true, historyOpen: false }, 560, 1280)).toBe(560);
    expect(devTutorRoom({ open: true, historyOpen: true }, 560, 1280)).toBe(800);
    // Too wide to leave the window 360px, the panel still keeps its room
    expect(devTutorRoom({ open: true, historyOpen: false }, 400, 768)).toBe(400);
  });
});

describe('useDevTutorRoom', () => {
  function resizeTo(width: number) {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
  }

  it('stays still while the window is resized with the panel closed', () => {
    resizeTo(1280);
    let renders = 0;
    const { result } = renderHook(() => {
      renders += 1;
      return useDevTutorRoom({ open: false, historyOpen: false });
    });
    resizeTo(1100);
    resizeTo(900);
    expect(result.current).toBe(0);
    expect(renders).toBe(1);
  });

  it('follows the window while the panel is open', () => {
    resizeTo(1280);
    const { result } = renderHook(() => useDevTutorRoom({ open: true, historyOpen: true }));
    expect(result.current).toBe(640);
    resizeTo(900);
    expect(result.current).toBe(400);
  });
});
