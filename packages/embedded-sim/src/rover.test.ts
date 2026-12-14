import { describe, it, expect } from 'vitest';
import { MAX_SPEED, Rover, TRACK, placeRocks } from './rover.js';
import { parseScenario } from './scenario.js';

const start = { x: 0, z: 0, heading: 0 };

describe('Rover', () => {
  it('drives straight ahead at full speed once the motors are up', () => {
    const rover = new Rover(start, []);
    for (let i = 0; i < 3000; i++) rover.step(0.001, 1, 1);
    expect(rover.left).toBeCloseTo(MAX_SPEED, 3);
    expect(rover.x).toBe(0);
    expect(rover.z).toBeGreaterThan(2.4);
    expect(rover.distance).toBeCloseTo(rover.z, 9);
  });

  it('turns toward +x when the right side is faster, at the speed the sides say', () => {
    const rover = new Rover(start, []);
    for (let i = 0; i < 2000; i++) rover.step(0.001, 0.2, 0.6);
    const before = rover.heading;
    for (let i = 0; i < 1000; i++) rover.step(0.001, 0.2, 0.6);
    expect(rover.heading - before).toBeCloseTo((0.4 * MAX_SPEED) / TRACK, 2);
  });

  it('stops for good against a rock and names it', () => {
    const rover = new Rover(start, [
      { x: 50, z: 50, r: 1 },
      { x: 0.3, z: 3, r: 0.5 },
    ]);
    for (let i = 0; i < 6000; i++) rover.step(0.001, 1, 1);
    expect(rover.crashedInto).toBe(1);
    expect(rover.z).toBeLessThan(3 - 0.45 - 0.4);
    expect(rover.left).toBe(0);
    expect(rover.step(0.001, 1, 1)).toBe(false);
  });
});

describe('placeRocks', () => {
  const scenario = parseScenario({
    seconds: 1,
    seed: 42,
    start: { x: 10, z: 10 },
    rocks: [{ x: 10, z: 14, r: 0.8 }],
    randomRocks: { count: 100, within: 30 },
  });

  it('places the same rocks for the same seed, the scenario’s first', () => {
    const rocks = placeRocks(scenario);
    expect(rocks).toEqual(placeRocks(scenario));
    expect(rocks).toHaveLength(101);
    expect(rocks[0]).toEqual({ x: 10, z: 14, r: 0.8 });
    expect(placeRocks({ ...scenario, seed: 43 })).not.toEqual(rocks);
  });

  it('keeps them off the start and apart', () => {
    const rocks = placeRocks(scenario);
    for (const [i, rock] of rocks.entries()) {
      if (i > 0) expect(Math.hypot(rock.x - 10, rock.z - 10)).toBeGreaterThan(2.6 + rock.r);
      for (const other of rocks.slice(i + 1)) {
        expect(Math.hypot(rock.x - other.x, rock.z - other.z)).toBeGreaterThan(rock.r + other.r);
      }
    }
  });

  it('places none without random rocks', () => {
    expect(placeRocks(parseScenario({ seconds: 1 }))).toEqual([]);
  });
});
