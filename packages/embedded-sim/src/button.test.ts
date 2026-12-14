// The button: a press pulls pin 12 low, a release lets it go, and both bounce
// unless the scenario turns that off.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import type { PinEntry } from './pin-trace.js';
import { parseScenario } from './scenario.js';
import { Simulation, simulate, type Report } from './simulation.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

const levels = (report: Report, pin: number) =>
  (report.pins.find((p) => p.pin === pin)?.entries ?? []) as Extract<PinEntry, { level: 0 | 1 }>[];

const presses = [
  { at: 0.1, for: 0.2 },
  { at: 0.5, for: 0.1 },
];

describe('the button', () => {
  it('pulls pin 12 low while pressed, the pull-up high again after, without bouncing when told', () => {
    const report = simulate(
      sketch('presses'),
      parseScenario({ seconds: 0.8, devices: ['button'], presses, bounce: false }),
    );
    expect(report.serial).toBe('1\r\n2\r\n');
    expect(levels(report, PIN.BUTTON)).toEqual([
      // The pull-up, once the sketch turns it on
      { at: expect.any(Number), level: 1 },
      { at: 0.1 * CLOCK_HZ, level: 0 },
      { at: 0.3 * CLOCK_HZ, level: 1 },
      { at: 0.5 * CLOCK_HZ, level: 0 },
      { at: 0.6 * CLOCK_HZ, level: 1 },
    ]);
  });

  it('bounces a few times within 4 ms of a press and of a release, the same for the same seed', () => {
    const run = (seed: number) =>
      simulate(
        sketch('presses'),
        parseScenario({ seconds: 0.8, seed, devices: ['button'], presses }),
      );
    const report = run(1);
    // A sketch that doesn't debounce counts the bounces as presses
    const counted = report.serial.trim().split('\r\n').length;
    expect(counted).toBeGreaterThan(4);
    const edges = levels(report, PIN.BUTTON).slice(1);
    for (const moment of [0.1, 0.3, 0.5, 0.6]) {
      const near = edges.filter(
        (e) => e.at >= moment * CLOCK_HZ && e.at < (moment + 0.004) * CLOCK_HZ,
      );
      expect(near.length).toBeGreaterThanOrEqual(5);
      // It settles where the press or the release asked
      expect(near.at(-1)!.level).toBe(moment === 0.1 || moment === 0.5 ? 0 : 1);
    }
    expect(edges.length).toBe(
      edges.filter((e) =>
        [0.1, 0.3, 0.5, 0.6].some((m) => e.at >= m * CLOCK_HZ && e.at < (m + 0.004) * CLOCK_HZ),
      ).length,
    );
    expect(run(1)).toEqual(report);
    expect(run(2).serial).not.toBe('');
    expect(levels(run(2), PIN.BUTTON)).not.toEqual(levels(report, PIN.BUTTON));
  });

  it('lets pin 12 float when released if the sketch has no pull-up', () => {
    const simulation = new Simulation(
      sketch('mirror'),
      parseScenario({
        seconds: 0.4,
        devices: ['button'],
        presses: [{ at: 0.1, for: 0.1 }],
        bounce: false,
      }),
    );
    simulation.runFor(0.15);
    expect(simulation.board.floats(PIN.BUTTON)).toBe(false);
    expect(simulation.board.level(PIN.LED)).toBe(0);
    simulation.runFor(0.1);
    expect(simulation.board.floats(PIN.BUTTON)).toBe(true);
  });

  it('is pressed and released from the page as the run goes', () => {
    const simulation = new Simulation(
      sketch('presses'),
      parseScenario({ seconds: 1, devices: ['button'], bounce: false }),
    );
    simulation.runFor(0.1);
    simulation.button!.set(true);
    simulation.runFor(0.1);
    simulation.button!.set(false);
    simulation.runFor(0.1);
    expect(simulation.report().serial).toBe('1\r\n');
    expect(simulation.board.level(PIN.BUTTON)).toBe(1);
  });

  it('settles as the last change asks when a new one comes during the bounce', () => {
    const simulation = new Simulation(
      sketch('presses'),
      parseScenario({ seconds: 1, devices: ['button'] }),
    );
    simulation.runFor(0.1);
    simulation.button!.set(true);
    simulation.runFor(0.0002);
    simulation.button!.set(false);
    simulation.runFor(0.01);
    expect(simulation.board.level(PIN.BUTTON)).toBe(1);
  });
});
