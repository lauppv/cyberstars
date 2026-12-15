// The guarantees a run gives the page and the judge: the same report
// everywhere, a report that stays small, and a speed the tests print.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { parseScenario } from './scenario.js';
import { REPORT_MAX_BYTES, Simulation, simulate } from './simulation.js';
import { CLOCK_HZ } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

describe('the same run everywhere', () => {
  const scenario = parseScenario({
    seconds: 0.6,
    seed: 9,
    devices: ['motors', 'led'],
    randomRocks: { count: 60, within: 12 },
  });

  /** Runs the scenario in steps of the sizes `sizes` gives, round and round */
  function inSteps(name: string, sizes: number[]): string {
    const simulation = new Simulation(sketch(name), scenario);
    for (let i = 0; !simulation.done; i++)
      simulation.runUntil(simulation.cycle + sizes[i % sizes.length]);
    return JSON.stringify(simulation.report());
  }

  it.each(['drive', 'sleep', 'turn'])(
    '%s gives the same report byte for byte, however it is cut',
    (name) => {
      const whole = JSON.stringify(simulate(sketch(name), scenario));
      expect(JSON.stringify(simulate(sketch(name), scenario))).toBe(whole);
      expect(inSteps(name, [997, 16_000, 1, 123_457])).toBe(whole);
    },
  );
});

describe('the same run everywhere, with every device of #758', () => {
  const scenario = parseScenario({
    seconds: 0.8,
    seed: 5,
    devices: [
      'motors',
      'button',
      'bumper',
      'distanceSensor',
      'lightSensor',
      'temperatureSensor',
      'battery',
      'wheelCounters',
    ],
    randomRocks: { count: 40, within: 10 },
    presses: [
      { at: 0.1, for: 0.2 },
      { at: 0.5, for: 0.1 },
    ],
    light: [
      { at: 0, value: 90 },
      { at: 0.8, value: 10 },
    ],
  });

  it.each(['ping', 'presses', 'analog', 'count-isr', 'mirror'])(
    '%s gives the same report byte for byte, however it is cut',
    (name) => {
      const whole = JSON.stringify(simulate(sketch(name), scenario));
      const simulation = new Simulation(sketch(name), scenario);
      const sizes = [997, 16_000, 1, 123_457];
      for (let i = 0; !simulation.done; i++) {
        simulation.runUntil(simulation.cycle + sizes[i % sizes.length]);
      }
      expect(JSON.stringify(simulation.report())).toBe(whole);
    },
  );
});

describe('the same run everywhere, with every device of #759', () => {
  const scenario = parseScenario({
    seconds: 1.2,
    seed: 3,
    devices: ['motors', 'gyro', 'lineSensor', 'battery', 'led'],
    hills: [{ x: 1, z: 1, r: 3, height: 0.8 }],
    line: { parts: [{ straight: 0.5 }, { turn: 60, radius: 0.8 }] },
    messages: [
      { at: 0.1, text: 'FORWARD 2' },
      { at: 0.4, text: 'STOP' },
    ],
    power: { capacity: 0.004 },
  });

  it.each(['gyro', 'line-follow', 'orders', 'deep-sleep', 'night-delay'])(
    '%s gives the same report byte for byte, however it is cut',
    (name) => {
      const whole = JSON.stringify(simulate(sketch(name), scenario));
      const simulation = new Simulation(sketch(name), scenario);
      const sizes = [997, 16_000, 1, 123_457];
      for (let i = 0; !simulation.done; i++) {
        simulation.runUntil(simulation.cycle + sizes[i % sizes.length]);
      }
      expect(JSON.stringify(simulation.report())).toBe(whole);
    },
  );
});

describe('a report', () => {
  it('stays under its cap after 30 seconds of the worst', () => {
    const report = simulate(sketch('noisy'), parseScenario({ seconds: 30, devices: ['motors'] }));
    const bytes = new TextEncoder().encode(JSON.stringify(report)).length;
    console.log(`embedded-sim: the worst 30 s report is ${(bytes / 1024).toFixed(0)} KB`);
    expect(report.pinsTruncated).toBe(true);
    expect(report.serialTruncated).toBe(true);
    expect(report.rover.path.length).toBeGreaterThan(290);
    expect(bytes).toBeLessThan(REPORT_MAX_BYTES);
  });
});

describe('the emulator', () => {
  it('shows its speed in the test output, so a slowdown shows', () => {
    const started = performance.now();
    simulate(sketch('drive'), parseScenario({ seconds: 1, devices: ['motors', 'led'] }));
    const wall = (performance.now() - started) / 1000;
    console.log(
      `embedded-sim: 1 s of a busy chip in ${wall.toFixed(2)} s, ` +
        `${(1 / wall).toFixed(1)}x real time, ${(CLOCK_HZ / wall / 1e6).toFixed(0)} MHz`,
    );
  });
});
