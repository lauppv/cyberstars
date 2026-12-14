// The analog sensors: a voltage on A0-A2 the scenario sets over time, read
// with the core's own analogRead.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { adcValue, volts } from './analog.js';
import { parseScenario } from './scenario.js';
import { Simulation, simulate } from './simulation.js';
import { PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

/** Each line the analog sketch printed: A0, A1 and A2 */
const readings = (serial: string) =>
  serial
    .trim()
    .split('\r\n')
    .map((line) => line.split(' ').map(Number));

const all = ['lightSensor', 'temperatureSensor', 'battery'];

describe('volts and adcValue', () => {
  it('turn what each sensor measures into the voltage on its pin and the number analogRead gives', () => {
    expect(volts('light', 60)).toBe(3);
    expect(volts('temperature', 25)).toBeCloseTo(0.75, 9);
    expect(volts('temperature', -40)).toBeCloseTo(0.1, 9);
    expect(volts('battery', 8.4)).toBeCloseTo(4.2, 9);
    expect(adcValue(0)).toBe(0);
    expect(adcValue(2.5)).toBe(512);
    expect(adcValue(5)).toBe(1023);
  });
});

describe('the analog sensors', () => {
  it('read through the ADC as the scenario sets them, within a step of the noise', () => {
    const report = simulate(
      sketch('analog'),
      parseScenario({ seconds: 0.5, devices: all, light: 60, temperature: 25, battery: 8.4 }),
    );
    const expected = [adcValue(3), adcValue(0.75), adcValue(4.2)];
    for (const line of readings(report.serial)) {
      line.forEach((value, i) => expect(Math.abs(value - expected[i])).toBeLessThanOrEqual(1));
    }
  });

  it('follow the scenario’s curve over the run', () => {
    const report = simulate(
      sketch('analog'),
      parseScenario({
        seconds: 1.05,
        devices: ['lightSensor'],
        light: [
          { at: 0, value: 100 },
          { at: 1, value: 0 },
        ],
      }),
    );
    const light = readings(report.serial).map((line) => line[0]);
    expect(light[0]).toBeGreaterThan(1015);
    expect(light.at(-1)).toBeLessThan(10);
    for (let i = 1; i < light.length; i++) expect(light[i]).toBeLessThan(light[i - 1]);
  });

  it('give the same noise for the same seed', () => {
    const run = (seed: number) =>
      simulate(sketch('analog'), parseScenario({ seconds: 2, seed, devices: all, light: 50.05 }))
        .serial;
    expect(run(3)).toBe(run(3));
    expect(run(4)).not.toBe(run(3));
  });

  it('put nothing on a pin they aren’t wired to', () => {
    const report = simulate(
      sketch('analog'),
      parseScenario({ seconds: 0.2, devices: ['battery'] }),
    );
    const [first] = readings(report.serial);
    expect(first[0]).toBe(0);
    expect(first[1]).toBe(0);
    expect(Math.abs(first[2] - adcValue(4.1))).toBeLessThanOrEqual(1);
  });

  it('read high as a digital pin above half the supply', () => {
    const simulation = new Simulation(
      sketch('analog'),
      parseScenario({ seconds: 1, devices: ['lightSensor', 'temperatureSensor'] }),
    );
    simulation.runFor(0.01);
    expect(simulation.board.level(PIN.LIGHT)).toBe(1);
    expect(simulation.board.level(PIN.TEMPERATURE)).toBe(0);
    expect(simulation.analog.volts).toEqual({ light: 3, temperature: 0.3 });
  });

  it('changes the digital level only when the voltage itself crosses the middle, not with its noise', () => {
    const report = simulate(
      sketch('analog'),
      parseScenario({ seconds: 1, devices: ['lightSensor'], light: 50 }),
    );
    expect(report.pins.find((p) => p.pin === PIN.LIGHT)).toBeUndefined();
    expect(report.pinsTruncated).toBe(false);
  });
});
