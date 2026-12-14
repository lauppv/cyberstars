// The rover's body on the ground: two sides of wheels, each driven by its
// motor, rocks to crash into. Sizes and speeds are those of the prototype the
// course was planned on (~/rover-proto), so the missions keep their feel.

import { seededRandom } from './random.js';
import type { Rock, Scenario } from './scenario.js';

/** Metres a second at full speed (duty 100%) */
export const MAX_SPEED = 0.9;
/** Metres between the left and the right wheels */
export const TRACK = 0.88;
/** Half the body's width and length with its wheels, for crashes, in metres */
export const HALF_WIDTH = 0.47;
export const HALF_LENGTH = 0.45;
/** Seconds a motor takes to get about two thirds of the way to a new speed */
export const MOTOR_LAG = 0.18;
/** Random rocks keep this far from the start, so the rover never starts in one */
const START_CLEAR = 2.6;
/** And this much ground between two rocks, so there is always a way between them */
const ROCK_GAP = 0.9;

/** The scenario's rocks and its random ones, placed by its seed */
export function placeRocks(scenario: Scenario): Rock[] {
  const rocks = [...scenario.rocks];
  if (!scenario.randomRocks) return rocks;
  const { count, within } = scenario.randomRocks;
  const random = seededRandom(scenario.seed);
  const target = rocks.length + count;
  for (let tries = 0; rocks.length < target && tries < count * 40; tries++) {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(random()) * within;
    const x = scenario.start.x + Math.cos(angle) * distance;
    const z = scenario.start.z + Math.sin(angle) * distance;
    const r = 0.3 + random() ** 2 * 0.8;
    if (distance < START_CLEAR + r) continue;
    if (rocks.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + r + ROCK_GAP)) continue;
    rocks.push({ x, z, r });
  }
  return rocks;
}

export class Rover {
  x: number;
  z: number;
  /** In radians, 0 faces +z; a faster right side turns it toward +x */
  heading: number;
  /** Each side's speed now, in metres a second, negative backwards */
  left = 0;
  right = 0;
  /** Metres driven, forward and back */
  distance = 0;
  /** The rock it ran into, by its place in `rocks`; it stops there */
  crashedInto: number | null = null;

  constructor(
    start: Scenario['start'],
    readonly rocks: Rock[],
  ) {
    this.x = start.x;
    this.z = start.z;
    this.heading = (start.heading * Math.PI) / 180;
  }

  /**
   * Moves the rover `dt` seconds on, each side's motor pulling toward its
   * target speed (a fraction of full speed, -1 to 1). Answers whether it
   * crashed in this step.
   */
  step(dt: number, targetLeft: number, targetRight: number): boolean {
    if (this.crashedInto !== null) return false;
    const pull = 1 - Math.exp(-dt / MOTOR_LAG);
    this.left += (targetLeft * MAX_SPEED - this.left) * pull;
    this.right += (targetRight * MAX_SPEED - this.right) * pull;
    const speed = (this.left + this.right) / 2;
    const heading = this.heading + ((this.right - this.left) / TRACK) * dt;
    const x = this.x + Math.sin(heading) * speed * dt;
    const z = this.z + Math.cos(heading) * speed * dt;
    const hit = this.rockAt(x, z, heading);
    if (hit !== null) {
      this.crashedInto = hit;
      this.left = this.right = 0;
      return true;
    }
    this.distance += Math.abs(speed * dt);
    this.x = x;
    this.z = z;
    this.heading = heading;
    return false;
  }

  /** The first rock the body would touch standing there, or null */
  private rockAt(x: number, z: number, heading: number): number | null {
    const sin = Math.sin(heading);
    const cos = Math.cos(heading);
    const reach = Math.hypot(HALF_WIDTH, HALF_LENGTH);
    for (let i = 0; i < this.rocks.length; i++) {
      const rock = this.rocks[i];
      const dx = rock.x - x;
      const dz = rock.z - z;
      if (Math.abs(dx) > reach + rock.r || Math.abs(dz) > reach + rock.r) continue;
      // The rock's centre in the body's frame: across, then along
      const across = dx * cos - dz * sin;
      const along = dx * sin + dz * cos;
      const nearAcross = Math.max(-HALF_WIDTH, Math.min(HALF_WIDTH, across));
      const nearAlong = Math.max(-HALF_LENGTH, Math.min(HALF_LENGTH, along));
      if ((across - nearAcross) ** 2 + (along - nearAlong) ** 2 < rock.r * rock.r) return i;
    }
    return null;
  }
}
