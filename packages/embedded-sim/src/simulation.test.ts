// Real sketches, built by the build endpoint's image (test/build-sketches.sh),
// run on the emulated chip in the rover's world.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import type { PinEntry } from './pin-trace.js';
import { MAX_SPEED, TRACK } from './rover.js';
import { parseScenario } from './scenario.js';
import { REPORT_MAX_BYTES, Simulation, simulate, type Report } from './simulation.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

const pinEntries = (report: Report, pin: number): PinEntry[] =>
  report.pins.find((p) => p.pin === pin)?.entries ?? [];

const seconds = (cycles: number) => cycles / CLOCK_HZ;

describe('Simulation', () => {
  it('drives forward into the rock in front and stops there', () => {
    const report = simulate(
      sketch('drive'),
      parseScenario({ seconds: 3, devices: ['motors', 'led'], rocks: [{ x: 0, z: 2.5, r: 0.5 }] }),
    );
    expect(report.rover.crash).toMatchObject({ x: 0, rock: 0 });
    // The body's front (0.45 m ahead of its middle) stops at the rock's edge
    expect(report.rover.crash!.z).toBeCloseTo(2.5 - 0.5 - 0.45, 1);
    expect(seconds(report.rover.crash!.at)).toBeGreaterThan(2);
    expect(report.events).toEqual([{ at: report.rover.crash!.at, kind: 'crash', rock: 0 }]);
    expect(report.rover.path.at(-1)).toMatchObject({ z: report.rover.crash!.z, heading: 0 });
    // PWM on 5 and 6 is one stretch each: timer 0's period, duty 200/256
    for (const pin of [PIN.MOTOR_SPEED_LEFT, PIN.MOTOR_SPEED_RIGHT]) {
      expect(pinEntries(report, pin)).toEqual([
        expect.objectContaining({ period: 16384, high: 12800 }),
      ]);
    }
    const [led] = pinEntries(report, PIN.LED);
    expect(led).toMatchObject({ period: expect.closeTo(CLOCK_HZ / 2, -4) });
  });

  it('turns as the two PWM speeds say', () => {
    const simulation = new Simulation(
      sketch('turn'),
      parseScenario({ seconds: 2.5, devices: ['motors'] }),
    );
    simulation.runFor(1.2);
    const before = simulation.rover.heading;
    simulation.runFor(1);
    expect(simulation.done).toBe(false);
    // Duty 80/256 on the left and 200/256 on the right
    const expected = ((200 / 256 - 80 / 256) * MAX_SPEED) / TRACK;
    expect(simulation.rover.heading - before).toBeCloseTo(expected, 2);
    simulation.runFor(5);
    expect(simulation.done).toBe(true);
    // It stops on the first instruction that reaches the end
    expect(simulation.cycle - 2.5 * CLOCK_HZ).toBeGreaterThanOrEqual(0);
    expect(simulation.cycle - 2.5 * CLOCK_HZ).toBeLessThan(5);
    expect(simulation.report().serial).toBe('L80 R200\r\n');
  });

  it('backs up while the direction pins are low, and stops with the PWM', () => {
    const report = simulate(sketch('back'), parseScenario({ seconds: 2.5, devices: ['motors'] }));
    const last = report.rover.path.at(-1)!;
    expect(last.z).toBeLessThan(-0.3);
    expect(last.x).toBe(0);
    expect(report.rover.distance).toBeCloseTo(-last.z, 2);
    expect(seconds(last.at)).toBeLessThan(2.5);
  });

  it('leaves the rover still without motors wired', () => {
    const report = simulate(sketch('drive'), parseScenario({ seconds: 1, devices: ['led'] }));
    expect(report.rover.path).toEqual([{ at: 0, x: 0, z: 0, heading: 0 }]);
  });

  it('drives a pin from outside when the scenario says, and the program reads it', () => {
    const report = simulate(
      sketch('mirror'),
      parseScenario({
        seconds: 1.5,
        events: [
          { at: 0.5, pin: PIN.BUTTON, level: 1 },
          { at: 1, pin: PIN.BUTTON, level: 0 },
        ],
      }),
    );
    expect(pinEntries(report, PIN.BUTTON)).toEqual([
      { at: CLOCK_HZ / 2, level: 1 },
      { at: CLOCK_HZ, level: 0 },
    ]);
    const led = pinEntries(report, PIN.LED) as { at: number; level: 0 | 1 }[];
    expect(led.map((e) => e.level)).toEqual([1, 0]);
    // The core's digitalRead and digitalWrite take a few microseconds each
    expect(seconds(led[0].at - CLOCK_HZ / 2)).toBeLessThan(50e-6);
    expect(seconds(led[1].at - CLOCK_HZ)).toBeLessThan(50e-6);
  });

  it('sleeps until the timer wakes it, keeping time', () => {
    const report = simulate(sketch('sleep'), parseScenario({ seconds: 2.2 }));
    expect(report.serial).toBe('1\r\n2\r\n3\r\n4\r\n');
    const led = pinEntries(report, PIN.LED) as { at: number }[];
    expect(led.map((e) => Math.round(seconds(e.at) * 100) / 100)).toEqual([0.5, 1, 1.5, 2]);
  });
});

describe('the same run everywhere', () => {
  const scenario = parseScenario({
    seconds: 1.5,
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
  it('stays under its cap after 30 seconds of the worst, and the emulator’s speed shows', () => {
    const started = performance.now();
    const report = simulate(sketch('noisy'), parseScenario({ seconds: 30, devices: ['motors'] }));
    const wall = (performance.now() - started) / 1000;
    const bytes = new TextEncoder().encode(JSON.stringify(report)).length;
    console.log(
      `embedded-sim: 30 s simulated in ${wall.toFixed(2)} s, ${(30 / wall).toFixed(1)}x real time, ` +
        `${((30 * CLOCK_HZ) / wall / 1e6).toFixed(0)} MHz; report ${(bytes / 1024).toFixed(0)} KB`,
    );
    expect(report.pinsTruncated).toBe(true);
    expect(report.serialTruncated).toBe(true);
    expect(report.rover.path.length).toBeGreaterThan(250);
    expect(bytes).toBeLessThan(REPORT_MAX_BYTES);
  }, 120_000);
});
