import { describe, it, expect } from 'vitest';
import { DEVICE_PINS, DEVICES, parseScenario, valueAt } from './scenario.js';
import { WIRES } from './wiring.js';

describe('parseScenario', () => {
  it('fills what a scenario leaves out', () => {
    expect(parseScenario({ seconds: 5 })).toEqual({
      seconds: 5,
      seed: 1,
      start: { x: 0, z: 0, heading: 0 },
      rocks: [],
      hills: [],
      line: null,
      randomRocks: null,
      devices: [],
      events: [],
      presses: [],
      messages: [],
      bounce: true,
      beam: 'wide',
      light: [{ at: 0, value: 60 }],
      temperature: [{ at: 0, value: -20 }],
      battery: [{ at: 0, value: 8.2 }],
      power: null,
      wheelPulses: 20,
      gyro: { drift: 0.3, noise: 0.2 },
      scope: null,
    });
  });

  it('reads a whole scenario', () => {
    const scenario = {
      seconds: 30,
      seed: 7,
      start: { x: 1, z: -2, heading: 90 },
      rocks: [{ x: 0, z: 4, r: 0.8 }],
      hills: [{ x: 10, z: 5, r: 8, height: -2 }],
      line: {
        from: { x: 0, z: 1, heading: 90 },
        width: 0.05,
        parts: [{ straight: 3 }, { turn: -45, radius: 2 }],
      },
      randomRocks: { count: 50, within: 40 },
      devices: ['motors', 'led', 'button', 'lightSensor'],
      events: [{ at: 2, pin: 11, level: 0 }],
      presses: [
        { at: 1, for: 0.5 },
        { at: 2, for: 0.2 },
      ],
      messages: [
        { at: 3, text: 'FORWARD 2' },
        { at: 3, text: 'STOP' },
      ],
      bounce: false,
      beam: 'narrow' as const,
      light: [
        { at: 0, value: 80 },
        { at: 20, value: 5 },
      ],
      temperature: [{ at: 0, value: 21 }],
      battery: [
        { at: 0, value: 8.4 },
        { at: 30, value: 6.4 },
      ],
      power: null,
      wheelPulses: 12,
      gyro: { drift: -1, noise: 0 },
      scope: {
        pins: [9, 10],
        trigger: { pin: 9, edge: 'fall' as const },
        span: 0.05,
        readings: [{ kind: 'distance' as const, pin: 10 }],
      },
    };
    expect(parseScenario(scenario)).toEqual(scenario);
  });

  it('reads again a scenario it has read, as the page reads a lesson’s published world', () => {
    const read = parseScenario({ seconds: 5, devices: ['motors'] });
    expect(parseScenario(JSON.parse(JSON.stringify(read)))).toEqual(read);
    // A battery that runs down has no curve to clash with its power
    const night = parseScenario({ seconds: 5, devices: ['battery'], power: { capacity: 0.04 } });
    expect(night.battery).toBeNull();
    expect(parseScenario(JSON.parse(JSON.stringify(night)))).toEqual(night);
  });

  it('starts a line where the rover starts, 10 cm wide, unless it says', () => {
    expect(
      parseScenario({
        seconds: 5,
        start: { x: 2, z: 3, heading: 45 },
        line: { parts: [{ straight: 1 }] },
      }).line,
    ).toEqual({ from: { x: 2, z: 3, heading: 45 }, width: 0.1, parts: [{ straight: 1 }] });
  });

  it('starts a battery that runs down full, unless it says', () => {
    expect(parseScenario({ seconds: 5, power: { capacity: 0.04 } }).power).toEqual({
      capacity: 0.04,
      charge: 1,
    });
  });

  it('fills what a scope leaves out: no trigger, no reading, a trigger on rises', () => {
    expect(parseScenario({ seconds: 5, scope: { pins: [13], span: 1 } }).scope).toEqual({
      pins: [13],
      trigger: null,
      span: 1,
      readings: [],
    });
    expect(
      parseScenario({ seconds: 5, scope: { pins: [5], span: 0.005, trigger: { pin: 5 } } }).scope
        ?.trigger,
    ).toEqual({ pin: 5, edge: 'rise' });
  });

  it('takes one number for a sensor that stays the same all run', () => {
    expect(parseScenario({ seconds: 5, temperature: 30 }).temperature).toEqual([
      { at: 0, value: 30 },
    ]);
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
    [{ seconds: 5, hills: [{ x: 0, z: 0, r: 0.5, height: 1 }] }, 'hills[0].r must be a number'],
    [{ seconds: 5, devices: ['lineSensor'] }, 'the lineSensor needs a line to look at'],
    [{ seconds: 5, line: { parts: [] } }, 'line.parts has no part'],
    [{ seconds: 5, line: { parts: [{ turn: 0, radius: 1 }] } }, 'line.parts[0].turn must not be 0'],
    [{ seconds: 5, line: { parts: [{ turn: 90 }] } }, 'line.parts[0].radius must be a number'],
    [
      { seconds: 5, line: { parts: [{ straight: 1, turn: 9 }] } },
      'line.parts[0] has an unknown field "turn"',
    ],
    [
      { seconds: 5, line: { parts: [{ straight: 600 }, { straight: 600 }] } },
      'line is longer than 1000 m',
    ],
    [{ seconds: 5, hills: [{ x: 0, z: 0, r: 5 }] }, 'hills[0].height must be a number'],
    [{ seconds: 5, devices: ['laser'] }, 'devices[0] must be one of motors, led, button'],
    [{ seconds: 5, devices: ['led', 'led'] }, 'devices names one twice'],
    [{ seconds: 5, devices: [...DEVICES, 'led'] }, `devices holds more than ${DEVICES.length}`],
    [{ seconds: 5, events: [{ at: 6, pin: 12, level: 0 }] }, 'events[0].at'],
    [{ seconds: 5, events: [{ at: 1, pin: 20, level: 0 }] }, 'events[0].pin'],
    [{ seconds: 5, events: [{ at: 1, pin: 12, level: 2 }] }, 'events[0].level'],
    [
      { seconds: 5, devices: ['button'], events: [{ at: 1, pin: 12, level: 0 }] },
      'pin 12 is driven by the button wired in: press it with presses',
    ],
    [
      { seconds: 5, devices: ['lightSensor'], events: [{ at: 1, pin: 14, level: 0 }] },
      'pin A0 is driven by the lightSensor',
    ],
    [{ seconds: 5, presses: [{ at: 1, for: 0.1 }] }, 'presses needs the button in devices'],
    [{ seconds: 5, devices: ['button'], presses: [{ at: 1 }] }, 'presses[0].for'],
    [
      {
        seconds: 5,
        devices: ['button'],
        presses: [
          { at: 1, for: 1 },
          { at: 1.5, for: 1 },
        ],
      },
      'presses[1] starts before the one before it ends',
    ],
    [{ seconds: 5, messages: [{ at: 1 }] }, 'messages[0].text must be up to 64 printable ASCII'],
    [{ seconds: 5, messages: [{ at: 1, text: 'GO\n' }] }, 'messages[0].text'],
    [{ seconds: 5, messages: [{ at: 1, text: 'x'.repeat(65) }] }, 'messages[0].text'],
    [{ seconds: 5, messages: [{ at: 6, text: 'GO' }] }, 'messages[0].at'],
    [
      {
        seconds: 5,
        messages: [
          { at: 2, text: 'GO' },
          { at: 1, text: 'STOP' },
        ],
      },
      'messages[1] comes before the one before it',
    ],
    [{ seconds: 5, bounce: 'no' }, 'bounce must be true or false'],
    [{ seconds: 5, beam: 'laser' }, 'beam must be "wide" or "narrow"'],
    [{ seconds: 5, light: 120 }, 'light must be a number from 0 to 100'],
    [{ seconds: 5, temperature: [] }, 'temperature has no point'],
    [{ seconds: 5, battery: [{ at: 0, value: 12 }] }, 'battery[0].value'],
    [
      {
        seconds: 5,
        light: [
          { at: 2, value: 1 },
          { at: 1, value: 2 },
        ],
      },
      'light[1] comes before the point before it',
    ],
    [{ seconds: 5, gyro: { drift: 20 } }, 'gyro.drift must be a number from -10 to 10'],
    [{ seconds: 5, gyro: { bias: 1 } }, 'gyro has an unknown field "bias"'],
    [{ seconds: 5, power: { charge: 1 } }, 'power.capacity must be a number'],
    [
      { seconds: 5, power: { capacity: 1, charge: 0 } },
      'power.charge must be a number from 0.01 to 1',
    ],
    [
      { seconds: 5, battery: 8, power: { capacity: 1 } },
      'battery and power both say the voltage: give one',
    ],
    [{ seconds: 5, wheelPulses: 0 }, 'wheelPulses must be a number from 1 to 60'],
    [{ seconds: 5, scope: { pins: [], span: 1 } }, 'scope.pins names no pin'],
    [{ seconds: 5, scope: { pins: [4, 5, 6, 7, 13], span: 1 } }, 'scope.pins holds more than 4'],
    [{ seconds: 5, scope: { pins: [5, 5], span: 1 } }, 'scope.pins names one twice'],
    [
      { seconds: 5, scope: { pins: [1], span: 1 } },
      "pin 1 carries serial or I2C, which the scope can't draw",
    ],
    [{ seconds: 5, scope: { pins: [18], span: 1 } }, 'scope.pins[0]: pin A4 carries serial or I2C'],
    [{ seconds: 5, scope: { pins: [5], span: 0.003 } }, 'scope.span must be one of 0.0001'],
    [
      { seconds: 5, scope: { pins: [5], span: 1, trigger: { pin: 6 } } },
      'scope.trigger.pin must be one of scope.pins',
    ],
    [
      { seconds: 5, scope: { pins: [5], span: 1, trigger: { pin: 5, edge: 'up' } } },
      'scope.trigger.edge must be "rise" or "fall"',
    ],
    [
      { seconds: 5, scope: { pins: [5], span: 1, readings: [{ kind: 'speed', pin: 5 }] } },
      'scope.readings[0].kind must be one of duty, period, pulse, distance',
    ],
    [
      { seconds: 5, scope: { pins: [5], span: 1, readings: [{ kind: 'duty', pin: 6 }] } },
      'scope.readings[0].pin must be one of scope.pins',
    ],
    [{ seconds: 5, scope: { pins: [5], span: 1, zoom: 2 } }, 'scope has an unknown field "zoom"'],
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

describe('valueAt', () => {
  const curve = [
    { at: 1, value: 10 },
    { at: 3, value: 30 },
    { at: 3, value: 0 },
    { at: 5, value: 20 },
  ];

  it('holds the first value before it and the last after, with straight lines between', () => {
    expect(valueAt(curve, 0)).toBe(10);
    expect(valueAt(curve, 2)).toBe(20);
    expect(valueAt(curve, 4)).toBe(10);
    expect(valueAt(curve, 9)).toBe(20);
  });

  it('jumps where two points share a moment', () => {
    expect(valueAt(curve, 3)).toBe(30);
    expect(valueAt(curve, 3.001)).toBeCloseTo(0.01, 5);
  });
});
