import { describe, it, expect } from 'vitest';
import { PinTrace, type EntryBudget } from './pin-trace.js';

const budget = (left = 100): EntryBudget => ({ left, truncated: false });

/** Edges of a square wave: high for `high` cycles every `period`, `count` times from `from` */
function square(trace: PinTrace, from: number, period: number, high: number, count: number) {
  for (let k = 0; k < count; k++) {
    trace.set(1, from + k * period);
    trace.set(0, from + k * period + high);
  }
}

describe('PinTrace', () => {
  it('keeps a few edges as they came', () => {
    const trace = new PinTrace(budget());
    trace.set(1, 100);
    trace.set(1, 150);
    trace.set(0, 500);
    expect(trace.entries()).toEqual([
      { at: 100, level: 1 },
      { at: 500, level: 0 },
    ]);
  });

  it('folds a repeating signal into one stretch and gives the entries back', () => {
    const b = budget();
    const trace = new PinTrace(b);
    square(trace, 1000, 16384, 12800, 200);
    expect(trace.entries()).toEqual([
      { from: 1000, to: 1000 + 199 * 16384 + 12800, period: 16384, high: 12800, ends: 0 },
    ]);
    expect(b.left).toBe(99);
  });

  it('says the level a stretch leaves the pin at, and its exact mean period', () => {
    const trace = new PinTrace(budget());
    // A period of 1000.5 cycles on average, ending on a rise
    for (let k = 0; k < 16000; k++) {
      trace.set(1, Math.round(k * 1000.5));
      if (k < 15999) trace.set(0, Math.round(k * 1000.5) + 300);
    }
    expect(trace.entries()).toEqual([
      expect.objectContaining({ to: Math.round(15999 * 1000.5), ends: 1 }),
    ]);
    expect((trace.entries()[0] as { period: number }).period).toBeCloseTo(1000.5, 1);
  });

  it('starts a new stretch when the duty changes', () => {
    const trace = new PinTrace(budget());
    square(trace, 0, 1000, 250, 10);
    square(trace, 10_000, 1000, 750, 10);
    const entries = trace.entries();
    expect(entries[0]).toMatchObject({ from: 0, period: 1000, high: 250 });
    expect(entries.at(-1)).toMatchObject({ period: 1000, high: 750 });
    expect(entries.length).toBeLessThan(6);
  });

  it('keeps small wobbles inside a stretch', () => {
    const trace = new PinTrace(budget());
    for (let k = 0; k < 50; k++) {
      trace.set(1, k * 1000 + (k % 3));
      trace.set(0, k * 1000 + 500 - (k % 2));
    }
    expect(trace.entries()).toHaveLength(1);
  });

  it('stops at the budget and says so', () => {
    const b = budget(3);
    const trace = new PinTrace(b);
    const other = new PinTrace(b);
    for (const at of [10, 25, 90]) trace.set(trace.level === 1 ? 0 : 1, at);
    other.set(1, 100);
    expect(b.truncated).toBe(true);
    expect(trace.truncated).toBe(false);
    expect(other.truncated).toBe(true);
    expect(other.entries()).toEqual([]);
    expect(other.level).toBe(1);
  });

  it('keeps a pin its own entries once another used up the shared ones', () => {
    const b: EntryBudget = { left: 3, own: 2, truncated: false };
    const motor = new PinTrace(b);
    const lamp = new PinTrace(b);
    for (const at of [10, 25, 90, 130, 300, 310]) motor.set(motor.level === 1 ? 0 : 1, at);
    expect(motor.truncated).toBe(true);
    expect(motor.entries()).toHaveLength(5);
    lamp.set(1, 400);
    lamp.set(0, 900);
    expect(lamp.truncated).toBe(false);
    expect(lamp.entries()).toEqual([
      { at: 400, level: 1 },
      { at: 900, level: 0 },
    ]);
  });

  it('gives a pin back its own entries when they fold, not the others', () => {
    const b: EntryBudget = { left: 0, own: 7, truncated: false };
    const lamp = new PinTrace(b);
    const motor = new PinTrace(b);
    square(lamp, 0, 1000, 500, 4);
    expect(lamp.entries()).toHaveLength(1);
    expect(b.left).toBe(0);
    for (const at of [4010, 4025, 4090, 4130, 4300, 4310, 4700, 4720]) {
      motor.set(motor.level === 1 ? 0 : 1, at);
    }
    expect(motor.truncated).toBe(true);
    lamp.set(1, 9000);
    lamp.set(0, 9900);
    expect(lamp.truncated).toBe(false);
    expect(lamp.entries()).toHaveLength(3);
  });

  it('gives back to each side what a fold took from it', () => {
    const b: EntryBudget = { left: 4, own: 3, truncated: false };
    const trace = new PinTrace(b);
    square(trace, 0, 1000, 500, 4);
    expect(trace.entries()).toHaveLength(1);
    expect(b.left).toBe(3);
  });

  it('counts the cycles spent high', () => {
    const trace = new PinTrace(budget());
    trace.set(1, 100);
    trace.set(0, 300);
    trace.set(1, 1000);
    expect(trace.highCycles(1500)).toBe(700);
  });
});
