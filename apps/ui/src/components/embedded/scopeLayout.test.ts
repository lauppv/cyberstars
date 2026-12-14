import { describe, it, expect } from 'vitest';
import type { Segment } from '@cyberstars/embedded-sim/scope';
import { BOTH, HIGH, LOW, NONE, columns, tracePath } from './scopeLayout';

const seg = (from: number, to: number, level: 0 | 1): Segment => ({ from, to, level });

describe('columns', () => {
  it('marks each column with the levels the pin held in its slice of time', () => {
    const cols = columns([seg(0, 50, 0), seg(50, 75, 1), seg(75, 100, 0)], 0, 100, 10);
    // The fall at 75 lands inside column 7, which holds both levels
    expect([...cols]).toEqual([LOW, LOW, LOW, LOW, LOW, HIGH, HIGH, BOTH, LOW, LOW]);
  });

  it('draws a pulse shorter than a column at least one column wide', () => {
    // A 10 µs TRIG in a 20 ms picture 300 px wide: a twentieth of a column
    const cycles = 16_000_000 * 0.02;
    const at = cycles / 2;
    const cols = columns(
      [seg(0, at, 0), seg(at, at + 160, 1), seg(at + 160, cycles, 0)],
      0,
      cycles,
      300,
    );
    expect(cols.filter((c) => c & HIGH)).toHaveLength(1);
    expect(cols[150]).toBe(BOTH);
  });

  it('leaves the columns before the pin is known and past the run empty', () => {
    expect([...columns([seg(30, 60, 1)], 0, 100, 10)]).toEqual([
      NONE,
      NONE,
      NONE,
      HIGH,
      HIGH,
      HIGH,
      NONE,
      NONE,
      NONE,
      NONE,
    ]);
  });

  it('keeps every column in its own time however fast the pin toggles', () => {
    const segments: Segment[] = [];
    for (let i = 0; i < 1000; i++) segments.push(seg(i, i + 1, (i % 2) as 0 | 1));
    segments.push(seg(1000, 2000, 1));
    const cols = columns(segments, 0, 2000, 20);
    expect([...cols.slice(0, 10)].every((c) => c === BOTH)).toBe(true);
    expect([...cols.slice(11)].every((c) => c === HIGH)).toBe(true);
  });
});

describe('tracePath', () => {
  it('goes across at each level and up or down where it changes', () => {
    expect(tracePath(Uint8Array.from([LOW, LOW, HIGH, NONE, HIGH]), 0, 10)).toEqual([
      { x: 0, y: 10, move: true },
      { x: 1, y: 10 },
      { x: 2, y: 10 },
      { x: 2, y: 0 },
      { x: 3, y: 0 },
      { x: 4, y: 0, move: true },
      { x: 5, y: 0 },
    ]);
  });

  it('strokes a column with both levels from one to the other', () => {
    expect(tracePath(Uint8Array.from([LOW, BOTH, HIGH]), 0, 10)).toEqual([
      { x: 0, y: 10, move: true },
      { x: 1, y: 10 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
      { x: 3, y: 0 },
    ]);
  });
});
