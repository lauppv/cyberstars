// The button on pin 12: a switch from the pin to ground, so pressed it pulls
// the pin low and released it lets go, and the pin floats unless the sketch
// turned its pull-up on (Part 2's first lesson about pull-ups). A press and a
// release bounce: the contacts touch and part a few times before they settle,
// which a lesson about debouncing has to fix.

import type { Board } from './board.js';
import { CLOCK_HZ, PIN } from './wiring.js';

/** The fewest and most times the contacts part again before they settle */
const BOUNCES = { min: 2, max: 6 };
/** The shortest and longest gap between two bounces, in cycles: 50 to 300 µs, so a bounce is over within 4 ms */
const GAP = { min: CLOCK_HZ * 50e-6, max: CLOCK_HZ * 300e-6 };

export class Button {
  pressed = false;
  /** Counts presses and releases, so a bounce of an older one that is still due does nothing */
  private change = 0;

  constructor(
    private readonly board: Board,
    private readonly random: () => number,
    private readonly bounce: boolean,
  ) {}

  /** Pressed or released at `cycle`, the cycle a clock event was meant for or the one the chip is at */
  set(pressed: boolean, cycle = this.board.cpu.cycles): void {
    if (pressed === this.pressed) return;
    this.pressed = pressed;
    const change = ++this.change;
    if (!this.bounce) {
      this.contact(pressed, cycle);
      return;
    }
    // Touch, part, touch...: the last contact is the one asked for
    const bounces = BOUNCES.min + Math.floor(this.random() * (BOUNCES.max - BOUNCES.min + 1));
    let at = cycle;
    let closed = pressed;
    this.contact(closed, at);
    for (let i = 0; i < bounces * 2; i++) {
      at += Math.round(GAP.min + this.random() * (GAP.max - GAP.min));
      closed = !closed;
      const level = closed;
      const when = at;
      this.board.cpu.addClockEvent(() => {
        if (change === this.change) this.contact(level, when);
      }, when - this.board.cpu.cycles);
    }
  }

  private contact(closed: boolean, cycle: number): void {
    if (closed) this.board.drive(PIN.BUTTON, 0, cycle);
    else this.board.release(PIN.BUTTON, cycle);
  }
}
