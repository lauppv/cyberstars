// The scope beside the board (#755): the pins a lesson names, drawn over
// time as an oscilloscope on a bench draws them. A run keeps the newest edges
// of those pins on its own, apart from the report's budget, which a long run
// spends early, so the scope still sees the last pulse at the run's 30th
// second. Every time is a cycle of the chip's clock, never the wall clock,
// so the picture is the same on any device.

import { SENSOR_RANGE, US_PER_CM } from './distance.js';
import { CLOCK_HZ } from './wiring.js';

/** The widths the scope can show, in seconds: a lesson starts on one, the student steps between them */
export const SCOPE_SPANS = [
  0.0001, 0.0002, 0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5,
] as const;
/** The most pins one scope shows */
export const SCOPE_CHANNELS_MAX = 4;
/** The most readings under one scope's picture */
export const SCOPE_READINGS_MAX = 3;
/** The newest edges a channel keeps: a PWM's 1 kHz for two seconds */
export const SCOPE_EDGES_MAX = 4096;
/** The share of the picture before the trigger, as on a bench scope */
export const PRE_TRIGGER = 0.1;

/**
 * What a reading under the picture says, about one pin: `duty` the share of
 * a period spent high, `period` the time from a rise to the next, `pulse` the
 * length of the last whole high, `distance` that length as the distance
 * sensor's echo, in centimetres
 */
export const READING_KINDS = ['duty', 'period', 'pulse', 'distance'] as const;
export type ReadingKind = (typeof READING_KINDS)[number];

export interface ScopeSetup {
  /** The pins drawn, top to bottom */
  pins: number[];
  /**
   * The edge the picture holds still on, the last one whose whole picture has
   * been played; null for a picture that rolls with the run, for slow signals
   */
  trigger: { pin: number; edge: 'rise' | 'fall' } | null;
  /** The width the scope starts on, in seconds, one of SCOPE_SPANS */
  span: number;
  readings: { kind: ReadingKind; pin: number }[];
}

/** A time the pin held a level, in cycles */
export interface Segment {
  from: number;
  to: number;
  level: 0 | 1;
}

/**
 * The newest edges of one pin, at most `capacity`: past it the oldest goes,
 * and what the pin did before the oldest kept is no longer known. A pin
 * starts low at cycle 0, as in the report.
 */
export class ScopeTrace {
  private readonly cycles: Float64Array;
  private readonly levels: Uint8Array;
  private start = 0;
  private count = 0;
  /** The cycle from which the pin's level is known */
  since = 0;
  /** The level from `since` to the oldest kept edge */
  private base: 0 | 1 = 0;

  constructor(private readonly capacity = SCOPE_EDGES_MAX) {
    this.cycles = new Float64Array(capacity);
    this.levels = new Uint8Array(capacity);
  }

  /** The level the pin went to at `cycle`, never before the last one kept */
  push(cycle: number, level: 0 | 1): void {
    if (this.count === this.capacity) {
      this.since = this.cycles[this.start];
      this.base = this.levels[this.start] as 0 | 1;
      this.start = (this.start + 1) % this.capacity;
      this.count--;
    }
    const at = (this.start + this.count) % this.capacity;
    this.cycles[at] = cycle;
    this.levels[at] = level;
    this.count++;
  }

  /** Forgets every edge: the pin was at `level` from `cycle` on */
  restart(cycle: number, level: 0 | 1): void {
    this.start = 0;
    this.count = 0;
    this.since = cycle;
    this.base = level;
  }

  /** The newest `count` edges kept (all of them by default), oldest first, as cycle and level pairs */
  edges(count = this.count): number[] {
    const out: number[] = [];
    for (let i = Math.max(0, this.count - count); i < this.count; i++) {
      const at = (this.start + i) % this.capacity;
      out.push(this.cycles[at], this.levels[at]);
    }
    return out;
  }

  /** The level the pin had right after the oldest edge kept, or before any: the start of what is known */
  get first(): { cycle: number; level: 0 | 1 } {
    return { cycle: this.since, level: this.base };
  }

  private cycleAt(i: number): number {
    return this.cycles[(this.start + i) % this.capacity];
  }

  private levelAt(i: number): 0 | 1 {
    return this.levels[(this.start + i) % this.capacity] as 0 | 1;
  }

  /** The first kept edge after `cycle`, by its place */
  private after(cycle: number): number {
    let lo = 0;
    let hi = this.count;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.cycleAt(mid) <= cycle) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  /** The last `edge` at or before `cycle`, or null */
  lastEdge(edge: 'rise' | 'fall', cycle: number): number | null {
    const want = edge === 'rise' ? 1 : 0;
    for (let i = this.after(cycle) - 1; i >= 0; i--) {
      if (this.levelAt(i) !== want) continue;
      // A kept edge is a change, unless it repeats the level before it, which a restart can leave
      const before = i > 0 ? this.levelAt(i - 1) : this.base;
      if (before !== want) return this.cycleAt(i);
    }
    return null;
  }

  /** What the pin did from `from` to `to`, as far as it is known: nothing before `since` */
  segments(from: number, to: number): Segment[] {
    const start = Math.max(from, this.since);
    if (start >= to) return [];
    const out: Segment[] = [];
    let i = this.after(start);
    let level = i > 0 ? this.levelAt(i - 1) : this.base;
    let at = start;
    for (; i < this.count && this.cycleAt(i) < to; i++) {
      const next = this.cycleAt(i);
      const nextLevel = this.levelAt(i);
      if (nextLevel === level) continue;
      if (next > at) out.push({ from: at, to: next, level });
      at = next;
      level = nextLevel;
    }
    out.push({ from: at, to, level });
    return out;
  }
}

/** One picture: the time it shows, in cycles, the trigger's cycle, and each pin's segments in it */
export interface Sweep {
  from: number;
  to: number;
  trigger: number | null;
  lines: { pin: number; segments: Segment[] }[];
}

/**
 * The picture at `now` for a width of `span` seconds: held on the last
 * trigger whose whole picture has played, or the last `span` for a scope
 * with no trigger; null while no trigger has come yet. A width wider than
 * the trigger pin's kept edges, whose triggers are all too new, rolls too
 */
export function sweep(
  setup: ScopeSetup,
  traces: ReadonlyMap<number, ScopeTrace>,
  span: number,
  now: number,
): Sweep | null {
  const width = Math.round(span * CLOCK_HZ);
  let from = Math.max(0, now - width);
  let trigger: number | null = null;
  if (setup.trigger) {
    const pre = Math.round(width * PRE_TRIGGER);
    const trace = traces.get(setup.trigger.pin);
    trigger = trace?.lastEdge(setup.trigger.edge, now - (width - pre)) ?? null;
    if (trigger !== null) from = trigger - pre;
    // Without the edges it dropped the trace can't tell where an old enough trigger was
    else if (!trace || trace.since === 0) return null;
  }
  const to = from + width;
  const lines = setup.pins.map((pin) => ({
    pin,
    segments: traces.get(pin)?.segments(from, Math.min(to, now)) ?? [],
  }));
  return { from, to, trigger, lines };
}

/** A reading's value: a share from 0 to 1 for `duty`, seconds for `period` and `pulse`, centimetres for `distance` */
export interface Reading {
  kind: ReadingKind;
  pin: number;
  /** null when the picture holds too little to tell, or, for `distance`, an echo of nothing in range */
  value: number | null;
  /** For `distance`: the echo's length in seconds, there even when nothing was in range */
  seconds?: number;
}

/** The starts of the highs that are whole in the picture, with their ends */
function highs(segments: Segment[]): { rise: number; fall: number }[] {
  const out: { rise: number; fall: number }[] = [];
  segments.forEach((segment, i) => {
    // A high cut by the picture's edge, or by where the pin is known from, is not whole
    if (segment.level !== 1 || i === 0 || i === segments.length - 1) return;
    out.push({ rise: segment.from, fall: segment.to });
  });
  return out;
}

/** What the readings the lesson asks for say of the picture */
export function readingsOf(setup: ScopeSetup, picture: Sweep): Reading[] {
  return setup.readings.map(({ kind, pin }) => {
    const segments = picture.lines.find((line) => line.pin === pin)?.segments ?? [];
    const whole = highs(segments);
    const rises = segments
      .slice(1)
      .filter((s) => s.level === 1)
      .map((s) => s.from);
    if (kind === 'duty') {
      if (rises.length < 2) {
        // A level all along is 0% or 100%; a single edge says nothing yet
        const levels = new Set(segments.map((s) => s.level));
        const steady = segments.length === 1 && levels.size === 1;
        return { kind, pin, value: steady ? segments[0].level : null };
      }
      const first = rises[0];
      const last = rises[rises.length - 1];
      let high = 0;
      for (const s of segments) {
        if (s.level === 1) high += Math.max(0, Math.min(s.to, last) - Math.max(s.from, first));
      }
      return { kind, pin, value: high / (last - first) };
    }
    if (kind === 'period') {
      return {
        kind,
        pin,
        value:
          rises.length < 2 ? null : (rises[rises.length - 1] - rises[rises.length - 2]) / CLOCK_HZ,
      };
    }
    const lastHigh = whole.at(-1);
    if (!lastHigh) return { kind, pin, value: null };
    const seconds = (lastHigh.fall - lastHigh.rise) / CLOCK_HZ;
    if (kind === 'pulse') return { kind, pin, value: seconds };
    const cm = (seconds * 1e6) / US_PER_CM;
    return { kind, pin, value: cm > SENSOR_RANGE * 100 ? null : cm, seconds };
  });
}
