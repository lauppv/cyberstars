import { useSyncExternalStore } from 'react';

// The code's font size in pixels, the same for every editor and kept in this
// browser, so a learner who zooms in once finds it so on the next lesson
const KEY = 'cyberstars.codeFontSize';
export const CODE_FONT_DEFAULT = 14;
export const CODE_FONT_MIN = 11;
export const CODE_FONT_MAX = 22;

const listeners = new Set<() => void>();

function read(): number {
  try {
    const size = Number(localStorage.getItem(KEY));
    if (Number.isInteger(size) && size >= CODE_FONT_MIN && size <= CODE_FONT_MAX) return size;
  } catch {
    // Storage blocked: the default size
  }
  return CODE_FONT_DEFAULT;
}

let current = read();

export function setCodeFontSize(size: number) {
  const next = Math.min(CODE_FONT_MAX, Math.max(CODE_FONT_MIN, Math.round(size)));
  if (next === current) return;
  current = next;
  try {
    localStorage.setItem(KEY, String(next));
  } catch {
    // Storage blocked: the size holds until the page reloads
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab's change shows here too
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    current = read();
    listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useCodeFontSize(): number {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => CODE_FONT_DEFAULT,
  );
}
