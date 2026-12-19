import { FOREVER_LEVEL, type LaniakeaPlanet } from '@cyberstars/shared/laniakea';
import type { PlanetStatus } from './planetStatus';
import type { PlanetMark } from './scene/planets';
import type { LineKind } from './constellations';

// How a planet is marked follows whose it is: one of the student's stays blue
// even while a failed practice test holds it, and gold once kept for good.
export function markOf(planet: LaniakeaPlanet, status: PlanetStatus): PlanetMark {
  if (planet.level >= FOREVER_LEVEL) return 'forever';
  if (planet.level >= 1) return status === 'recap' ? 'recap' : 'owned';
  if (!planet.lessonDone) return 'locked';
  return planet.hasQuiz ? 'open' : 'none';
}

// The same colours on the board's dots and the map: blue for the student's
// planets, gold for those kept for good, white for those ready to conquer and
// grey for the rest; the map draws a locked one as a small padlock.
export const MARK_COLOR: Record<PlanetMark, string> = {
  none: 'rgba(150, 155, 180, 0.5)',
  locked: 'rgba(170, 179, 200, 0.55)',
  open: '#e6ebff',
  owned: '#4da3ff',
  recap: '#8fcbff',
  forever: '#ffcc55',
};

// A constellation's lines, in the sky and on the map: faint where they lead to
// a planet still to conquer, blue between two of the student's, and bright
// once the constellation is complete.
export const LINE_LOOK: Record<LineKind, { color: string; opacity: number }> = {
  path: { color: '#8f86c9', opacity: 0.3 },
  held: { color: '#4da3ff', opacity: 0.65 },
  complete: { color: '#dfeaff', opacity: 0.95 },
};
