import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { act, fireEvent, render, renderHook } from '@testing-library/react';
import {
  clampWidth,
  dragTutorWidth,
  forgetTutorWidth,
  resetTutorWidth,
  tutorRoom,
  useTutorWidth,
} from './tutorWidth';

const KEY = 'cyberstars.tutor.width';

function viewport(width: number) {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
}

function Edge() {
  return <div data-testid="edge" onPointerDown={dragTutorWidth} />;
}

beforeEach(() => {
  localStorage.clear();
  forgetTutorWidth();
  viewport(1280);
});

describe('clampWidth', () => {
  it('keeps the panel between 320px and half the window, never under 400px of room', () => {
    expect(clampWidth(200, 1280)).toBe(320);
    expect(clampWidth(500, 1280)).toBe(500);
    expect(clampWidth(900, 1280)).toBe(640);
    // Half of 768 is under 400, so the first width still fits
    expect(clampWidth(700, 768)).toBe(400);
  });
});

describe('tutorRoom', () => {
  it('pushes the page by the panel and its history while that leaves it 360px', () => {
    expect(tutorRoom(1280, 240, 400, true)).toBe(640);
    expect(tutorRoom(1024, 240, 400, true)).toBe(400);
    expect(tutorRoom(1024, 240, 400, false)).toBe(400);
    expect(tutorRoom(900, 240, 400, false)).toBe(0);
    expect(tutorRoom(768, 0, 400, false)).toBe(400);
  });

  it('leaves a phone alone: the panel covers it', () => {
    expect(tutorRoom(767, 0, 320, false)).toBe(0);
  });
});

describe('useTutorWidth', () => {
  it('starts at 400px and reads the width kept from a visit before', () => {
    expect(renderHook(() => useTutorWidth()).result.current.width).toBe(400);
    forgetTutorWidth();
    localStorage.setItem(KEY, '520');
    expect(renderHook(() => useTutorWidth()).result.current.width).toBe(520);
  });

  it('ignores a kept width that is no number or too small', () => {
    localStorage.setItem(KEY, 'wide');
    expect(renderHook(() => useTutorWidth()).result.current.width).toBe(400);
    forgetTutorWidth();
    localStorage.setItem(KEY, '100');
    expect(renderHook(() => useTutorWidth()).result.current.width).toBe(400);
  });

  it('narrows a kept width to half a smaller window and gives it back when it grows', () => {
    localStorage.setItem(KEY, '600');
    const { result } = renderHook(() => useTutorWidth());
    act(() => {
      viewport(1000);
      window.dispatchEvent(new Event('resize'));
    });
    expect(result.current.width).toBe(500);
    act(() => {
      viewport(1400);
      window.dispatchEvent(new Event('resize'));
    });
    expect(result.current.width).toBe(600);
  });
});

describe('dragging the edge', () => {
  // Frames drawn only when a test says so
  let frames: FrameRequestCallback[] = [];
  const drawFrame = () =>
    act(() => {
      const due = frames;
      frames = [];
      due.forEach((cb) => cb(0));
    });

  beforeEach(() => {
    frames = [];
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => frames.push(cb));
    vi.stubGlobal('cancelAnimationFrame', () => {
      frames = [];
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('follows the pointer from the right edge and keeps the width once it ends', () => {
    const { result } = renderHook(() => useTutorWidth());
    const { getByTestId } = render(<Edge />);
    fireEvent.pointerDown(getByTestId('edge'), { clientX: 880 });
    expect(result.current.dragging).toBe(true);
    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 780 }));
    });
    drawFrame();
    expect(result.current.width).toBe(500);
    expect(localStorage.getItem(KEY)).toBeNull();
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerup'));
    });
    expect(result.current.dragging).toBe(false);
    expect(localStorage.getItem(KEY)).toBe('500');
  });

  it('stops at its bounds', () => {
    const { result } = renderHook(() => useTutorWidth());
    const { getByTestId } = render(<Edge />);
    fireEvent.pointerDown(getByTestId('edge'), { clientX: 880 });
    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 100 }));
    });
    drawFrame();
    expect(result.current.width).toBe(640);
    act(() => {
      window.dispatchEvent(new MouseEvent('pointermove', { clientX: 1270 }));
      window.dispatchEvent(new MouseEvent('pointerup'));
    });
    expect(result.current.width).toBe(320);
    expect(localStorage.getItem(KEY)).toBe('320');
  });

  it('renders once a frame however often the pointer moves', () => {
    let renders = 0;
    renderHook(() => {
      renders += 1;
      return useTutorWidth();
    });
    const { getByTestId } = render(<Edge />);
    fireEvent.pointerDown(getByTestId('edge'), { clientX: 880 });
    const before = renders;
    act(() => {
      for (const x of [860, 840, 820, 800, 780]) {
        window.dispatchEvent(new MouseEvent('pointermove', { clientX: x }));
      }
    });
    expect(renders).toBe(before);
    drawFrame();
    expect(renders).toBe(before + 1);
    act(() => {
      window.dispatchEvent(new MouseEvent('pointerup'));
    });
    expect(localStorage.getItem(KEY)).toBe('500');
  });

  it('goes back to 400px and forgets the kept width on reset', () => {
    localStorage.setItem(KEY, '560');
    const { result } = renderHook(() => useTutorWidth());
    act(() => resetTutorWidth());
    expect(result.current.width).toBe(400);
    expect(localStorage.getItem(KEY)).toBeNull();
  });
});
