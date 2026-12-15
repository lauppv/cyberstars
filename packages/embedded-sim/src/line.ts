// The line sensor on A3 and the dark line it follows. The scenario draws the
// line like a turtle: from a start and a heading, straight parts and turns
// along arcs. The sensor looks at a small spot of ground under the rover's
// nose: over the line it reads high, beside it low, and on the edge in
// between by how much of the spot the line covers, so a program can follow
// the edge smoothly. The run also notes how far along the line the sensor
// got following it, for the judge.

import { AREF } from './analog.js';
import type { Board } from './board.js';
import { HALF_LENGTH, type Rover } from './rover.js';
import { PIN } from './wiring.js';

/** One part of a line: straight on for `straight` metres, or a turn of `turn` degrees (+ right) along an arc of `radius` */
export type LinePart = { straight: number } | { turn: number; radius: number };

export interface Line {
  /** Where it starts and which way, as a rover's start */
  from: { x: number; z: number; heading: number };
  /** Its width in metres */
  width: number;
  parts: LinePart[];
}

/** How far ahead of the rover's middle the sensor's spot is, in metres */
export const SENSOR_AHEAD = HALF_LENGTH - 0.1;
/** The spot's width across the line, in metres */
export const SPOT = 0.06;
/** The voltage over bare ground and over the line */
export const LINE_VOLTS = { ground: 0.4, line: 4.6 };
/** The noise on each reading, in volts either way */
const NOISE = 0.02;
/** The longest a point of the line is from the next, in metres */
const STEP = 0.05;
/** The grid that finds the parts of the line near a place, in metres a cell */
const CELL = 1;
/**
 * The shares of the supply above which the chip's input reads HIGH and below
 * which it reads LOW (the ATmega328P's V_IH and V_IL); between them it keeps
 * the level it had
 */
const INPUT_HIGH = 0.6;
const INPUT_LOW = 0.3;
/**
 * The furthest from the line the run tells apart, in metres: past it the
 * sensor is just far, so a check's `within` has to be below it to ever fail
 */
export const WANDER_MAX = CELL;
/**
 * The most of the line the sensor may skip and still be following it, in
 * metres: a corner cut, never a part further along that passes nearby
 */
export const LINE_SKIP = 0.5;

/** A point of the line and how far along it it is, in metres */
interface Point {
  x: number;
  z: number;
  along: number;
}

/** The line as points no further than STEP apart, from its start to its end */
export function linePoints(line: Line): Point[] {
  let { x, z } = line.from;
  let heading = (line.from.heading * Math.PI) / 180;
  let along = 0;
  const points: Point[] = [{ x, z, along }];
  for (const part of line.parts) {
    if ('straight' in part) {
      const n = Math.max(1, Math.ceil(part.straight / STEP));
      for (let i = 0; i < n; i++) {
        x += (Math.sin(heading) * part.straight) / n;
        z += (Math.cos(heading) * part.straight) / n;
        along += part.straight / n;
        points.push({ x, z, along });
      }
    } else {
      const angle = (part.turn * Math.PI) / 180;
      const length = Math.abs(angle) * part.radius;
      const n = Math.max(1, Math.ceil(length / STEP));
      for (let i = 0; i < n; i++) {
        // Each step a chord of the arc, turning half before and half after it
        const turn = angle / n;
        const chord = 2 * part.radius * Math.sin(Math.abs(turn) / 2);
        heading += turn / 2;
        x += Math.sin(heading) * chord;
        z += Math.cos(heading) * chord;
        heading += turn / 2;
        along += length / n;
        points.push({ x, z, along });
      }
    }
  }
  return points;
}

/** The nearest point of a line to a place, found through a grid of its segments */
export class LineShape {
  readonly points: Point[];
  readonly length: number;
  private readonly cells = new Map<string, number[]>();

  constructor(readonly line: Line) {
    this.points = linePoints(line);
    this.length = this.points[this.points.length - 1].along;
    for (let i = 0; i + 1 < this.points.length; i++) {
      const a = this.points[i];
      const b = this.points[i + 1];
      for (let cx = cell(Math.min(a.x, b.x)); cx <= cell(Math.max(a.x, b.x)); cx++) {
        for (let cz = cell(Math.min(a.z, b.z)); cz <= cell(Math.max(a.z, b.z)); cz++) {
          const key = `${cx},${cz}`;
          const list = this.cells.get(key);
          if (list) list.push(i);
          else this.cells.set(key, [i]);
        }
      }
    }
  }

  /**
   * How far a place is from the line's middle, and how far along the line
   * its nearest point is; Infinity past a cell's width from any part of it.
   * With `upTo`, of the line's first `upTo` metres only.
   */
  nearest(x: number, z: number, upTo = Infinity): { distance: number; along: number } {
    let best = { distance: Infinity, along: 0 };
    const seen = new Set<number>();
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        for (const i of this.cells.get(`${cell(x) + dx},${cell(z) + dz}`) ?? []) {
          if (seen.has(i)) continue;
          seen.add(i);
          const a = this.points[i];
          if (a.along > upTo) continue;
          const b = this.points[i + 1];
          const sx = b.x - a.x;
          const sz = b.z - a.z;
          const t = Math.max(
            0,
            Math.min(1, ((x - a.x) * sx + (z - a.z) * sz) / (sx * sx + sz * sz)),
          );
          const distance = Math.hypot(x - (a.x + sx * t), z - (a.z + sz * t));
          if (distance < best.distance)
            best = { distance, along: a.along + (b.along - a.along) * t };
        }
      }
    }
    return best;
  }
}

const cell = (value: number) => Math.floor(value / CELL);

/** The share of a spot `distance` from the line's middle that the line covers, 0 to 1 */
export function coverage(distance: number, width: number): number {
  const from = Math.max(distance - SPOT / 2, -width / 2);
  const to = Math.min(distance + SPOT / 2, width / 2);
  return Math.max(0, to - from) / SPOT;
}

/** How the sensor went along the line, for the report */
export interface LineProgress {
  /** The line's length, in metres */
  length: number;
  /** The cycle the sensor first saw the line, some of it under its spot, or null */
  touched: number | null;
  /**
   * The furthest along the line the sensor followed it, in metres: from its
   * start on, never skipping more than LINE_SKIP of it at once
   */
  reached: number;
  /** The cycle it came to the line's end following it, or null */
  end: number | null;
  /** The furthest the sensor strayed from the line's middle between its first touch and the end, in metres */
  wander: number;
  /** How far the sensor was from the line's middle when the report was taken, in metres */
  last: number;
}

export class LineSensor {
  readonly shape: LineShape;
  /** The voltage on A3 now, before the noise */
  volts: number = LINE_VOLTS.ground;
  /** A3 read as a digital pin */
  private level: 0 | 1 = 0;
  private readonly progress: LineProgress;

  constructor(
    private readonly board: Board,
    private readonly rover: Rover,
    line: Line,
    private readonly random: () => number,
  ) {
    this.shape = new LineShape(line);
    this.progress = {
      length: this.shape.length,
      touched: null,
      reached: 0,
      end: null,
      wander: 0,
      last: Infinity,
    };
    this.update(0);
  }

  /** The spot under the nose, where the rover stands now */
  get spot(): { x: number; z: number } {
    const { x, z, heading } = this.rover;
    return { x: x + Math.sin(heading) * SENSOR_AHEAD, z: z + Math.cos(heading) * SENSOR_AHEAD };
  }

  /** After each world step at `cycle`: the reading, and how far along the line the sensor got */
  update(cycle: number): void {
    const { x, z } = this.spot;
    const { distance } = this.shape.nearest(x, z);
    const { width } = this.shape.line;
    this.volts =
      LINE_VOLTS.ground + (LINE_VOLTS.line - LINE_VOLTS.ground) * coverage(distance, width);
    const noisy = Math.max(0, Math.min(AREF, this.volts + (this.random() * 2 - 1) * NOISE));
    this.board.adc.channelValues[PIN.LINE - PIN.LIGHT] = noisy;
    // The level a digitalRead gets holds between the chip's two thresholds, as
    // its input does: a sensor riding the line's edge would otherwise flip the
    // pin every step and fill the report with edges nobody steered by
    if (this.volts > AREF * INPUT_HIGH) this.level = 1;
    else if (this.volts < AREF * INPUT_LOW) this.level = 0;
    this.board.drive(PIN.LINE, this.level);
    const p = this.progress;
    p.last = distance;
    // It sees the line while any of it is under the spot, as on its edge
    const over = distance < width / 2 + SPOT / 2;
    if (over && p.touched === null) p.touched = cycle;
    if (p.touched === null || p.end !== null) return;
    p.wander = Math.max(p.wander, Math.min(distance, WANDER_MAX));
    if (!over) return;
    // Only the line up to a little past where it has got counts: where the
    // line comes back near itself or crosses, the part further along is
    // under the spot too, and would carry the sensor ahead
    const followed = this.shape.nearest(x, z, p.reached + LINE_SKIP);
    if (followed.distance >= width / 2 + SPOT / 2) return;
    p.reached = Math.max(p.reached, followed.along);
    if (followed.along >= this.shape.length - width) p.end = cycle;
  }

  report(): LineProgress {
    const round = (value: number) => Math.round(value * 1000) / 1000;
    const p = this.progress;
    return {
      ...p,
      length: round(p.length),
      reached: round(p.reached),
      wander: round(p.wander),
      last: round(Math.min(p.last, CELL)),
    };
  }
}
