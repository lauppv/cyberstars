// The distance sensor: an echo as long as the way to the nearest rock in its
// beam, read with the core's own pulseIn.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { SENSOR_RANGE, nearestOnRays } from './distance.js';
import { parseScenario } from './scenario.js';
import { Simulation, simulate } from './simulation.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

/** The centimetres the ping sketch printed */
const printed = (serial: string) => serial.trim().split('\r\n').map(Number);

const ahead = { x: 0, z: 2, r: 0.4 };
/** From the sensor, 0.47 m ahead of the rover's middle, to the rock's near side */
const AHEAD_CM = (2 - 0.4 - 0.47) * 100;

describe('the distance sensor', () => {
  it('answers each ping with an echo 58 µs a centimetre long, give or take a little noise', () => {
    const report = simulate(
      sketch('ping'),
      parseScenario({ seconds: 1, devices: ['distanceSensor'], rocks: [ahead] }),
    );
    const cms = printed(report.serial);
    expect(cms.length).toBeGreaterThan(10);
    // The core's pulseIn counts its loop's turns, and comes out a little short
    for (const cm of cms) expect(Math.abs(cm - AHEAD_CM)).toBeLessThanOrEqual(2.5);
    // Not every reading is the same: there is noise
    expect(new Set(cms).size).toBeGreaterThan(1);
  });

  it('gives the same noise for the same seed', () => {
    const run = (seed: number) =>
      simulate(
        sketch('ping'),
        parseScenario({ seconds: 1, seed, devices: ['distanceSensor'], rocks: [ahead] }),
      );
    const report = run(4);
    expect(run(4)).toEqual(report);
    expect(run(5).pins).not.toEqual(report.pins);
  });

  it('answers the long echo of a real sensor when nothing is in range', () => {
    const report = simulate(
      sketch('ping'),
      parseScenario({ seconds: 0.5, devices: ['distanceSensor'] }),
    );
    for (const cm of printed(report.serial)) {
      expect(Math.abs(cm - 38_000 / 58)).toBeLessThan(8);
    }
  });

  it('answers nothing while not wired', () => {
    const report = simulate(sketch('ping'), parseScenario({ seconds: 0.5, rocks: [ahead] }));
    expect(report.pins.find((p) => p.pin === PIN.DISTANCE_ECHO)).toBeUndefined();
  });

  it('remembers the last sound, where it went out from and what it hit', () => {
    const simulation = new Simulation(
      sketch('ping'),
      parseScenario({ seconds: 1, devices: ['distanceSensor'], rocks: [ahead] }),
    );
    simulation.runFor(0.2);
    const ping = simulation.distanceSensor!.ping!;
    expect(ping.at / CLOCK_HZ).toBeGreaterThan(0.1);
    expect(ping.from.x).toBe(0);
    expect(ping.from.z).toBeCloseTo(0.47, 9);
    expect(ping.hit!.z).toBeCloseTo(1.6, 2);
    expect(ping.distance).toBeCloseTo(1.13, 2);
    // ECHO is held low between answers, so it never floats
    expect(simulation.board.floats(PIN.DISTANCE_ECHO)).toBe(false);
  });
});

describe('nearestOnRays', () => {
  const from = { x: 0, z: 0 };
  // Ahead and off to the side: within the rover's width, outside a narrow cone
  const beside = { x: 0.4, z: 1.5, r: 0.2 };

  it('sees a rock straight ahead with either beam', () => {
    expect(nearestOnRays(from, 0, [ahead], 'wide')).toBeCloseTo(1.6, 5);
    expect(nearestOnRays(from, 0, [ahead], 'narrow')).toBeCloseTo(1.6, 5);
  });

  it('sees a rock in front of the rover’s side only with the wide beam', () => {
    expect(nearestOnRays(from, 0, [beside], 'wide')).toBeLessThan(1.5);
    expect(nearestOnRays(from, 0, [beside], 'narrow')).toBe(Infinity);
  });

  it('turns with the heading, and sees past its range as nothing', () => {
    const east = { x: 3, z: 0, r: 0.5 };
    expect(nearestOnRays(from, Math.PI / 2, [east], 'narrow')).toBeCloseTo(2.5, 5);
    expect(nearestOnRays(from, 0, [east], 'narrow')).toBe(Infinity);
    expect(nearestOnRays(from, 0, [{ x: 0, z: SENSOR_RANGE + 2, r: 0.5 }], 'wide')).toBe(Infinity);
  });
});
