// What a run is played in: where the rover starts, the rocks, which devices
// are wired, what happens from outside and when, and how long it lasts. A
// lesson's public scenario and the judge's hidden ones have this one shape.

import { HALF_LENGTH, HALF_WIDTH } from './rover.js';
import { PIN, PIN_COUNT } from './wiring.js';

/** The devices a scenario can wire; the rest of the course's come with #758 and #759 */
export const DEVICES = ['motors', 'led'] as const;
export type Device = (typeof DEVICES)[number];

/** The pins a device is wired to, which the page's board draws for it */
export const DEVICE_PINS: Readonly<Record<Device, readonly number[]>> = {
  motors: [PIN.MOTOR_DIR_LEFT, PIN.MOTOR_SPEED_LEFT, PIN.MOTOR_SPEED_RIGHT, PIN.MOTOR_DIR_RIGHT],
  led: [PIN.LED],
};

/** The longest run, in simulated seconds */
export const MAX_SECONDS = 60;
/** The most rocks a scenario may hold, placed and random together */
export const MAX_ROCKS = 1000;
/** The most events from outside a scenario may hold */
export const MAX_EVENTS = 200;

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

export interface Scenario {
  /** How long the run lasts, in simulated seconds */
  seconds: number;
  /** Seeds everything random in the run */
  seed: number;
  /** In metres; heading in degrees, 0 faces +z and 90 faces +x */
  start: { x: number; z: number; heading: number };
  rocks: Rock[];
  /** That many more rocks, placed by the seed, at most `within` metres from the start and clear of it */
  randomRocks: { count: number; within: number } | null;
  devices: Device[];
  events: ScenarioEvent[];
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
    ['seconds', 'seed', 'start', 'rocks', 'randomRocks', 'devices', 'events'],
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

  let randomRocks: Scenario['randomRocks'] = null;
  if (obj.randomRocks !== undefined) {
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

  const events = list(obj.events ?? [], 'events', MAX_EVENTS).map((value, i) => {
    const event = fields(value, `events[${i}]`);
    onlyKeys(event, ['at', 'pin', 'level'], `events[${i}]`);
    return {
      at: number(event.at, `events[${i}].at`, 0, seconds),
      pin: integer(event.pin, `events[${i}].pin`, 0, PIN_COUNT - 1),
      level: integer(event.level, `events[${i}].level`, 0, 1) as 0 | 1,
    };
  });

  return { seconds, seed, start, rocks, randomRocks, devices, events };
}
