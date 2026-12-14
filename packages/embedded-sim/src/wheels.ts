// The wheel counters on pins 2 and 3, the chip's two external interrupts: a
// slotted disc on each side's wheel and a light gate, giving a pulse for each
// step of the wheel's turn, high for a quarter of it. A program counts them
// to know how far and how fast each side went. At full speed a pulse is high
// about 11 ms, so a loop that polls with a delay misses some, and one with
// an interrupt doesn't.

import type { Board } from './board.js';
import { WHEEL_RADIUS, type Rover } from './rover.js';
import { CLOCK_HZ, PIN } from './wiring.js';

/** The share of each pulse the counter's output is high */
export const PULSE_HIGH = 0.25;

const CIRCUMFERENCE = 2 * Math.PI * WHEEL_RADIUS;

interface Side {
  pin: number;
  /** Pulses the wheel has turned through, a fraction included */
  phase: number;
}

export class WheelCounters {
  private readonly sides: { left: Side; right: Side } = {
    left: { pin: PIN.WHEEL_COUNTER_LEFT, phase: 0 },
    right: { pin: PIN.WHEEL_COUNTER_RIGHT, phase: 0 },
  };

  constructor(
    private readonly board: Board,
    private readonly rover: Rover,
    /** Pulses for one turn of a wheel */
    private readonly pulses: number,
  ) {
    for (const side of Object.values(this.sides)) board.drive(side.pin, 0, 0);
  }

  /**
   * At `at`, after the rover moved: each side's edges over the next `span`
   * cycles, at the cycle each falls on with the side's speed now, so the
   * chip sees them on time and a steady speed gives a steady rhythm
   */
  schedule(at: number, span: number): void {
    for (const key of ['left', 'right'] as const) {
      const side = this.sides[key];
      // Forward or back, the disc turns and the gate counts
      const perCycle = ((Math.abs(this.rover[key]) / CIRCUMFERENCE) * this.pulses) / CLOCK_HZ;
      if (perCycle === 0) continue;
      const from = side.phase;
      const to = from + perCycle * span;
      // Each pulse k is high from phase k to k + PULSE_HIGH
      for (let k = Math.floor(from); k <= to; k++) {
        for (const [edge, level] of [
          [k, 1],
          [k + PULSE_HIGH, 0],
        ] as const) {
          if (edge <= from || edge > to) continue;
          const cycle = Math.round(at + (edge - from) / perCycle);
          this.board.cpu.addClockEvent(
            () => this.board.drive(side.pin, level, cycle),
            cycle - this.board.cpu.cycles,
          );
        }
      }
      side.phase = to;
    }
  }

  /** Whole pulses each side has given so far, as a counter that missed none would have them */
  get counted(): { left: number; right: number } {
    return {
      left: Math.floor(this.sides.left.phase),
      right: Math.floor(this.sides.right.phase),
    };
  }
}
