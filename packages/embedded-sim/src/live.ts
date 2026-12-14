// A run the page plays as it goes (#753): the simulation cut into frames,
// each saying how the board and the rover look at its end and what the sketch
// printed since the one before. It keeps up with real time when the device
// can; when it can't, the run goes slower and never skips ahead, so a slow
// device shows the same run in slow motion, as the judge's report would.

import type { Scenario } from './scenario.js';
import { Simulation } from './simulation.js';
import { CLOCK_HZ, PIN_COUNT } from './wiring.js';

/** The most wall time one frame plays, so a tab that waited long doesn't jump */
export const FRAME_MAX_MS = 50;
/** Simulated time run between two looks at the clock, in cycles: 2 ms */
const CHUNK = CLOCK_HZ / 500;

export interface Frame {
  /** Simulated seconds the run has reached */
  seconds: number;
  /** Each pin's level at the frame's end */
  levels: (0 | 1)[];
  /** Each pin's share of the frame spent high, 0 to 1 */
  duty: number[];
  /** Which pins the program has made outputs */
  outputs: boolean[];
  /** What the sketch printed during the frame */
  serial: string;
  /**
   * Metres; heading in degrees, 0 faces +z and 90 faces +x; each side's
   * speed in metres a second, negative backwards; the rock it hit, by its
   * place in placeRocks(scenario), or null
   */
  rover: {
    x: number;
    z: number;
    heading: number;
    left: number;
    right: number;
    crashed: boolean;
    crashedInto: number | null;
  };
  /** Simulated time over wall time for this frame: 1 keeps up, below 1 is slow motion */
  pace: number;
  /** The scenario's time is up */
  done: boolean;
}

export class LiveRun {
  private readonly simulation: Simulation;
  private serial = '';
  private lastCycle = 0;
  private readonly lastHigh = new Array<number>(PIN_COUNT).fill(0);

  constructor(program: string | Uint16Array, scenario: Scenario) {
    this.simulation = new Simulation(program, scenario);
    this.simulation.onSerial = (char) => {
      this.serial += char;
    };
  }

  get done(): boolean {
    return this.simulation.done;
  }

  /**
   * Plays `wallMs` of real time, at most FRAME_MAX_MS, spending no more than
   * `budgetMs` of `now()`'s time on it, and answers the frame: the run reaches
   * as far as the budget lets it, so a device too slow for real time plays it slower
   */
  play(wallMs: number, budgetMs: number, now: () => number): Frame {
    const wanted = Math.min(Math.max(wallMs, 0), FRAME_MAX_MS);
    const from = this.simulation.cycle;
    const goal = from + Math.round((wanted / 1000) * CLOCK_HZ);
    const stop = now() + budgetMs;
    while (this.simulation.cycle < goal && !this.simulation.done && now() < stop) {
      this.simulation.runUntil(Math.min(goal, this.simulation.cycle + CHUNK));
    }
    const ran = ((this.simulation.cycle - from) / CLOCK_HZ) * 1000;
    return this.frame(wanted > 0 ? Math.min(1, ran / wanted) : 1);
  }

  /** How the run stands now, from the end of the last frame */
  frame(pace = 1): Frame {
    const { board, rover } = this.simulation;
    const cycle = this.simulation.cycle;
    const span = cycle - this.lastCycle;
    const levels: (0 | 1)[] = [];
    const duty: number[] = [];
    const outputs: boolean[] = [];
    for (let pin = 0; pin < PIN_COUNT; pin++) {
      const level = board.level(pin);
      const high = board.pins[pin].highCycles(cycle);
      levels.push(level);
      duty.push(span > 0 ? Math.min(1, (high - this.lastHigh[pin]) / span) : level);
      outputs.push(board.isOutput(pin));
      this.lastHigh[pin] = high;
    }
    this.lastCycle = cycle;
    const serial = this.serial;
    this.serial = '';
    return {
      seconds: cycle / CLOCK_HZ,
      levels,
      duty,
      outputs,
      serial,
      rover: {
        x: rover.x,
        z: rover.z,
        heading: (rover.heading * 180) / Math.PI,
        left: rover.left,
        right: rover.right,
        crashed: rover.crashedInto !== null,
        crashedInto: rover.crashedInto,
      },
      pace,
      done: this.simulation.done,
    };
  }
}
