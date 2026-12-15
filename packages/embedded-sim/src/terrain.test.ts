import { describe, it, expect } from 'vitest';
import { Ground } from './terrain.js';

describe('Ground', () => {
  const ground = new Ground([{ x: 10, z: 0, r: 4, height: 2 }]);

  it('is as high as the hill in its middle, half as high halfway out, flat past its edge', () => {
    expect(ground.height(10, 0)).toBeCloseTo(2, 9);
    expect(ground.height(12, 0)).toBeCloseTo(1, 9);
    expect(ground.height(14.5, 0)).toBe(0);
    expect(ground.slope(14.5, 0)).toEqual({ x: 0, z: 0 });
  });

  it('rises toward the middle, steepest halfway out', () => {
    // West of the middle the ground rises eastwards
    const west = ground.slope(8, 0);
    expect(west.x).toBeCloseTo((2 * Math.PI) / 8, 9);
    expect(west.z).toBeCloseTo(0, 9);
    expect(ground.slope(12, 0).x).toBeCloseTo((-2 * Math.PI) / 8, 9);
    expect(Math.abs(ground.slope(9, 0).x)).toBeLessThan(west.x);
  });

  it('matches its height, step by step', () => {
    const at = { x: 8.7, z: 1.3 };
    const step = 1e-5;
    const slope = ground.slope(at.x, at.z);
    expect((ground.height(at.x + step, at.z) - ground.height(at.x, at.z)) / step).toBeCloseTo(
      slope.x,
      4,
    );
    expect((ground.height(at.x, at.z + step) - ground.height(at.x, at.z)) / step).toBeCloseTo(
      slope.z,
      4,
    );
  });

  it('adds hills up, and a negative one is a hollow', () => {
    const two = new Ground([
      { x: 0, z: 0, r: 5, height: 1 },
      { x: 0, z: 0, r: 5, height: -3 },
    ]);
    expect(two.height(0, 0)).toBeCloseTo(-2, 9);
  });
});
