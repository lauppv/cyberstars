import { describe, it, expect } from 'vitest';
import { LineShape, SPOT, coverage, linePoints, type Line } from './line.js';

const line: Line = {
  from: { x: 0, z: 0, heading: 0 },
  width: 0.1,
  parts: [{ straight: 2 }, { turn: 90, radius: 1 }, { straight: 1 }],
};

describe('linePoints', () => {
  it('draws straight parts and turns from the start, right for a positive turn', () => {
    const points = linePoints(line);
    const end = points[points.length - 1];
    // North 2 m, a quarter circle of 1 m to the east, then 1 m east
    expect(end.x).toBeCloseTo(2, 9);
    expect(end.z).toBeCloseTo(3, 9);
    expect(end.along).toBeCloseTo(3 + Math.PI / 2, 9);
    for (let i = 1; i < points.length; i++) {
      const step = Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
      expect(step).toBeLessThanOrEqual(0.05 + 1e-9);
    }
  });
});

describe('LineShape', () => {
  const shape = new LineShape(line);

  it('finds how far a place is from the line and how far along its nearest point is', () => {
    expect(shape.nearest(0.03, 1)).toEqual({ distance: expect.closeTo(0.03, 9), along: 1 });
    // Beside the middle of the turn, inside its arc
    const inside = shape.nearest(1 - Math.SQRT1_2 * 0.5, 2 + Math.SQRT1_2 * 0.5);
    expect(inside.distance).toBeCloseTo(0.5, 2);
    // The arc is drawn as chords, so a place well inside it reads a little short
    expect(inside.along).toBeCloseTo(2 + Math.PI / 4, 1);
  });

  it('knows no part of the line far from it', () => {
    expect(shape.nearest(10, -10).distance).toBe(Infinity);
  });
});

describe('coverage', () => {
  it('is whole over the line, none beside it and a share on its edge', () => {
    expect(coverage(0, 0.1)).toBe(1);
    expect(coverage(0.05 + SPOT / 2, 0.1)).toBe(0);
    expect(coverage(0.05, 0.1)).toBeCloseTo(0.5, 9);
    // A line narrower than the spot never covers it all
    expect(coverage(0, SPOT / 2)).toBeCloseTo(0.5, 9);
  });
});
