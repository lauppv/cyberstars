// The rover's path in a report: where it was, a point every 100 ms it moved
// in. Reading it at a moment between two points takes care, since a missing
// point means the rover stood still, not that it moved slowly.

import { CLOCK_HZ } from './wiring.js';

/** Where the rover was at a cycle: metres, heading in degrees */
export interface PathPoint {
  at: number;
  x: number;
  z: number;
  heading: number;
}

/** The path keeps a point every this many cycles the rover moved in: 100 ms */
export const PATH_STEP = CLOCK_HZ / 10;

/**
 * The rover's heading at a cycle, in degrees: between two points it turns
 * evenly from one to the other. Points further apart than a step mean it
 * stood as the earlier one says until the step before the later one.
 */
export function headingAt(path: readonly PathPoint[], cycle: number): number {
  if (path.length === 0) return 0;
  let i = 0;
  while (i + 1 < path.length && path[i + 1].at <= cycle) i++;
  const a = path[i];
  const b = path[i + 1];
  if (!b || cycle <= a.at) return a.heading;
  const stoodUntil = Math.max(a.at, (Math.ceil(b.at / PATH_STEP) - 1) * PATH_STEP);
  if (cycle <= stoodUntil) return a.heading;
  return a.heading + ((b.heading - a.heading) * (cycle - stoodUntil)) / (b.at - stoodUntil);
}
