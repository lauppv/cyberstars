import type { Segment } from '@cyberstars/embedded-sim/scope';

// Where a scope line goes across the picture, a column of pixels at a time:
// each column says which levels the pin held during its slice of time. A
// pulse shorter than a column still marks its column, so it is drawn at
// least one pixel wide, and since every column keeps its own time, a pin
// toggled a million times a second never pushes the rest out of place.

/** Nothing known in the column: before the pin is known, or past where the run is */
export const NONE = 0;
export const LOW = 1;
export const HIGH = 2;
/** Both levels in one column: an edge, or a pulse too short for a pixel */
export const BOTH = LOW | HIGH;

/** The levels in each of `width` columns showing the time from `from` to `to` */
export function columns(segments: Segment[], from: number, to: number, width: number): Uint8Array {
  const out = new Uint8Array(width);
  const perColumn = (to - from) / width;
  for (const segment of segments) {
    if (segment.to <= segment.from) continue;
    const first = Math.max(0, Math.floor((segment.from - from) / perColumn));
    // A segment ending on a column's edge doesn't reach into the next one
    const last = Math.min(width - 1, Math.ceil((segment.to - from) / perColumn) - 1);
    const mark = segment.level ? HIGH : LOW;
    for (let c = first; c <= last; c++) out[c] |= mark;
  }
  return out;
}

/**
 * The line through the columns as moves for a canvas: across at a level,
 * and up or down where the level changes, a column holding both a stroke
 * from top to bottom
 */
export function tracePath(
  cols: Uint8Array,
  high: number,
  low: number,
): { x: number; y: number; move?: true }[] {
  const points: { x: number; y: number; move?: true }[] = [];
  let y: number | null = null;
  for (let c = 0; c < cols.length; c++) {
    const level = cols[c];
    if (level === NONE) {
      y = null;
      continue;
    }
    if (level === BOTH) {
      // The line is at (c, y) already, the end of the column before, or starts at the top
      if (y === null) points.push({ x: c, y: high, move: true });
      const other: number = y === low ? high : low;
      points.push({ x: c, y: other }, { x: c + 1, y: other });
      y = other;
      continue;
    }
    const at = level === HIGH ? high : low;
    if (y === null) points.push({ x: c, y: at, move: true });
    else if (y !== at) points.push({ x: c, y: at });
    points.push({ x: c + 1, y: at });
    y = at;
  }
  return points;
}
