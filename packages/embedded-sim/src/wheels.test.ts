// The wheel counters: a pulse for each step of a wheel's turn on pins 2 and
// 3, which an interrupt counts all of and a polling loop with a delay doesn't.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import type { PinEntry } from './pin-trace.js';
import { WHEEL_RADIUS } from './rover.js';
import { parseScenario } from './scenario.js';
import { Simulation, simulate } from './simulation.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

const scenario = (more: object = {}) =>
  parseScenario({ seconds: 4.5, devices: ['motors', 'wheelCounters'], ...more });

/** The pulses a wheel gives over the metres its side drove */
const pulsesFor = (metres: number, perTurn = 20) =>
  (metres / (2 * Math.PI * WHEEL_RADIUS)) * perTurn;

describe('the wheel counters', () => {
  // Four seconds of chip time each: the runs the tests share are made once
  const isr = new Simulation(sketch('count-isr'), scenario());
  isr.runUntil(isr.end);
  const isrReport = isr.report();

  it('give a pulse for each step of the turn, which an interrupt counts every one of', () => {
    const report = isrReport;
    const [left, right] = report.serial.trim().split(' ').map(Number);
    expect(left).toBe(right);
    expect(left).toBe(isr.wheels!.counted.left);
    // Straight ahead both sides drove what the rover did, within the last pulse
    expect(Math.abs(left - pulsesFor(report.rover.distance))).toBeLessThan(1);
    expect(left).toBeGreaterThan(50);
  });

  it('miss pulses when a loop polls them with a delay', () => {
    const poll = simulate(sketch('count-poll'), scenario());
    const all = Number(isrReport.serial.split(' ')[0]);
    const polled = Number(poll.serial.trim());
    expect(polled).toBeGreaterThan(0);
    expect(polled).toBeLessThan(all * 0.8);
  });

  it('give as many pulses a turn as the scenario says', () => {
    const run = (wheelPulses: number) =>
      Number(simulate(sketch('count-isr'), scenario({ wheelPulses })).serial.split(' ')[0]);
    const twenty = Number(isrReport.serial.split(' ')[0]);
    expect(Math.abs(run(40) - twenty * 2)).toBeLessThanOrEqual(1);
  });

  it('high for a quarter of each pulse, a steady rhythm at a steady speed', () => {
    const entries = isrReport.pins.find((p) => p.pin === PIN.WHEEL_COUNTER_LEFT)!.entries;
    // The cruise: the longest stretch
    const stretch = entries
      .filter((e): e is Extract<PinEntry, { period: number }> => 'period' in e)
      .sort((a, b) => b.to - b.from - (a.to - a.from))[0];
    // At full speed: 0.9 m/s over a 0.82 m wheel, 20 pulses a turn
    expect(stretch!.period / CLOCK_HZ).toBeCloseTo(1 / pulsesFor(0.9), 3);
    expect(stretch!.high / stretch!.period).toBeCloseTo(0.25, 2);
    // The speed-up and the slow-down edge by edge, the cruise as one stretch
    expect(entries.length).toBeLessThan(100);
  });

  it('stay low and give nothing while not wired', () => {
    const report = simulate(sketch('count-isr'), scenario({ seconds: 0.5, devices: ['motors'] }));
    expect(report.pins.find((p) => p.pin === PIN.WHEEL_COUNTER_LEFT)).toBeUndefined();
  });
});
