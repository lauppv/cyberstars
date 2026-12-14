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
