import { describe, it, expect } from 'vitest';
import { BUMP_SPEED, MAX_SPEED, Rover, TRACK, placeRocks } from './rover.js';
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
    expect(rover.step(0.001, 1, 1)).toBeNull();
  });

  describe('with a bumper', () => {
    const ahead = { x: 0, z: 3, r: 0.5 };
    /** Steps until it meets the rock, answering what the meeting was */
    const meet = (rover: Rover, left: number, right: number) => {
      for (let i = 0; i < 20_000; i++) {
        const hit = rover.step(0.001, left, right);
        if (hit) return hit;
      }
      return null;
    };

    it('presses it against a rock met slowly, and stays there pushing, without a crash', () => {
      const slow = (BUMP_SPEED / MAX_SPEED) * 0.9;
      const rover = new Rover(start, [ahead], true);
      expect(meet(rover, slow, slow)).toBe('bump');
      expect(rover.touching).toBe(0);
      expect(rover.crashedInto).toBeNull();
      const z = rover.z;
      for (let i = 0; i < 500; i++) expect(rover.step(0.001, slow, slow)).toBeNull();
      expect(rover.z).toBe(z);
      expect(rover.touching).toBe(0);
      // Backing away lets it go
      for (let i = 0; i < 500; i++) rover.step(0.001, -1, -1);
      expect(rover.touching).toBeNull();
      expect(rover.z).toBeLessThan(z);
    });

    it('still crashes into a rock met fast, or met with its side', () => {
      const fast = new Rover(start, [ahead], true);
      expect(meet(fast, 1, 1)).toBe('crash');
      expect(fast.touching).toBeNull();
      // Turning on the spot beside a rock swings its rear right corner into it
      const side = new Rover(start, [{ x: 0.95, z: -0.4, r: 0.4 }], true);
      expect(meet(side, 0.3, -0.3)).toBe('crash');
    });

    it('crashes into a rock ahead its front corner swings into fast, turning on the spot', () => {
      const close = { x: 0, z: 0.8, r: 0.25 };
      // At full turn the corner closes at over 1 m/s, though the rover itself stands
      expect(meet(new Rover(start, [close], true), -1, 1)).toBe('crash');
      // A slow turn only presses the bumper
      expect(meet(new Rover(start, [close], true), -0.2, 0.2)).toBe('bump');
    });

    it('crashes into the slow rock too without one', () => {
      const slow = (BUMP_SPEED / MAX_SPEED) * 0.9;
      expect(meet(new Rover(start, [ahead]), slow, slow)).toBe('crash');
    });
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
