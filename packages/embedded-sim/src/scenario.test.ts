import { describe, it, expect } from 'vitest';
import { DEVICE_PINS, DEVICES, parseScenario } from './scenario.js';
import { WIRES } from './wiring.js';

describe('parseScenario', () => {
  it('fills what a scenario leaves out', () => {
    expect(parseScenario({ seconds: 5 })).toEqual({
      seconds: 5,
      seed: 1,
      start: { x: 0, z: 0, heading: 0 },
      rocks: [],
      randomRocks: null,
      devices: [],
      events: [],
    });
  });

  it('reads a whole scenario', () => {
    const scenario = {
      seconds: 30,
      seed: 7,
      start: { x: 1, z: -2, heading: 90 },
      rocks: [{ x: 0, z: 4, r: 0.8 }],
      randomRocks: { count: 50, within: 40 },
      devices: ['motors', 'led'],
      events: [{ at: 2, pin: 12, level: 0 }],
    };
    expect(parseScenario(scenario)).toEqual(scenario);
  });

  it.each([
    [null, 'The scenario must be an object'],
    [{}, 'seconds must be a number from 0.001 to 60'],
    [{ seconds: 61 }, 'seconds must be a number'],
    [{ seconds: 5, wind: 3 }, 'unknown field "wind"'],
    [{ seconds: 5, seed: 1.5 }, 'seed must be a whole number'],
    [{ seconds: 5, start: { y: 1 } }, 'start has an unknown field "y"'],
    [{ seconds: 5, rocks: {} }, 'rocks must be a list'],
    [{ seconds: 5, rocks: [{ x: 0, z: 0 }] }, 'rocks[0].r must be a number'],
    [{ seconds: 5, rocks: [{ x: 0, z: 0.5, r: 0.3 }] }, 'rocks[0] is on the rover at its start'],
    [
      { seconds: 5, start: { x: 10, z: 0 }, rocks: [{ x: 10.9, z: 0, r: 0.3 }] },
      'rocks[0] is on the rover',
    ],
    [{ seconds: 5, randomRocks: { count: 0, within: 10 } }, 'randomRocks.count'],
    [{ seconds: 5, devices: ['laser'] }, 'devices[0] must be one of motors, led'],
    [{ seconds: 5, devices: ['led', 'led'] }, 'devices names one twice'],
    [{ seconds: 5, devices: ['led', 'motors', 'led'] }, 'devices holds more than 2'],
    [{ seconds: 5, events: [{ at: 6, pin: 12, level: 0 }] }, 'events[0].at'],
    [{ seconds: 5, events: [{ at: 1, pin: 20, level: 0 }] }, 'events[0].pin'],
    [{ seconds: 5, events: [{ at: 1, pin: 12, level: 2 }] }, 'events[0].level'],
  ])('refuses %j', (input, message) => {
    expect(() => parseScenario(input)).toThrow(message);
  });
});

describe('DEVICE_PINS', () => {
  it('wires every device to pins the rover’s wiring has, none shared', () => {
    const pins = DEVICES.flatMap((device) => DEVICE_PINS[device]);
    expect(pins.every((pin) => WIRES[pin] !== undefined)).toBe(true);
    expect(new Set(pins).size).toBe(pins.length);
    expect(DEVICE_PINS.led.map((pin) => WIRES[pin].part)).toEqual(['led']);
    expect(new Set(DEVICE_PINS.motors.map((pin) => WIRES[pin].part))).toEqual(
      new Set(['motorLeft', 'motorRight']),
    );
  });
});
