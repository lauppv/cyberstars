import { useSyncExternalStore } from 'react';

// A phone has no room for three panels, so dev mode starts at a tablet
const WIDE = '(min-width: 768px)';

function watchWidth(onChange: () => void) {
  const query = window.matchMedia?.(WIDE);
  query?.addEventListener('change', onChange);
  return () => query?.removeEventListener('change', onChange);
}

const isWide = () => window.matchMedia?.(WIDE).matches ?? true;

// Dev mode lays a lesson or a project over the whole window: the statement,
// the editor or the terminal, and the output, nothing else. It is the only
// layout a window from 768px has; a narrower one keeps the topbar and shows
// the panels as tabs.
export function useDevMode(): boolean {
  return useSyncExternalStore(watchWidth, isWide, () => false);
}

// Dev mode's window leaves the tutor's panel its room on the right, as the
// shell does with the sidebar closed; its history goes beside it from lg up
export function devTutorRoom(tutor: { open: boolean; historyOpen: boolean } | null): string {
  if (!tutor?.open) return 'right-0';
  return tutor.historyOpen ? 'right-[400px] lg:right-[640px]' : 'right-[400px]';
}
