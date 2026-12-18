import { useSyncExternalStore } from 'react';
import { tutorRoom, useTutorWidth } from '../components/tutor/tutorWidth';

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
// shell does with the sidebar closed, and its history beside it while that
// leaves the window about 360px; else the history lies over the window
export function devTutorRoom(
  tutor: { open: boolean; historyOpen: boolean } | null,
  width: number,
  viewport: number,
): number {
  if (!tutor?.open) return 0;
  return tutorRoom(viewport, 0, width, tutor.historyOpen) || width;
}

/** How far from the right dev mode's window stops, in px, for the tutor's panel. */
export function useDevTutorRoom(tutor: { open: boolean; historyOpen: boolean } | null): number {
  const { width, viewport } = useTutorWidth();
  return devTutorRoom(tutor, width, viewport);
}
