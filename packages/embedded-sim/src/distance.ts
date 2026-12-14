// The ultrasonic distance sensor at the rover's front, an HC-SR04: a pulse
// of at least 10 µs on TRIG (pin 9) sends a sound out, and the sensor answers
// on ECHO (pin 10) with a high whose length is the sound's way to the nearest
// rock and back, 58 µs a centimetre, up to 4 m. With nothing in range the
// echo is the long one a real sensor gives. The beam is as wide as the rover
// up close, unless the scenario asks for a real sensor's narrow cone: a trial
// with the narrow one had the rover scrape rocks with its side while the
// sensor saw nothing, which a first lesson on distance shouldn't have to explain.

import type { Board } from './board.js';
import { HALF_LENGTH, HALF_WIDTH, type Rover } from './rover.js';
import type { Rock, Scenario } from './scenario.js';
import { CLOCK_HZ, PIN } from './wiring.js';

/** The farthest the sensor hears a rock, in metres */
export const SENSOR_RANGE = 4;
/** Microseconds of echo a centimetre of distance: there and back at the speed of sound */
export const US_PER_CM = 58;
/** The shortest TRIG pulse that sends a sound, in cycles: 10 µs */
const TRIG_MIN = CLOCK_HZ * 10e-6;
/** The sensor sends its burst before it raises ECHO, in cycles: 250 µs */
const ECHO_DELAY = CLOCK_HZ * 250e-6;
/** The echo of a sound that met nothing, in cycles: 38 ms */
const NO_ECHO = CLOCK_HZ * 38e-3;
/** Half the angle of the beam's fan: wide as the prototype's, narrow as a real HC-SR04's 15° cone */
const HALF_ANGLE = { wide: (20 * Math.PI) / 180, narrow: (7.5 * Math.PI) / 180 };
/** The sensor sits this far ahead of the rover's middle, in metres */
const SENSOR_AHEAD = HALF_LENGTH + 0.02;

/** What a sound heard: from where it went out, and where it met a rock (null for nothing in range); metres */
export interface Ping {
  /** The cycle it went out at */
  at: number;
  from: { x: number; z: number };
  /** The way the sensor faced, in radians, 0 facing +z */
  heading: number;
  hit: { x: number; z: number } | null;
  /** Metres to the rock, before the noise */
  distance: number | null;
}

export class DistanceSensor {
  /** The last sound sent */
  ping: Ping | null = null;
  private trigRose = -1;
  /** The cycle the echo going on ends at; no new sound goes out before */
  private busyUntil = -1;

  constructor(
    private readonly board: Board,
    private readonly rover: Rover,
    private readonly random: () => number,
    private readonly beam: Scenario['beam'],
  ) {
    // The sensor holds ECHO low between its answers
    board.drive(PIN.DISTANCE_ECHO, 0, 0);
  }

  /** The chip put `level` on TRIG at `cycle` */
  trig(level: 0 | 1, cycle: number): void {
    if (level === 1) {
      this.trigRose = cycle;
      return;
    }
    if (this.trigRose < 0 || cycle - this.trigRose < TRIG_MIN || cycle < this.busyUntil) return;
    this.trigRose = -1;
    const ping = this.listen(cycle);
    this.ping = ping;
    const length =
      ping.distance === null
        ? NO_ECHO
        : // A little noise: half a percent and half a centimetre
          (((ping.distance * 100 * (1 + (this.random() - 0.5) * 0.01) + (this.random() - 0.5)) *
            US_PER_CM) /
            1e6) *
          CLOCK_HZ;
    const rise = Math.round(cycle + ECHO_DELAY);
    const fall = Math.round(rise + Math.max(US_PER_CM * 2e-6 * CLOCK_HZ, length));
    this.busyUntil = fall;
    const { cpu } = this.board;
    cpu.addClockEvent(() => this.board.drive(PIN.DISTANCE_ECHO, 1, rise), rise - cpu.cycles);
    cpu.addClockEvent(() => this.board.drive(PIN.DISTANCE_ECHO, 0, fall), fall - cpu.cycles);
  }

  /** The nearest rock in the beam as the rover stands now */
  private listen(at: number): Ping {
    const { rover } = this;
    const fx = Math.sin(rover.heading);
    const fz = Math.cos(rover.heading);
    const from = { x: rover.x + fx * SENSOR_AHEAD, z: rover.z + fz * SENSOR_AHEAD };
    const best = nearestOnRays(from, rover.heading, rover.rocks, this.beam);
    const { heading } = rover;
    if (best > SENSOR_RANGE) return { at, from, heading, hit: null, distance: null };
    return {
      at,
      from,
      heading,
      hit: { x: from.x + fx * best, z: from.z + fz * best },
      distance: best,
    };
  }
}

/**
 * Metres along the beam to the nearest rock: a fan of rays from the sensor,
 * and for the wide beam rays straight ahead from across the rover's front too
 */
export function nearestOnRays(
  from: { x: number; z: number },
  heading: number,
  rocks: readonly Rock[],
  beam: Scenario['beam'],
): number {
  const fx = Math.sin(heading);
  const fz = Math.cos(heading);
  const near = rocks.filter((r) => Math.hypot(r.x - from.x, r.z - from.z) < SENSOR_RANGE + r.r);
  const rays: [offset: number, angle: number][] = [];
  for (let k = -4; k <= 4; k++) rays.push([0, heading + (k / 4) * HALF_ANGLE[beam]]);
  if (beam === 'wide') {
    for (const offset of [-HALF_WIDTH, -HALF_WIDTH / 2, HALF_WIDTH / 2, HALF_WIDTH]) {
      rays.push([offset, heading]);
    }
  }
  let best = Infinity;
  for (const [offset, angle] of rays) {
    const dx = Math.sin(angle);
    const dz = Math.cos(angle);
    // A ray from across the front starts beside the sensor, at a right angle to the heading
    const sx = from.x + fz * offset;
    const sz = from.z - fx * offset;
    for (const rock of near) {
      const ox = sx - rock.x;
      const oz = sz - rock.z;
      const b = ox * dx + oz * dz;
      const c = ox * ox + oz * oz - rock.r * rock.r;
      if (c < 0) return 0;
      const disc = b * b - c;
      if (disc < 0 || b > 0) continue;
      best = Math.min(best, -b - Math.sqrt(disc));
    }
  }
  return best;
}
