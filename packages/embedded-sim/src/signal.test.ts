import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { PinTrace, type PinEntry } from './pin-trace.js';
import { parseScenario } from './scenario.js';
import { firstHigh, highTime, intervalsAt, levelAt, pulsesOf, risesIn } from './signal.js';
import { simulate } from './simulation.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

describe('pulsesOf', () => {
  it('pairs each rise with its fall, and a pin still high stays so to the end', () => {
    const entries: PinEntry[] = [
      { at: 10, level: 1 },
      { at: 30, level: 0 },
      { at: 50, level: 1 },
    ];
    expect(pulsesOf(entries, 100)).toEqual([
      { start: 10, period: 0, high: 20, count: 1 },
      { start: 50, period: 0, high: 50, count: 1 },
    ]);
  });

  it('reads a stretch that ends low as all its pulses', () => {
    // Rises at 100, 200, 300, 400, each high for 30; the last fall at 430
    const entries: PinEntry[] = [{ from: 100, to: 430, period: 100, high: 30, ends: 0 }];
    expect(pulsesOf(entries, 1000)).toEqual([{ start: 100, period: 100, high: 30, count: 4 }]);
  });

  it('reads a stretch that ends high as its pulses and a rise that waits for its fall', () => {
    const entries: PinEntry[] = [
      { from: 100, to: 400, period: 100, high: 30, ends: 1 },
      { at: 470, level: 0 },
    ];
    expect(pulsesOf(entries, 1000)).toEqual([
      { start: 100, period: 100, high: 30, count: 3 },
      { start: 400, period: 0, high: 70, count: 1 },
    ]);
  });

  it('keeps a long stretch whose period is not a whole cycle in step to its last rise', () => {
    // A 1 kHz blink of 16000.4 cycles on average for 20000 periods, ending on a rise
    const trace = new PinTrace({ left: 100, truncated: false });
    for (let k = 0; k <= 20_000; k++) {
      trace.set(1, Math.round(k * 16_000.4));
      if (k < 20_000) trace.set(0, Math.round(k * 16_000.4) + 8000);
    }
    const end = Math.round(20_000 * 16_000.4) + 100;
    const runs = risesIn(pulsesOf(trace.entries(), end), 0, end);
    expect(runs.reduce((sum, run) => sum + run.count, 0)).toBe(20_001);
    const [closed, last] = runs;
    expect(last.first - (closed.first + (closed.count - 1) * closed.period)).toBeCloseTo(
      16_000.4,
      0,
    );
  });
});

describe('reading pulses', () => {
  // A million pulses: every answer must come from arithmetic, not a walk
  const fast = [{ start: 0, period: 4, high: 1, count: 1_000_000 }];
  const blink = [
    { start: 100, period: 100, high: 30, count: 4 },
    { start: 1000, period: 0, high: 500, count: 1 },
  ];

  it('knows the level at any cycle', () => {
    expect(levelAt(blink, 99)).toBe(0);
    expect(levelAt(blink, 100)).toBe(1);
    expect(levelAt(blink, 129)).toBe(1);
    expect(levelAt(blink, 130)).toBe(0);
    expect(levelAt(blink, 429)).toBe(1);
    expect(levelAt(blink, 430)).toBe(0);
    expect(levelAt(blink, 1200)).toBe(1);
    expect(levelAt(blink, 1500)).toBe(0);
    expect(levelAt(fast, 3_999_997)).toBe(0);
    expect(levelAt(fast, 3_999_996)).toBe(1);
  });

  it('adds up the time high over a window, cutting pulses at its edges', () => {
    expect(highTime(blink, 0, 2000)).toBe(4 * 30 + 500);
    expect(highTime(blink, 115, 215)).toBe(15 + 15);
    expect(highTime(fast, 0, 4_000_000)).toBe(1_000_000);
    expect(highTime(fast, 2, 4_000_000)).toBe(999_999);
  });

  it('finds the rises in a window as runs', () => {
    expect(risesIn(blink, 150, 2000)).toEqual([
      { first: 200, period: 100, count: 3 },
      { first: 1000, period: 0, count: 1 },
    ]);
    expect(risesIn(fast, 10, 21)).toEqual([{ first: 12, period: 4, count: 3 }]);
    expect(risesIn(blink, 450, 999)).toEqual([]);
  });

  it('finds the first moment the pin is high in a window', () => {
    expect(firstHigh(blink, 0, 2000)).toBe(100);
    expect(firstHigh(blink, 115, 2000)).toBe(115);
    expect(firstHigh(blink, 130, 2000)).toBe(200);
    expect(firstHigh(blink, 430, 999)).toBeNull();
    expect(firstHigh(fast, 3_000_001, 4_000_000)).toBe(3_000_004);
  });

  it('lists the stretches at a level, and refuses a pin that changed past the cap', () => {
    expect(intervalsAt(blink, 1, 0, 2000, 10)).toEqual([
      [100, 130],
      [200, 230],
      [300, 330],
      [400, 430],
      [1000, 1500],
    ]);
    expect(intervalsAt(blink, 0, 150, 1200, 10)).toEqual([
      [150, 200],
      [230, 300],
      [330, 400],
      [430, 1000],
    ]);
    expect(intervalsAt(fast, 1, 0, 4_000_000, 1000)).toBeNull();
  });
});

describe('a real run', () => {
  it('reads the LED of a sketch blinking every 250 ms', () => {
    const report = simulate(sketch('drive'), parseScenario({ seconds: 3, devices: ['led'] }));
    const led = report.pins.find((p) => p.pin === PIN.LED)!;
    const pulses = pulsesOf(led.entries, report.cycles);
    const second = CLOCK_HZ;
    const runs = risesIn(pulses, 0, report.cycles);
    const rises = runs.reduce((sum, run) => sum + run.count, 0);
    expect(rises).toBe(6);
    expect(Math.abs(runs.find((run) => run.count > 1)!.period - second / 2)).toBeLessThan(
      second / 1000,
    );
    // High half the time
    expect(highTime(pulses, 0, 3 * second) / (3 * second)).toBeCloseTo(0.5, 2);
    expect(levelAt(pulses, second / 8)).toBe(1);
    expect(levelAt(pulses, (3 * second) / 8)).toBe(0);
  });
});
