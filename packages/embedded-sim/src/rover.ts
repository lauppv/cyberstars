// The rover's body on the ground: two sides of wheels, each driven by its
// motor, rocks to crash into. Sizes and speeds are those of the prototype the
// course was planned on (~/rover-proto), so the missions keep their feel.

import { seededRandom } from './random.js';
import type { Rock, Scenario } from './scenario.js';
import type { Ground } from './terrain.js';

/** Metres a second at full speed (duty 100%) */
export const MAX_SPEED = 0.9;
/** Metres between the left and the right wheels */
export const TRACK = 0.88;
/** A wheel's radius in metres: the wheel counters count its turns, the scene draws it */
export const WHEEL_RADIUS = 0.13;
/** Half the body's width and length with its wheels, for crashes, in metres */
export const HALF_WIDTH = 0.47;
export const HALF_LENGTH = 0.45;
/** Seconds a motor takes to get about two thirds of the way to a new speed */
export const MOTOR_LAG = 0.18;
/**
 * The fastest the rover's front may close on a rock and only press the
 * bumper, in metres a second, a third of full speed; faster, it crashes.
 * Turning on the spot, the front's corners close fast though the rover
 * itself stands.
 */
export const BUMP_SPEED = 0.3;
/**
 * Metres a pressed bumper must leave between it and the rock to open again:
 * pushing on, the rover would otherwise creep the hair's breadth it stopped
 * short by, part, and touch again every step
 */
const BUMP_RELEASE = 0.01;
/**
 * How much a slope slows the rover: going up a slope that rises this share of
 * a metre each metre, it loses that times this share of its speed (a 15° slope,
 * 0.27, takes 40% off), and going down it gains as much, up to half again
 */
export const UPHILL_DRAG = 1.5;
/**
 * How fast a slope across its way turns the rover downhill: radians for each
 * metre it drives on a slope rising one metre a metre beside it, so on 15°
 * at half speed it turns about 9° a second
 */
export const SIDE_DRIFT = 1.2;
/** The tilt, either way, past which the rover tips over, in degrees */
export const TIP_DEGREES = 30;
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
  /** In radians, 0 faces +z; a faster left side turns it right, toward +x */
  heading: number;
  /** Each side's speed now, in metres a second, negative backwards */
  left = 0;
  right = 0;
  /** Metres driven, forward and back */
  distance = 0;
  /** The rock it ran into, by its place in `rocks`; it stops there */
  crashedInto: number | null = null;
  /** The rock its bumper is pressed against, by its place in `rocks`; it can't go on, only back or away */
  touching: number | null = null;
  /** It tipped over on a slope; it stops there, as after a crash */
  tipped = false;
  /** In radians: its nose up from level, and its right side down from level */
  pitch = 0;
  roll = 0;
  /** How fast its heading grew in the last step, in radians a second: turning right */
  turnRate = 0;

  constructor(
    start: Scenario['start'],
    readonly rocks: Rock[],
    /** It has a bumper at its front, so a slow touch there is no crash */
    readonly bumper = false,
    /** The ground's hills, or none for flat ground */
    readonly ground: Ground | null = null,
  ) {
    this.x = start.x;
    this.z = start.z;
    this.heading = (start.heading * Math.PI) / 180;
    this.tilt();
  }

  /** It moves no more: it crashed or tipped over */
  get stopped(): boolean {
    return this.crashedInto !== null || this.tipped;
  }

  /**
   * Moves the rover `dt` seconds on, each side's motor pulling toward its
   * target speed (a fraction of full speed, -1 to 1). Answers what it ran
   * into in this step: a crash, the bumper's first touch of a rock, or nothing.
   */
  step(dt: number, targetLeft: number, targetRight: number): 'crash' | 'bump' | 'tip' | null {
    this.turnRate = 0;
    if (this.stopped) return null;
    // Standing where it leans past the limit, it goes over, moving or not
    const limit = (TIP_DEGREES * Math.PI) / 180;
    if (Math.abs(this.pitch) > limit || Math.abs(this.roll) > limit) {
      this.tipped = true;
      this.left = this.right = 0;
      return 'tip';
    }
    const pull = 1 - Math.exp(-dt / MOTOR_LAG);
    this.left += (targetLeft * MAX_SPEED - this.left) * pull;
    this.right += (targetRight * MAX_SPEED - this.right) * pull;
    // Up a slope the wheels turn as fast but the rover goes slower, and across
    // one its nose swings downhill. Standing, its motors hold it where it is.
    const along = Math.tan(this.pitch);
    const across = -Math.tan(this.roll);
    const grip = Math.max(
      0,
      Math.min(1.5, 1 - UPHILL_DRAG * Math.sign(this.left + this.right) * along),
    );
    const speed = ((this.left + this.right) / 2) * grip;
    const heading =
      this.heading +
      ((this.left - this.right) / TRACK) * grip * dt -
      SIDE_DRIFT * across * Math.abs(speed) * dt;
    const x = this.x + Math.sin(heading) * speed * dt;
    const z = this.z + Math.cos(heading) * speed * dt;
    // Pressed against a rock, it moves only away from it, and the bumper
    // opens once it is clear by BUMP_RELEASE
    if (this.touching !== null) {
      const rock = this.rocks[this.touching];
      const gap = this.gapTo(rock, x, z, heading);
      if (gap <= this.gapTo(rock, this.x, this.z, this.heading)) {
        this.left = this.right = 0;
        return null;
      }
      if (gap > BUMP_RELEASE) this.touching = null;
    }
    const hit = this.rockAt(x, z, heading);
    if (hit !== null) {
      const closing = this.closingOn(this.rocks[hit.rock]);
      this.left = this.right = 0;
      if (this.bumper && hit.front && closing <= BUMP_SPEED) {
        const first = this.touching === null;
        this.touching = hit.rock;
        return first ? 'bump' : null;
      }
      this.crashedInto = hit.rock;
      this.touching = null;
      return 'crash';
    }
    this.distance += Math.abs(speed * dt);
    this.x = x;
    this.z = z;
    this.turnRate = (heading - this.heading) / dt;
    this.heading = heading;
    this.tilt();
    return null;
  }

  /** Its pitch and roll from the ground where it stands, facing its heading */
  private tilt(): void {
    if (!this.ground) return;
    const slope = this.ground.slope(this.x, this.z);
    const sin = Math.sin(this.heading);
    const cos = Math.cos(this.heading);
    // The rise ahead of it, and to its right (the body's across, as bodyFrame)
    this.pitch = Math.atan(slope.x * sin + slope.z * cos);
    this.roll = -Math.atan(slope.x * cos - slope.z * sin);
  }

  /** The first rock the body would touch standing there, and whether it touches the front, or null */
  private rockAt(x: number, z: number, heading: number): { rock: number; front: boolean } | null {
    const reach = Math.hypot(HALF_WIDTH, HALF_LENGTH);
    for (let i = 0; i < this.rocks.length; i++) {
      const rock = this.rocks[i];
      if (Math.abs(rock.x - x) > reach + rock.r || Math.abs(rock.z - z) > reach + rock.r) continue;
      if (this.gapTo(rock, x, z, heading) < 0) {
        // Its middle ahead of the front: it meets the bumper
        return { rock: i, front: bodyFrame(rock, x, z, heading).along > HALF_LENGTH };
      }
    }
    return null;
  }

  /**
   * How fast the body's point nearest the rock moves toward it, in metres a
   * second: the rover's speed and its turning both
   */
  private closingOn(rock: Rock): number {
    const { across, along } = bodyFrame(rock, this.x, this.z, this.heading);
    const nearAcross = Math.max(-HALF_WIDTH, Math.min(HALF_WIDTH, across));
    const nearAlong = Math.max(-HALF_LENGTH, Math.min(HALF_LENGTH, along));
    const apart = Math.hypot(across - nearAcross, along - nearAlong);
    if (apart === 0) return Infinity;
    const turn = (this.left - this.right) / TRACK;
    const speedAcross = turn * nearAlong;
    const speedAlong = (this.left + this.right) / 2 - turn * nearAcross;
    return (speedAcross * (across - nearAcross) + speedAlong * (along - nearAlong)) / apart;
  }

  /** Metres between the rock and the body standing there, below 0 where they overlap */
  private gapTo(rock: Rock, x: number, z: number, heading: number): number {
    const { across, along } = bodyFrame(rock, x, z, heading);
    const nearAcross = Math.max(-HALF_WIDTH, Math.min(HALF_WIDTH, across));
    const nearAlong = Math.max(-HALF_LENGTH, Math.min(HALF_LENGTH, along));
    return Math.hypot(across - nearAcross, along - nearAlong) - rock.r;
  }
}

/** The rock's centre in the frame of a body standing there: across, then along */
function bodyFrame(rock: Rock, x: number, z: number, heading: number) {
  const dx = rock.x - x;
  const dz = rock.z - z;
  const sin = Math.sin(heading);
  const cos = Math.cos(heading);
  return { across: dx * cos - dz * sin, along: dx * sin + dz * cos };
}
