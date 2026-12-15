import { describe, it, expect } from 'vitest';
import { PATH_STEP, headingAt, type PathPoint } from './path.js';
import { CLOCK_HZ } from './wiring.js';

const point = (seconds: number, heading: number): PathPoint => ({
  at: seconds * CLOCK_HZ,
  x: 0,
  z: 0,
  heading,
});

describe('headingAt', () => {
  // Stood facing north for 1.9 s, then turned 20° every 100 ms
  const path = [point(0, 0), point(2, 20), point(2.1, 40)];
  const at = (seconds: number) => headingAt(path, seconds * CLOCK_HZ);

  it('reads a point’s heading at its moment and the last one’s after it', () => {
    expect(PATH_STEP).toBe(0.1 * CLOCK_HZ);
    expect(at(0)).toBe(0);
    expect(at(2)).toBe(20);
    expect(at(2.1)).toBe(40);
    expect(at(5)).toBe(40);
    expect(headingAt([], 0)).toBe(0);
  });

  it('turns evenly between two points a step apart', () => {
    expect(at(2.05)).toBeCloseTo(30, 9);
    expect(at(2.075)).toBeCloseTo(35, 9);
  });

  it('stands still through a gap, up to the step before the next point', () => {
    expect(at(1)).toBe(0);
    expect(at(1.9)).toBe(0);
    expect(at(1.95)).toBeCloseTo(10, 9);
  });

  it('reads a point off the step, as where a crash stopped it', () => {
    // Stood until 0.3 s, then turned until it hit a rock at 0.34 s
    const crashed = [point(0, 0), point(0.34, 8)];
    expect(headingAt(crashed, 0.3 * CLOCK_HZ)).toBe(0);
    expect(headingAt(crashed, 0.32 * CLOCK_HZ)).toBeCloseTo(4, 9);
  });
});
