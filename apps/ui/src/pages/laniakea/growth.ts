import { FOREVER_LEVEL } from '@cyberstars/shared/laniakea';

// A planet shows the steps it has climbed: a station more in orbit for each
// recap passed, up to the last, which brings the gold ring instead, and city
// lights and a glow that grow all the way.
export const MAX_STATIONS = FOREVER_LEVEL - 2;

// What a planet at `level` shows: how many stations orbit it, and how far
// along it is, 0 when just conquered and 1 once kept for good.
export function growthOf(level: number): { stations: number; grown: number } {
  if (level < 1) return { stations: 0, grown: 0 };
  const at = Math.min(level, FOREVER_LEVEL);
  return {
    stations: Math.min(at - 1, MAX_STATIONS),
    grown: (at - 1) / (FOREVER_LEVEL - 1),
  };
}
