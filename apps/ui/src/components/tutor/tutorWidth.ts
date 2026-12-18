import { useSyncExternalStore } from 'react';

// The tutor's panel is 400px wide until the student drags its left edge. It
// keeps at least 320px and may grow to half the window, never less than its
// first 400px. The width dragged to is kept for the next visit
const TUTOR_WIDTH = 400;
const TUTOR_MIN = 320;
const HISTORY_WIDTH = 240;
// Below this the panel lies over the page instead of pushing it aside
const PAGE_MIN = 360;
// Below this the panel takes the whole screen (a phone)
const WIDE = 768;
const STORAGE_KEY = 'cyberstars.tutor.width';

export function clampWidth(width: number, viewport: number): number {
  return Math.min(Math.max(TUTOR_WIDTH, viewport / 2), Math.max(TUTOR_MIN, width));
}

// How far the panel (and its history, 240px more) pushes the page aside: all
// of it while that leaves the page about 360px, else the panel alone, else
// nothing and both lie over the page
export function tutorRoom(viewport: number, sidebar: number, width: number, history: boolean) {
  if (viewport < WIDE) return 0;
  const page = viewport - sidebar;
  const full = width + (history ? HISTORY_WIDTH : 0);
  if (page - full >= PAGE_MIN) return full;
  if (page - width >= PAGE_MIN) return width;
  return 0;
}

function storedWidth(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const value = Number(raw);
    return raw !== null && Number.isFinite(value) && value >= TUTOR_MIN ? value : TUTOR_WIDTH;
  } catch {
    return TUTOR_WIDTH;
  }
}

function storeWidth(width: number | null) {
  try {
    if (width === null) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, String(Math.round(width)));
  } catch {
    // storage blocked: the width lasts for this page
  }
}

// Read from storage on first use, so a test can set it before
let width: number | null = null;
let dragging = false;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener('resize', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('resize', listener);
  };
}

function currentWidth(): number {
  if (width === null) width = storedWidth();
  return width;
}

const viewportWidth = () => window.innerWidth;
const isDragging = () => dragging;

/** The panel's width for this window, the window's width, and whether a drag is on. */
export function useTutorWidth() {
  const viewport = useSyncExternalStore(subscribe, viewportWidth, () => WIDE);
  const chosen = useSyncExternalStore(subscribe, currentWidth, () => TUTOR_WIDTH);
  const drag = useSyncExternalStore(subscribe, isDragging, () => false);
  return { width: clampWidth(chosen, viewport), viewport, dragging: drag };
}

/**
 * One value worked out from the panel's width and the window's. The caller
 * renders again only when that value changes, so a page that needs the
 * panel's room alone stays still while the window is resized with the
 * panel closed. `select` must return a number, a string or a boolean.
 */
export function useTutorWidthValue<T extends number | string | boolean>(
  select: (width: number, viewport: number, dragging: boolean) => T,
): T {
  return useSyncExternalStore(
    subscribe,
    () => select(clampWidth(currentWidth(), window.innerWidth), window.innerWidth, dragging),
    () => select(TUTOR_WIDTH, WIDE, false),
  );
}

/** Starts a drag of the panel's left edge; the width is kept when it ends. */
export function dragTutorWidth(e: React.PointerEvent) {
  e.preventDefault();
  // The pointer stays with the edge over the page's iframes too
  (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
  const prevSelect = document.body.style.userSelect;
  const prevCursor = document.body.style.cursor;
  document.body.style.userSelect = 'none';
  document.body.style.cursor = 'col-resize';
  dragging = true;
  emit();

  // A pointer moves more often than the screen is drawn: the width follows
  // each move, the page renders once a frame
  let frame = 0;
  const onMove = (ev: PointerEvent) => {
    width = clampWidth(window.innerWidth - ev.clientX, window.innerWidth);
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      emit();
    });
  };
  const onUp = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    document.body.style.userSelect = prevSelect;
    document.body.style.cursor = prevCursor;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    window.removeEventListener('pointercancel', onUp);
    dragging = false;
    storeWidth(currentWidth());
    emit();
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
}

/** Puts the panel back to its first 400px. */
export function resetTutorWidth() {
  width = TUTOR_WIDTH;
  storeWidth(null);
  emit();
}

/** Forgets the width read from storage; tests only. */
export function forgetTutorWidth() {
  width = null;
  dragging = false;
}
