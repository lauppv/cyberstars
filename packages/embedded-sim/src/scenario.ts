// What a run is played in: where the rover starts, the rocks, which devices
// are wired, what happens from outside and when, and how long it lasts. A
// lesson's public scenario and the judge's hidden ones have this one shape.

import { HALF_LENGTH, HALF_WIDTH } from './rover.js';
import type { Line, LinePart } from './line.js';
import type { Hill } from './terrain.js';
import {
  READING_KINDS,
  SCOPE_CHANNELS_MAX,
  SCOPE_READINGS_MAX,
  SCOPE_SPANS,
  type ReadingKind,
  type ScopeSetup,
} from './scope.js';
import { PIN, PIN_COUNT, WIRES, pinName } from './wiring.js';

/** The devices a scenario can wire */
export const DEVICES = [
  'motors',
  'led',
  'button',
  'bumper',
  'distanceSensor',
  'lightSensor',
  'temperatureSensor',
  'battery',
  'wheelCounters',
  'gyro',
  'lineSensor',
] as const;
export type Device = (typeof DEVICES)[number];

/** The pins a device is wired to, which the page's board draws for it */
export const DEVICE_PINS: Readonly<Record<Device, readonly number[]>> = {
  motors: [PIN.MOTOR_DIR_LEFT, PIN.MOTOR_SPEED_LEFT, PIN.MOTOR_SPEED_RIGHT, PIN.MOTOR_DIR_RIGHT],
  led: [PIN.LED],
  button: [PIN.BUTTON],
  bumper: [PIN.BUMPER],
  distanceSensor: [PIN.DISTANCE_TRIG, PIN.DISTANCE_ECHO],
  lightSensor: [PIN.LIGHT],
  temperatureSensor: [PIN.TEMPERATURE],
  battery: [PIN.BATTERY],
  wheelCounters: [PIN.WHEEL_COUNTER_LEFT, PIN.WHEEL_COUNTER_RIGHT],
  gyro: [PIN.GYRO_SDA, PIN.GYRO_SCL],
  lineSensor: [PIN.LINE],
};

/** A gyroscope's errors when the scenario doesn't say: a small drift and a little noise, as a cheap one has */
export const GYRO_DEFAULTS = { drift: 0.3, noise: 0.2 };

/** The longest run, in simulated seconds */
export const MAX_SECONDS = 60;
/** The most rocks a scenario may hold, placed and random together */
export const MAX_ROCKS = 1000;
/** The most events from outside a scenario may hold */
export const MAX_EVENTS = 200;
/** The most presses of the button a scenario may hold */
export const MAX_PRESSES = 100;
/** The most points a sensor's curve may hold */
export const MAX_POINTS = 50;
/** The most parts a line may have */
export const MAX_LINE_PARTS = 100;
/** The longest a line may be, in metres */
export const MAX_LINE_LENGTH = 1000;
/** The most hills a scenario may hold */
export const MAX_HILLS = 20;
/** The most messages base may send in a scenario */
export const MAX_MESSAGES = 50;
/** The most characters in one message from base, the newline after it not counted */
export const MESSAGE_MAX_CHARS = 64;

/**
 * What an analog sensor measures, and the range a scenario may set it in:
 * light in percent of full sun, temperature in °C (the TMP36's range), the
 * battery's voltage before the divider halves it
 */
export const SENSOR_RANGES = {
  light: { min: 0, max: 100 },
  temperature: { min: -40, max: 125 },
  battery: { min: 0, max: 9 },
} as const;
export type Sensor = keyof typeof SENSOR_RANGES;

/** What each sensor reads when the scenario doesn't say: a clear day, a cold one on Mars, a full battery */
export const SENSOR_DEFAULTS: Readonly<Record<Sensor, number>> = {
  light: 60,
  temperature: -20,
  battery: 8.2,
};

/** A sensor's value over the run: straight lines between the points, the first and last held before and after */
export type Curve = { at: number; value: number }[];

/** The value a curve has at `seconds` */
export function valueAt(curve: Curve, seconds: number): number {
  if (seconds <= curve[0].at) return curve[0].value;
  for (let i = 1; i < curve.length; i++) {
    const b = curve[i];
    if (seconds <= b.at) {
      const a = curve[i - 1];
      return b.at === a.at
        ? b.value
        : a.value + ((b.value - a.value) * (seconds - a.at)) / (b.at - a.at);
    }
  }
  return curve[curve.length - 1].value;
}

/** A rock: a circle on the ground, in metres */
export interface Rock {
  x: number;
  z: number;
  r: number;
}

/** Something from outside at `at` seconds: the world drives `pin` to `level` */
export interface ScenarioEvent {
  at: number;
  pin: number;
  level: 0 | 1;
}

/**
 * A line base sends the rover over serial at `at` seconds, as the serial
 * monitor sends what is typed in it: its characters and a newline, one by one
 * at the baud rate the sketch set
 */
export interface Message {
  at: number;
  text: string;
}

/** Whether `text` can be sent from base: printable ASCII, at most MESSAGE_MAX_CHARS */
export function sendable(text: string): boolean {
  return text.length <= MESSAGE_MAX_CHARS && /^[\x20-\x7e]*$/.test(text);
}

/** The button held down at `at` seconds for `for` seconds */
export interface Press {
  at: number;
  for: number;
}

export interface Scenario {
  /** How long the run lasts, in simulated seconds */
  seconds: number;
  /** Seeds everything random in the run */
  seed: number;
  /** In metres; heading in degrees, 0 faces +z and 90 faces +x */
  start: { x: number; z: number; heading: number };
  rocks: Rock[];
  /** The ground's hills (`terrain.ts`); none, it is flat */
  hills: Hill[];
  /** The dark line painted on the ground (`line.ts`), or none */
  line: Line | null;
  /** That many more rocks, placed by the seed, at most `within` metres from the start and clear of it */
  randomRocks: { count: number; within: number } | null;
  devices: Device[];
  events: ScenarioEvent[];
  presses: Press[];
  messages: Message[];
  /** A press and a release bounce before they settle; off for the lessons before debouncing */
  bounce: boolean;
  /** The distance sensor's beam: as wide as the rover up close, or the narrow cone of a real one */
  beam: 'wide' | 'narrow';
  light: Curve;
  temperature: Curve;
  /** The battery's voltage over the run; null when `power` says it */
  battery: Curve | null;
  /**
   * The battery as a charge that runs down (`battery.ts`): mAh when full and
   * the share of it it starts with, 0 to 1; an empty one ends the run, and
   * its voltage follows the charge, so the scenario gives no `battery` curve.
   * Null, the battery never runs down.
   */
  power: { capacity: number; charge: number } | null;
  /** The wheel counters' pulses for one turn of a wheel */
  wheelPulses: number;
  /** The gyroscope's errors, in °/s: `drift` added to the turn rate always, `noise` either way on each rate */
  gyro: { drift: number; noise: number };
  /** The scope beside the board on the lesson's page, or none; the judge doesn't read it */
  scope: ScopeSetup | null;
}

export class ScenarioError extends Error {}

type Fields = Record<string, unknown>;

function fields(value: unknown, where: string): Fields {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ScenarioError(`${where} must be an object`);
  }
  return value as Fields;
}

function onlyKeys(obj: Fields, keys: string[], where: string): void {
  const extra = Object.keys(obj).find((key) => !keys.includes(key));
  if (extra) throw new ScenarioError(`${where} has an unknown field "${extra}"`);
}

function number(value: unknown, where: string, min: number, max: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
    throw new ScenarioError(`${where} must be a number from ${min} to ${max}`);
  }
  return value;
}

function integer(value: unknown, where: string, min: number, max: number): number {
  const n = number(value, where, min, max);
  if (!Number.isInteger(n)) throw new ScenarioError(`${where} must be a whole number`);
  return n;
}

function list(value: unknown, where: string, max: number): unknown[] {
  if (!Array.isArray(value)) throw new ScenarioError(`${where} must be a list`);
  if (value.length > max) throw new ScenarioError(`${where} holds more than ${max}`);
  return value;
}

/** The ground's size: nothing is placed further than this from the origin, in metres */
const WORLD = 1000;

/** Reads a scenario from JSON, filling what it leaves out; throws a ScenarioError saying what is wrong */
export function parseScenario(input: unknown): Scenario {
  const obj = fields(input, 'The scenario');
  onlyKeys(
    obj,
    [
      'seconds',
      'seed',
      'start',
      'rocks',
      'hills',
      'line',
      'randomRocks',
      'devices',
      'events',
      'presses',
      'messages',
      'bounce',
      'beam',
      'light',
      'temperature',
      'battery',
      'power',
      'wheelPulses',
      'gyro',
      'scope',
    ],
    'The scenario',
  );
  const seconds = number(obj.seconds, 'seconds', 0.001, MAX_SECONDS);
  const seed = obj.seed === undefined ? 1 : integer(obj.seed, 'seed', 0, 0xffffffff);

  let start = { x: 0, z: 0, heading: 0 };
  if (obj.start !== undefined) {
    const s = fields(obj.start, 'start');
    onlyKeys(s, ['x', 'z', 'heading'], 'start');
    start = {
      x: s.x === undefined ? 0 : number(s.x, 'start.x', -WORLD, WORLD),
      z: s.z === undefined ? 0 : number(s.z, 'start.z', -WORLD, WORLD),
      heading: s.heading === undefined ? 0 : number(s.heading, 'start.heading', -360, 360),
    };
  }

  const rocks = list(obj.rocks ?? [], 'rocks', MAX_ROCKS).map((value, i) => {
    const rock = fields(value, `rocks[${i}]`);
    onlyKeys(rock, ['x', 'z', 'r'], `rocks[${i}]`);
    const placed = {
      x: number(rock.x, `rocks[${i}].x`, -WORLD, WORLD),
      z: number(rock.z, `rocks[${i}].z`, -WORLD, WORLD),
      r: number(rock.r, `rocks[${i}].r`, 0.05, 10),
    };
    // Whatever its heading, the rover at the start would stand in it and crash without moving
    const reach = Math.hypot(HALF_WIDTH, HALF_LENGTH) + placed.r;
    if (Math.hypot(placed.x - start.x, placed.z - start.z) < reach) {
      throw new ScenarioError(`rocks[${i}] is on the rover at its start`);
    }
    return placed;
  });

  const hills = list(obj.hills ?? [], 'hills', MAX_HILLS).map((value, i) => {
    const hill = fields(value, `hills[${i}]`);
    onlyKeys(hill, ['x', 'z', 'r', 'height'], `hills[${i}]`);
    return {
      x: number(hill.x, `hills[${i}].x`, -WORLD, WORLD),
      z: number(hill.z, `hills[${i}].z`, -WORLD, WORLD),
      r: number(hill.r, `hills[${i}].r`, 1, 200),
      height: number(hill.height, `hills[${i}].height`, -50, 50),
    };
  });

  const line = obj.line === undefined || obj.line === null ? null : lineOf(obj.line, start);

  let randomRocks: Scenario['randomRocks'] = null;
  if (obj.randomRocks !== undefined && obj.randomRocks !== null) {
    const r = fields(obj.randomRocks, 'randomRocks');
    onlyKeys(r, ['count', 'within'], 'randomRocks');
    randomRocks = {
      count: integer(r.count, 'randomRocks.count', 1, MAX_ROCKS - rocks.length),
      within: number(r.within, 'randomRocks.within', 5, WORLD),
    };
  }

  const devices = list(obj.devices ?? [], 'devices', DEVICES.length).map((value, i) => {
    if (!DEVICES.includes(value as Device)) {
      throw new ScenarioError(`devices[${i}] must be one of ${DEVICES.join(', ')}`);
    }
    return value as Device;
  });
  if (new Set(devices).size !== devices.length) throw new ScenarioError('devices names one twice');
  if (devices.includes('lineSensor') && !line) {
    throw new ScenarioError('the lineSensor needs a line to look at');
  }

  // A part wired in drives its own pins; an event there would fight it
  const partPins = new Set(
    devices.flatMap((device) => DEVICE_PINS[device]).filter((pin) => WIRES[pin].direction === 'in'),
  );
  const events = list(obj.events ?? [], 'events', MAX_EVENTS).map((value, i) => {
    const event = fields(value, `events[${i}]`);
    onlyKeys(event, ['at', 'pin', 'level'], `events[${i}]`);
    const pin = integer(event.pin, `events[${i}].pin`, 0, PIN_COUNT - 1);
    if (partPins.has(pin)) {
      const hint = pin === PIN.BUTTON ? ': press it with presses' : '';
      throw new ScenarioError(
        `events[${i}].pin: pin ${pinName(pin)} is driven by the ${WIRES[pin].part} wired in${hint}`,
      );
    }
    return {
      at: number(event.at, `events[${i}].at`, 0, seconds),
      pin,
      level: integer(event.level, `events[${i}].level`, 0, 1) as 0 | 1,
    };
  });

  let lastRelease = -1;
  const presses = list(obj.presses ?? [], 'presses', MAX_PRESSES).map((value, i) => {
    const press = fields(value, `presses[${i}]`);
    onlyKeys(press, ['at', 'for'], `presses[${i}]`);
    const at = number(press.at, `presses[${i}].at`, 0, seconds);
    const held = number(press.for, `presses[${i}].for`, 0.01, seconds);
    if (at <= lastRelease)
      throw new ScenarioError(`presses[${i}] starts before the one before it ends`);
    lastRelease = at + held;
    return { at, for: held };
  });
  if (presses.length && !devices.includes('button')) {
    throw new ScenarioError('presses needs the button in devices');
  }

  let lastMessage = 0;
  const messages = list(obj.messages ?? [], 'messages', MAX_MESSAGES).map((value, i) => {
    const message = fields(value, `messages[${i}]`);
    onlyKeys(message, ['at', 'text'], `messages[${i}]`);
    const at = number(message.at, `messages[${i}].at`, 0, seconds);
    if (at < lastMessage) throw new ScenarioError(`messages[${i}] comes before the one before it`);
    lastMessage = at;
    if (typeof message.text !== 'string' || !sendable(message.text)) {
      throw new ScenarioError(
        `messages[${i}].text must be up to ${MESSAGE_MAX_CHARS} printable ASCII characters`,
      );
    }
    return { at, text: message.text };
  });

  const bounce = obj.bounce === undefined ? true : boolean(obj.bounce, 'bounce');
  if (obj.beam !== undefined && obj.beam !== 'wide' && obj.beam !== 'narrow') {
    throw new ScenarioError('beam must be "wide" or "narrow"');
  }
  const beam = (obj.beam as Scenario['beam'] | undefined) ?? 'wide';
  const light = curve(obj.light, 'light', seconds);
  const temperature = curve(obj.temperature, 'temperature', seconds);
  let power: Scenario['power'] = null;
  if (obj.power !== undefined && obj.power !== null) {
    if (obj.battery !== undefined && obj.battery !== null) {
      throw new ScenarioError('battery and power both say the voltage: give one');
    }
    const p = fields(obj.power, 'power');
    onlyKeys(p, ['capacity', 'charge'], 'power');
    power = {
      capacity: number(p.capacity, 'power.capacity', 0.0001, 10_000),
      charge: p.charge === undefined ? 1 : number(p.charge, 'power.charge', 0.01, 1),
    };
  }
  const battery = power ? null : curve(obj.battery ?? undefined, 'battery', seconds);
  const wheelPulses =
    obj.wheelPulses === undefined ? 20 : integer(obj.wheelPulses, 'wheelPulses', 1, 60);
  let gyro = { ...GYRO_DEFAULTS };
  if (obj.gyro !== undefined) {
    const g = fields(obj.gyro, 'gyro');
    onlyKeys(g, ['drift', 'noise'], 'gyro');
    gyro = {
      drift: g.drift === undefined ? gyro.drift : number(g.drift, 'gyro.drift', -10, 10),
      noise: g.noise === undefined ? gyro.noise : number(g.noise, 'gyro.noise', 0, 10),
    };
  }
  const scope = obj.scope === undefined || obj.scope === null ? null : scopeSetup(obj.scope);

  return {
    seconds,
    seed,
    start,
    rocks,
    hills,
    line,
    randomRocks,
    devices,
    events,
    presses,
    messages,
    bounce,
    beam,
    light,
    temperature,
    battery,
    power,
    wheelPulses,
    gyro,
    scope,
  };
}

/**
 * Pins whose signal the run doesn't keep edge by edge: the emulator moves
 * serial and I2C bytes whole, so their wires never change level
 */
const NOT_ON_SCOPE: ReadonlySet<number> = new Set([PIN.RX, PIN.TX, PIN.GYRO_SDA, PIN.GYRO_SCL]);

function scopeSetup(value: unknown): ScopeSetup {
  const obj = fields(value, 'scope');
  onlyKeys(obj, ['pins', 'trigger', 'span', 'readings'], 'scope');
  const pins = list(obj.pins, 'scope.pins', SCOPE_CHANNELS_MAX).map((item, i) => {
    const pin = integer(item, `scope.pins[${i}]`, 0, PIN_COUNT - 1);
    if (NOT_ON_SCOPE.has(pin)) {
      throw new ScenarioError(
        `scope.pins[${i}]: pin ${pinName(pin)} carries serial or I2C, which the scope can't draw`,
      );
    }
    return pin;
  });
  if (!pins.length) throw new ScenarioError('scope.pins names no pin');
  if (new Set(pins).size !== pins.length) throw new ScenarioError('scope.pins names one twice');
  const onScope = (pin: unknown, where: string) => {
    const n = integer(pin, where, 0, PIN_COUNT - 1);
    if (!pins.includes(n)) throw new ScenarioError(`${where} must be one of scope.pins`);
    return n;
  };

  let trigger: ScopeSetup['trigger'] = null;
  if (obj.trigger !== undefined && obj.trigger !== null) {
    const t = fields(obj.trigger, 'scope.trigger');
    onlyKeys(t, ['pin', 'edge'], 'scope.trigger');
    if (t.edge !== undefined && t.edge !== 'rise' && t.edge !== 'fall') {
      throw new ScenarioError('scope.trigger.edge must be "rise" or "fall"');
    }
    trigger = {
      pin: onScope(t.pin, 'scope.trigger.pin'),
      edge: (t.edge as 'rise' | 'fall' | undefined) ?? 'rise',
    };
  }

  if (!(SCOPE_SPANS as readonly unknown[]).includes(obj.span)) {
    throw new ScenarioError(`scope.span must be one of ${SCOPE_SPANS.join(', ')} seconds`);
  }
  const span = obj.span as number;

  const readings = list(obj.readings ?? [], 'scope.readings', SCOPE_READINGS_MAX).map((item, i) => {
    const reading = fields(item, `scope.readings[${i}]`);
    onlyKeys(reading, ['kind', 'pin'], `scope.readings[${i}]`);
    if (!READING_KINDS.includes(reading.kind as ReadingKind)) {
      throw new ScenarioError(
        `scope.readings[${i}].kind must be one of ${READING_KINDS.join(', ')}`,
      );
    }
    return {
      kind: reading.kind as ReadingKind,
      pin: onScope(reading.pin, `scope.readings[${i}].pin`),
    };
  });
  return { pins, trigger, span, readings };
}

/** A line: its start (the rover's, when it doesn't say), width and parts */
function lineOf(value: unknown, start: Scenario['start']): Line {
  const obj = fields(value, 'line');
  onlyKeys(obj, ['from', 'width', 'parts'], 'line');
  let from = { ...start };
  if (obj.from !== undefined) {
    const f = fields(obj.from, 'line.from');
    onlyKeys(f, ['x', 'z', 'heading'], 'line.from');
    from = {
      x: number(f.x, 'line.from.x', -WORLD, WORLD),
      z: number(f.z, 'line.from.z', -WORLD, WORLD),
      heading: f.heading === undefined ? 0 : number(f.heading, 'line.from.heading', -360, 360),
    };
  }
  const width = obj.width === undefined ? 0.1 : number(obj.width, 'line.width', 0.02, 0.5);
  let length = 0;
  const parts = list(obj.parts, 'line.parts', MAX_LINE_PARTS).map((item, i): LinePart => {
    const part = fields(item, `line.parts[${i}]`);
    if ('straight' in part) {
      onlyKeys(part, ['straight'], `line.parts[${i}]`);
      const straight = number(part.straight, `line.parts[${i}].straight`, 0.05, MAX_LINE_LENGTH);
      length += straight;
      return { straight };
    }
    onlyKeys(part, ['turn', 'radius'], `line.parts[${i}]`);
    const turn = number(part.turn, `line.parts[${i}].turn`, -360, 360);
    if (turn === 0) throw new ScenarioError(`line.parts[${i}].turn must not be 0`);
    const radius = number(part.radius, `line.parts[${i}].radius`, 0.2, 100);
    length += (Math.abs(turn) * Math.PI * radius) / 180;
    return { turn, radius };
  });
  if (!parts.length) throw new ScenarioError('line.parts has no part');
  if (length > MAX_LINE_LENGTH) {
    throw new ScenarioError(`line is longer than ${MAX_LINE_LENGTH} m`);
  }
  return { from, width, parts };
}

function boolean(value: unknown, where: string): boolean {
  if (typeof value !== 'boolean') throw new ScenarioError(`${where} must be true or false`);
  return value;
}

/** A sensor's curve: one number for all the run, or points in time order; the sensor's default when left out */
function curve(value: unknown, sensor: Sensor, seconds: number): Curve {
  const { min, max } = SENSOR_RANGES[sensor];
  if (value === undefined) return [{ at: 0, value: SENSOR_DEFAULTS[sensor] }];
  if (typeof value === 'number') return [{ at: 0, value: number(value, sensor, min, max) }];
  const points = list(value, sensor, MAX_POINTS).map((item, i) => {
    const point = fields(item, `${sensor}[${i}]`);
    onlyKeys(point, ['at', 'value'], `${sensor}[${i}]`);
    return {
      at: number(point.at, `${sensor}[${i}].at`, 0, seconds),
      value: number(point.value, `${sensor}[${i}].value`, min, max),
    };
  });
  if (!points.length) throw new ScenarioError(`${sensor} has no point`);
  points.forEach((point, i) => {
    if (i > 0 && point.at < points[i - 1].at) {
      throw new ScenarioError(`${sensor}[${i}] comes before the point before it`);
    }
  });
  return points;
}
