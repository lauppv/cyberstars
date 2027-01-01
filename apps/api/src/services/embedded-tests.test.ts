import fs from 'fs';
import os from 'os';
import path from 'path';
import { describe, it, expect, vi, beforeEach, beforeAll, afterAll } from 'vitest';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import { simulate, type Report } from '@cyberstars/embedded-sim/simulation';
import type { PinEntry } from '@cyberstars/embedded-sim/pin-trace';
import { CLOCK_HZ } from '@cyberstars/embedded-sim/wiring';
import type { EmbeddedCheck, EmbeddedTestCase } from '@cyberstars/shared/embeddedTests';

const { mockDockerExec, mockConverse, mockCleanAfterRun } = vi.hoisted(() => ({
  mockDockerExec: vi.fn(),
  mockConverse: vi.fn(),
  mockCleanAfterRun: vi.fn(),
}));
vi.mock('@cyberstars-framework/sandbox/docker', () => ({
  dockerExec: (...args: unknown[]) => mockDockerExec(...args),
  dockerConverse: (...args: unknown[]) => mockConverse(...args),
  dockerRun: vi.fn(),
  cleanAfterRun: (...args: unknown[]) => mockCleanAfterRun(...args),
  EMPTY_WORK: 'find /work -mindepth 1 -delete',
}));

const { mockAcquire, mockRelease, mockDestroy, mockIsRunning, mockAcquireSlot } = vi.hoisted(
  () => ({
    mockAcquire: vi.fn(),
    mockRelease: vi.fn(),
    mockDestroy: vi.fn(),
    mockIsRunning: vi.fn(),
    mockAcquireSlot: vi.fn(),
  }),
);
vi.mock('./sandbox.js', () => ({
  sandbox: {
    acquireForRun: (...args: unknown[]) => mockAcquire(...args),
    releaseAfterRun: (...args: unknown[]) => mockRelease(...args),
    destroyOwner: (...args: unknown[]) => mockDestroy(...args),
    isRunning: (...args: unknown[]) => mockIsRunning(...args),
    acquireSlot: (...args: unknown[]) => mockAcquireSlot(...args),
  },
}));

// The compiler, which runs in the image (e2e covers it)
const { mockCompile } = vi.hoisted(() => ({ mockCompile: vi.fn() }));
vi.mock('./embedded-build.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./embedded-build.js')>()),
  compileIn: (...args: unknown[]) => mockCompile(...args),
}));

// There are no embedded lessons yet: the spec comes from a folder of the test's
const { mockSpecFile } = vi.hoisted(() => ({ mockSpecFile: vi.fn() }));
vi.mock('./web-tests.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./web-tests.js')>()),
  localizedSpecFile: (...args: unknown[]) => mockSpecFile(...args),
}));

const { judgeEmbeddedCase, missOf, runEmbeddedLessonTests, buildErrorText, lastNumber } =
  await import('./embedded-tests.js');
const { runLessonTests } = await import('./lesson-tests.service.js');

const SKETCHES = path.join(import.meta.dirname, '../../../../packages/embedded-sim/test/sketches');
const hex = (name: string) => fs.readFileSync(path.join(SKETCHES, `${name}.hex`), 'utf8');
const run = (name: string, scenario: object): Report =>
  simulate(hex(name), parseScenario(scenario));

// drive: both sides forward at 200/255 and the LED blinking every 250 ms
const drive = run('drive', { seconds: 2, devices: ['motors', 'led'] });
const miss = (check: EmbeddedCheck, report = drive, lang: 'en' | 'ro' = 'en') =>
  missOf(check, report, lang);
const label = 'the check';
/** A report of the drive run with pin 13's entries replaced, stopped at `cycles` */
const pinsReport = (entries: PinEntry[], cycles: number): Report => ({
  ...drive,
  cycles,
  pins: [{ pin: 13, entries }],
});

beforeEach(() => {
  vi.clearAllMocks();
  mockIsRunning.mockReturnValue(false);
  mockAcquire.mockResolvedValue('container-1');
  mockAcquireSlot.mockResolvedValue(() => {});
  mockDockerExec.mockResolvedValue('');
  mockCleanAfterRun.mockResolvedValue(true);
  mockCompile.mockResolvedValue({ hex: hex('drive') });
});

describe('the checks on a pin', () => {
  it('reads its level at a moment', () => {
    expect(miss({ kind: 'level', pin: 13, at: 0.1, level: 1, label })).toBeNull();
    expect(miss({ kind: 'level', pin: 13, at: 0.3, level: 0, label })).toBeNull();
    expect(miss({ kind: 'level', pin: 13, at: 0.3, level: 1, label })).toEqual({
      expected: 'HIGH at 0.3 s',
      found: 'LOW',
    });
    // A pin the sketch never touched is low
    expect(miss({ kind: 'level', pin: 9, at: 1, level: 0, label })).toBeNull();
  });

  it('times a blink, its period and how long it stays high', () => {
    expect(miss({ kind: 'blink', pin: 13, period: 0.5, high: 0.25, label })).toBeNull();
    expect(miss({ kind: 'blink', pin: 13, period: 1, label })).toEqual({
      expected: 'HIGH every 1 s',
      found: 'HIGH every 0.5 s',
    });
    expect(miss({ kind: 'blink', pin: 13, period: 0.5, high: 0.1, label })).toEqual({
      expected: 'HIGH every 0.5 s, HIGH for 0.1 s each time',
      found: 'HIGH for 0.25 s',
    });
    // The window holds one rise, and pin 9 none
    expect(miss({ kind: 'blink', pin: 13, period: 0.5, from: 0.9, to: 1.2, label })).toEqual({
      expected: 'HIGH every 0.5 s',
      found: 'HIGH only once',
    });
    expect(miss({ kind: 'blink', pin: 9, period: 0.5, label })).toMatchObject({
      found: 'never HIGH',
    });
  });

  it('reads a pin still high at the very end of the run as HIGH', () => {
    const end = 3 * drive.clockHz;
    const on = pinsReport([{ at: 1000, level: 1 }], end);
    expect(miss({ kind: 'level', pin: 13, at: 3, level: 1, label }, on)).toBeNull();
  });

  it("times the high of a blink that began before the check's window", () => {
    const at = (s: number) => Math.round(s * drive.clockHz);
    // Every second from 0.1 s, high 0.9 s each time: one stretch
    const long = pinsReport(
      [{ from: at(0.1), to: at(2.1), period: at(1), high: at(0.9), ends: 1 }],
      at(3),
    );
    expect(miss({ kind: 'blink', pin: 13, period: 1, high: 0.5, from: 1, label }, long)).toEqual({
      expected: 'HIGH every 1 s, HIGH for 0.5 s each time',
      found: 'HIGH for 0.9 s',
    });
  });

  it('fails a blink that starts late or stops early', () => {
    const at = (s: number) => Math.round(s * drive.clockHz);
    // Twice a second, then dark from 1.5 s of a 3 s run
    const stops = pinsReport(
      [
        { at: at(0), level: 1 },
        { at: at(0.5), level: 0 },
        { at: at(1), level: 1 },
        { at: at(1.5), level: 0 },
      ],
      at(3),
    );
    expect(miss({ kind: 'blink', pin: 13, period: 1, label }, stops)).toEqual({
      expected: 'HIGH every 1 s',
      found: 'HIGH last at 1 s',
    });
    // The same rises, but dark until 1.5 s
    const late = pinsReport(
      [
        { at: at(1.5), level: 1 },
        { at: at(2), level: 0 },
        { at: at(2.5), level: 1 },
        { at: at(2.9), level: 0 },
      ],
      at(3),
    );
    expect(miss({ kind: 'blink', pin: 13, period: 1, label }, late, 'ro')).toEqual({
      expected: 'HIGH la fiecare 1 s',
      found: 'HIGH prima dată la 1,5 s',
    });
  });

  it('measures the share of the time a pin is high', () => {
    expect(miss({ kind: 'duty', pin: 5, duty: 200 / 255, label })).toBeNull();
    expect(miss({ kind: 'duty', pin: 13, duty: 0.5, label })).toBeNull();
    expect(miss({ kind: 'duty', pin: 5, duty: 0.5, label })).toEqual({
      expected: 'HIGH 50% of the time',
      found: 'HIGH 78% of the time',
    });
  });

  it('finds a pin high where it must never be, alone or while another holds', () => {
    expect(miss({ kind: 'neverHigh', pin: 9, label })).toBeNull();
    expect(miss({ kind: 'neverHigh', pin: 13, from: 1.3, label })).toEqual({
      expected: 'never HIGH',
      found: 'HIGH at 1.5 s',
    });
    // mirror: the LED shows what the world drives on pin 12
    const mirror = run('mirror', {
      seconds: 2,
      events: [
        // Driven from the start, so it never floats
        { at: 0, pin: 12, level: 0 },
        { at: 0.5, pin: 12, level: 1 },
        { at: 0.8, pin: 12, level: 0 },
      ],
    });
    const whileUp = { pin: 12, level: 1 as const };
    const whileDown = { pin: 12, level: 0 as const };
    // The LED follows a loop later: within the 10 ms it has to react
    expect(miss({ kind: 'neverHigh', pin: 13, while: whileDown, label }, mirror)).toBeNull();
    expect(
      miss({ kind: 'neverHigh', pin: 13, while: whileDown, reaction: 0, label }, mirror),
    ).toEqual({ expected: 'never HIGH while pin 12 is LOW', found: 'HIGH at 0.8 s' });
    expect(miss({ kind: 'neverHigh', pin: 13, while: whileUp, label }, mirror)).toEqual({
      expected: 'never HIGH while pin 12 is HIGH',
      found: 'HIGH at 0.51 s',
    });
  });

  it('reads no pin that changed too often to follow, but the others still', () => {
    const noisy = run('noisy', { seconds: 3.5, devices: ['motors'] });
    expect(noisy.pinsTruncated).toBe(true);
    expect(miss({ kind: 'level', pin: 8, at: 3.2, level: 0, label }, noisy)).toBe('busy');
    expect(miss({ kind: 'neverHigh', pin: 9, while: { pin: 8, level: 1 }, label }, noisy)).toBe(
      'busy',
    );
    // Pin 4 went HIGH in setup, before pin 8 spent the run's entries
    expect(miss({ kind: 'level', pin: 4, at: 3.2, level: 1, label }, noisy)).toBeNull();
    expect(miss({ kind: 'noCrash', label }, noisy)).toBeNull();
  });

  it('reads a pin that changed too often up to where its trace stops', () => {
    const noisy = run('noisy', { seconds: 3.5, devices: ['motors'] });
    const pin8 = noisy.pins.find((p) => p.pin === 8)!;
    const last = pin8.entries.at(-1)!;
    const until = ('at' in last ? last.at : last.to) / CLOCK_HZ;
    const high = (to: number) => miss({ kind: 'neverHigh', pin: 8, to, label }, noisy);
    expect(pin8.truncated).toBe(true);
    expect(high(until * 0.9)).toMatchObject({ expected: 'never HIGH' });
    expect(high(until + 0.1)).toBe('busy');
    expect(high(3.5)).toBe('busy');
  });
});

describe('the serial check', () => {
  // sleep: prints 1, 2, 3... every 500 ms
  const sleep = run('sleep', { seconds: 1.2 });

  it("compares what was printed as a code lesson compares output, Arduino's line ends too", () => {
    expect(miss({ kind: 'serial', output: '1\n2\n', label }, sleep)).toBeNull();
    expect(miss({ kind: 'serial', output: '1\r\n2\r\n', comparator: 'exact', label }, sleep)).toBe(
      null,
    );
    expect(miss({ kind: 'serial', output: '1\n2\n3', label }, sleep)).toEqual({
      expected: '1\n2\n3',
      found: '1\r\n2\r\n',
    });
    expect(miss({ kind: 'serial', output: 'hi', label })).toEqual({
      expected: 'hi',
      found: '(nothing)',
    });
  });
});

describe('the number check', () => {
  it('reads the last number printed', () => {
    expect(lastNumber('113\r\n112\r\n')).toBe(112);
    expect(lastNumber('temp: -3.5 C')).toBe(-3.5);
    expect(lastNumber('left 12 right 14')).toBe(14);
    expect(lastNumber('no numbers')).toBeNull();
  });

  it('takes a noisy sensor’s reading within its margin', () => {
    // analog: A0, A1 and A2 every 100 ms; the battery's 8.2 V halved is 839 of 1023, ± its noise
    const battery = run('analog', { seconds: 0.3, devices: ['battery'] });
    const near839 = expect.stringMatching(/^(838|839|840)$/);
    const check = { kind: 'number', value: 839, within: 2, label } as const;
    expect(miss(check, battery)).toBeNull();
    expect(miss({ ...check, value: 700 }, battery)).toEqual({
      expected: 'a number within 2 of 700',
      found: near839,
    });
    expect(miss({ ...check, value: 700 }, battery, 'ro')).toEqual({
      expected: 'un număr la cel mult 2 de 700',
      found: near839,
    });
    expect(miss(check)).toEqual({ expected: 'a number within 2 of 839', found: 'no number' });
  });

  it('reads the newest number of a sketch that printed past the report’s cap', () => {
    const report: Report = {
      ...drive,
      serial: '12\r\n'.repeat(100),
      serialTruncated: true,
      serialTail: '838\r\n839\r\n',
    };
    expect(miss({ kind: 'number', value: 839, within: 2, label }, report)).toBeNull();
  });

  it('compares a distance the sketch counted with the one the rover drove', () => {
    // count-isr: the two wheels' pulses after 3 s at full speed, 20 a turn of a 0.13 m wheel
    const counted = run('count-isr', { seconds: 4.2, devices: ['motors', 'wheelCounters'] });
    const perMetre = 20 / (2 * Math.PI * 0.13);
    expect(miss({ kind: 'number', perMetre, within: 1, label }, counted)).toBeNull();
    expect(
      miss({ kind: 'number', perMetre: perMetre * 2, within: 1, label }, counted),
    ).toMatchObject({ expected: expect.stringMatching(/^a number within 1 of /) });
  });
});

describe('the checks on the rover', () => {
  it('reads how far it drove and where it went', () => {
    // 1.28 m straight ahead
    expect(miss({ kind: 'distance', min: 1, label })).toBeNull();
    expect(miss({ kind: 'distance', min: 2, max: 3, label })).toEqual({
      expected: '2 m to 3 m',
      found: '1.28 m',
    });
    expect(miss({ kind: 'distance', max: 0.5, label })).toMatchObject({
      expected: 'at most 0.5 m',
    });
    expect(miss({ kind: 'reach', x: 0.2, z: 0.6, within: 0.25, label })).toBeNull();
    expect(miss({ kind: 'reach', x: 3, z: 0, within: 0.5, label })).toEqual({
      expected: 'within 0.5 m of (3, 0)',
      found: '3 m away at the closest',
    });
    expect(miss({ kind: 'heading', degrees: 360, within: 5, label })).toBeNull();
    expect(miss({ kind: 'heading', degrees: 90, within: 10, label })).toEqual({
      expected: 'facing 90° (±10°)',
      found: 'facing 0°',
    });
  });

  it('says when it ran into a rock', () => {
    const crash = run('drive', {
      seconds: 2,
      devices: ['motors'],
      rocks: [{ x: 0, z: 1.6, r: 0.3 }],
    });
    expect(miss({ kind: 'noCrash', label })).toBeNull();
    expect(miss({ kind: 'noCrash', label }, crash)).toEqual({
      expected: 'no crash',
      found: 'hit a rock at 1.392 s',
    });
  });

  it('says when it tipped over on a hill', () => {
    const tipped = run('drive', {
      seconds: 2,
      devices: ['motors'],
      hills: [{ x: 0, z: 3.5, r: 3, height: 4 }],
    });
    expect(miss({ kind: 'noCrash', label }, tipped)).toEqual({
      expected: 'no crash',
      found: `tipped over at ${tipped.rover.tipped!.at / 16e6} s`,
    });
  });

  it('reads a heading held all the time from one moment to another', () => {
    // turn: the left side at 80/255, the right at 200/255, so it turns all along
    const turning = run('turn', { seconds: 2, devices: ['motors'] });
    const held = { kind: 'heading', degrees: 0, within: 2, label } as const;
    expect(miss({ ...held, from: 0.5, to: 1.5 })).toBeNull();
    expect(miss({ ...held, from: 0.5, to: 1.5 }, turning)).toMatchObject({
      expected: 'facing 0° (±2°) from 0.5 s to 1.5 s',
      found: expect.stringMatching(/^facing \d+° at 0\.5 s$/),
    });
    // Without from and to only the end counts, from 0 to the end with either
    expect(miss({ ...held, from: 1.9 }, turning)).not.toBeNull();
  });

  it('reads a line followed to its end, and how far it strayed', () => {
    const scenario = {
      seconds: 3,
      devices: ['motors', 'lineSensor'],
      line: { parts: [{ straight: 0.4 }, { turn: 45, radius: 1.2 }, { straight: 0.4 }] },
    };
    const followed = run('line-follow', scenario);
    expect(miss({ kind: 'line', label }, followed)).toBeNull();
    expect(miss({ kind: 'line', within: 0.01, label }, followed)).toEqual({
      expected: 'the line followed to its end, straying at most 0.01 m',
      found: 'strayed 0.09 m',
    });
    const short = run('line-follow', { ...scenario, seconds: 1 });
    expect(miss({ kind: 'line', label }, short)).toEqual({
      expected: 'the line followed to its end',
      found: 'saw 0.79 m of 1.74 m',
    });
  });

  it('reads a battery that lasted the run, and what it kept', () => {
    // 36 mA·s: the chip awake all along empties it in 2.4 s
    const night = { seconds: 6, power: { capacity: 0.01 } };
    const asleep = run('deep-sleep', night);
    expect(miss({ kind: 'battery', label }, asleep)).toBeNull();
    expect(miss({ kind: 'battery', min: 0.99, label }, asleep)).toEqual({
      expected: 'the battery keeping at least 99%',
      found: '98% left',
    });
    // A hair under the bound reads under it, as on the page, not as the bound
    const almost: Report = { ...asleep, battery: { charge: 0.4996, used: 0, empty: null } };
    expect(miss({ kind: 'battery', min: 0.5, label }, almost)).toEqual({
      expected: 'the battery keeping at least 50%',
      found: '49% left',
    });
    expect(miss({ kind: 'battery', min: 0.495, label }, almost, 'ro')).toBeNull();
    expect(miss({ kind: 'battery', min: 0.505, label }, almost, 'ro')).toEqual({
      expected: 'bateria păstrând cel puțin 50,5%',
      found: '49% rămas',
    });
    const awake = run('night-delay', night);
    expect(miss({ kind: 'battery', label }, awake, 'ro')).toEqual({
      expected: 'bateria ținând toată cursa',
      found: expect.stringMatching(/^bateria goală la 2,\d+ s$/),
    });
    expect(miss({ kind: 'battery', label })).toEqual({
      expected: 'the battery lasting the run',
      found: '(nothing)',
    });
  });

  it('reads a held heading at the window’s two ends, between the path’s points', () => {
    // Stood facing north for 1.9 s, then turned 20° every 100 ms
    const at = (seconds: number, heading: number) => ({
      at: seconds * drive.clockHz,
      x: 0,
      z: 0,
      heading,
    });
    const turned: Report = {
      ...drive,
      cycles: 2.1 * drive.clockHz,
      rover: { ...drive.rover, path: [at(0, 0), at(2, 20), at(2.1, 40)] },
    };
    const held = (degrees: number, from: number, to: number): EmbeddedCheck => ({
      kind: 'heading',
      degrees,
      within: 5,
      from,
      to,
      label,
    });
    // Halfway from 20° to 40°, not the 20° of the point before
    expect(miss(held(30, 2.05, 2.05), turned)).toBeNull();
    expect(miss(held(0, 0.5, 1.9), turned)).toBeNull();
    // It was turning by the window's end, though no point says so before it
    expect(miss(held(0, 0.5, 1.95), turned)).toEqual({
      expected: 'facing 0° (±5°) from 0.5 s to 1.95 s',
      found: 'facing 10° at 1.95 s',
    });
    expect(miss(held(30, 2.05, 2.1), turned)).toEqual({
      expected: 'facing 30° (±5°) from 2.05 s to 2.1 s',
      found: 'facing 40° at 2.1 s',
    });
  });

  it('fails what should go on after the battery ran empty', () => {
    // The drive run as if planned longer, its battery empty where it stops
    const died: Report = {
      ...drive,
      battery: { charge: 0, used: 0.01, empty: drive.cycles },
    };
    const found = 'the battery empty at 2 s';
    expect(miss({ kind: 'blink', pin: 13, period: 0.5, label }, died)).toEqual({
      expected: 'HIGH every 0.5 s',
      found,
    });
    expect(miss({ kind: 'level', pin: 13, at: 3, level: 1, label }, died)).toEqual({
      expected: 'HIGH at 3 s',
      found,
    });
    expect(miss({ kind: 'duty', pin: 5, duty: 200 / 256, to: 5, label }, died)).toEqual({
      expected: 'HIGH 78% of the time',
      found,
    });
    expect(miss({ kind: 'heading', degrees: 0, within: 5, from: 1, label }, died, 'ro')).toEqual({
      expected: 'orientat spre 0° (±5°) de la 1 s până la 2 s',
      found: 'bateria goală la 2 s',
    });
    // What ends before it is read as ever
    expect(miss({ kind: 'blink', pin: 13, period: 0.5, to: 1.5, label }, died)).toBeNull();
    expect(miss({ kind: 'duty', pin: 5, duty: 200 / 256, to: 2, label }, died)).toBeNull();
    expect(
      miss({ kind: 'heading', degrees: 0, within: 5, from: 1, to: 2, label }, died),
    ).toBeNull();
    // And so is what holds for a rover that stopped, or says what it got done
    expect(miss({ kind: 'neverHigh', pin: 12, label }, died)).toBeNull();
    expect(miss({ kind: 'noCrash', label }, died)).toBeNull();
    expect(miss({ kind: 'heading', degrees: 0, within: 5, label }, died)).toBeNull();
    expect(miss({ kind: 'distance', min: 1, label }, died)).toBeNull();
  });

  it("speaks the spec's language", () => {
    expect(miss({ kind: 'blink', pin: 13, period: 1, label }, drive, 'ro')).toEqual({
      expected: 'HIGH la fiecare 1 s',
      found: 'HIGH la fiecare 0,5 s',
    });
    expect(miss({ kind: 'distance', min: 2, label }, drive, 'ro')).toEqual({
      expected: 'cel puțin 2 m',
      found: '1,28 m',
    });
  });
});

describe('judgeEmbeddedCase', () => {
  const blinks: EmbeddedCheck = {
    kind: 'blink',
    pin: 13,
    period: 1,
    label: 'The LED blinks once a second',
  };
  const visible: EmbeddedTestCase = {
    name: 'The LED blinks',
    visible: true,
    scenario: { seconds: 2 },
    checks: [{ kind: 'noCrash', label: 'No crash' }, blinks],
  };

  it('stops at the first check that fails and says it in words', () => {
    expect(judgeEmbeddedCase(visible, 0, drive)).toEqual({
      index: 0,
      name: 'The LED blinks',
      visible: true,
      passed: false,
      embedded: {
        kind: 'check',
        label: 'The LED blinks once a second',
        expected: 'HIGH every 1 s',
        found: 'HIGH every 0.5 s',
      },
    });
    expect(judgeEmbeddedCase({ ...visible, checks: [visible.checks[0]] }, 0, drive)).toEqual({
      index: 0,
      name: 'The LED blinks',
      visible: true,
      passed: true,
    });
  });

  it('tells of a hidden case only that it failed, without its name', () => {
    const hidden = { ...visible, visible: false };
    expect(judgeEmbeddedCase(hidden, 1, drive)).toEqual({
      index: 1,
      visible: false,
      passed: false,
      embedded: { kind: 'check', hidden: true },
    });
    expect(judgeEmbeddedCase(hidden, 1, drive, 'ro').embedded).toEqual({
      kind: 'check',
      hidden: true,
      lang: 'ro',
    });
  });
});

describe('buildErrorText', () => {
  it("names each error's line in the student's language", () => {
    const errors = [{ line: 7, column: 3, message: "'LDE' was not declared" }, { message: 'x' }];
    expect(buildErrorText(errors, 'en')).toBe("line 7: 'LDE' was not declared\nx");
    expect(buildErrorText(errors, 'ro')).toBe("linia 7: 'LDE' was not declared\nx");
  });
});

// ── The run ─────────────────────────────────────────────────────────────────

const SPEC = {
  cases: [
    {
      name: 'The LED blinks',
      visible: true,
      scenario: { seconds: 2, devices: ['led'] },
      checks: [{ kind: 'blink', pin: 13, period: 0.5, label: 'The LED blinks twice a second' }],
    },
    {
      name: 'Another start',
      scenario: { seconds: 2, devices: ['motors'], start: { x: 3, z: 0 } },
      checks: [{ kind: 'distance', min: 1, label: 'The rover drives a metre' }],
    },
  ],
};

let dir: string;
beforeAll(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'embedded-tests-'));
  fs.writeFileSync(path.join(dir, 'blink-tests.json'), JSON.stringify(SPEC));
});
afterAll(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});

// Plays the runner with real reports: a header, then a case's while the server says next
function stubRunner(header: object, scenarios = SPEC.cases.map((c) => c.scenario), name = 'drive') {
  const replies: (string | null)[] = [];
  mockConverse.mockImplementationOnce(
    async (_args: string[], _timeout: number, onLine: (line: string) => string | null) => {
      onLine(JSON.stringify(header));
      for (const scenario of scenarios) {
        const reply = onLine(JSON.stringify({ report: run(name, scenario), ms: 1 }));
        replies.push(reply);
        if (reply !== 'next') return;
      }
    },
  );
  return replies;
}

describe('runEmbeddedLessonTests', () => {
  beforeEach(() => {
    mockSpecFile.mockReturnValue({ file: path.join(dir, 'blink-tests.json'), lang: 'en' });
  });

  it("builds the sketch in the owner's embedded sandbox and passes it", async () => {
    const replies = stubRunner({ ready: true });
    const result = await runEmbeddedLessonTests('user:1', 'embedded', 'blink', 'void setup(){}');
    expect(result).toMatchObject({ status: 'passed', passedCount: 2, total: 2 });
    expect(result.cases.map((c) => c.name)).toEqual(['The LED blinks', undefined]);
    expect(replies).toEqual(['next', 'next']);
    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'embedded', undefined, undefined);
    // The sketch as the Arduino IDE makes it, built in the container held
    expect(mockCompile.mock.calls[0][0]).toBe('container-1');
    expect(mockCompile.mock.calls[0][1]).toMatch(/^#include <Arduino.h>/);
    // The runner, then the payload: the hex and the scenarios, never a check
    expect(mockDockerExec.mock.calls[0][2]).toContain('avr8js');
    const payload = mockDockerExec.mock.calls[1][2] as string;
    expect(JSON.parse(payload)).toEqual({
      hex: hex('drive'),
      cases: SPEC.cases.map((c) => parseScenario(c.scenario)),
    });
    expect(payload).not.toMatch(/label|period|twice/);
    expect(mockCleanAfterRun).toHaveBeenCalledWith('container-1');
    expect(mockRelease).toHaveBeenCalledWith('user:1', 'container-1');
    expect(mockDestroy).not.toHaveBeenCalled();
  });

  it("removes a sandbox that couldn't be emptied after the run, and still answers", async () => {
    stubRunner({ ready: true });
    mockCleanAfterRun.mockResolvedValue(false);
    const result = await runEmbeddedLessonTests('user:1', 'embedded', 'blink', 'void setup(){}');
    expect(result.status).toBe('passed');
    expect(mockDestroy).toHaveBeenCalledWith('user:1', 'container-1');
    expect(mockRelease).not.toHaveBeenCalled();
  });

  it('stops at the first failing case', async () => {
    // stuck never blinks
    const replies = stubRunner({ ready: true }, undefined, 'stuck');
    const result = await runEmbeddedLessonTests('user:1', 'embedded', 'blink', '');
    expect(replies).toEqual(['stop']);
    expect(result).toMatchObject({ status: 'failed', passedCount: 0, total: 2 });
    expect(result.cases[0].embedded).toMatchObject({ found: 'never HIGH' });
  });

  it('answers a compile error with its lines and runs nothing', async () => {
    mockCompile.mockResolvedValueOnce({ errors: [{ line: 3, message: "expected ';'" }] });
    const result = await runEmbeddedLessonTests('user:1', 'embedded', 'blink', 'x', 'ro');
    expect(result).toMatchObject({
      status: 'failed',
      syntaxError: "linia 3: expected ';'",
      cases: [],
      total: 2,
      passedCount: 0,
    });
    expect(mockConverse).not.toHaveBeenCalled();
    expect(mockRelease).toHaveBeenCalledWith('user:1', 'container-1');
  });

  it('tells a case that never came back as a timeout, and drops the container', async () => {
    mockConverse.mockImplementationOnce(
      async (_args: string[], _timeout: number, onLine: (line: string) => string | null) => {
        onLine(JSON.stringify({ ready: true }));
        onLine(JSON.stringify({ report: drive, ms: 1 }));
        throw new Error('timed out');
      },
    );
    const result = await runEmbeddedLessonTests('user:1', 'embedded', 'blink', '');
    expect(result.cases).toEqual([
      { index: 0, name: 'The LED blinks', visible: true, passed: true },
      { index: 1, visible: false, passed: false, error: 'timeout' },
    ]);
    expect(result.status).toBe('failed');
    expect(mockDestroy).toHaveBeenCalledWith('user:1', 'container-1');
    expect(mockRelease).not.toHaveBeenCalled();
  });

  it('times out the next case once the cases spent their budget', async () => {
    // The clock jumps past the budget once the runner is up
    let clock = 0;
    const now = vi.spyOn(Date, 'now').mockImplementation(() => clock);
    const replies: (string | null)[] = [];
    mockConverse.mockImplementationOnce(
      async (_args: string[], _timeout: number, onLine: (line: string) => string | null) => {
        onLine(JSON.stringify({ ready: true }));
        clock = 10 * 60_000;
        replies.push(onLine(JSON.stringify({ report: drive, ms: 1 })));
      },
    );
    const result = await runEmbeddedLessonTests('user:1', 'embedded', 'blink', '');
    now.mockRestore();
    expect(replies).toEqual(['stop']);
    expect(result.cases[1]).toEqual({ index: 1, visible: false, passed: false, error: 'timeout' });
  });

  it('fails the run, not the student, when the runner breaks', async () => {
    stubRunner({ error: 'Hex line 1: wrong checksum' });
    await expect(runEmbeddedLessonTests('user:1', 'embedded', 'blink', '')).rejects.toMatchObject({
      statusCode: 500,
    });
    expect(mockDestroy).toHaveBeenCalledWith('user:1', 'container-1');
  });

  it('refuses a second run and a lesson without tests', async () => {
    mockIsRunning.mockReturnValueOnce(true);
    await expect(runEmbeddedLessonTests('user:1', 'embedded', 'blink', '')).rejects.toMatchObject({
      statusCode: 409,
    });
    mockSpecFile.mockReturnValueOnce(null);
    await expect(runEmbeddedLessonTests('user:1', 'embedded', 'nope', '')).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  it('is where Run Tests sends an embedded lesson', async () => {
    stubRunner({ ready: true });
    const { signal } = new AbortController();
    const result = await runLessonTests(
      'user:1',
      'embedded',
      'blink',
      '',
      'en',
      undefined,
      undefined,
      null,
      signal,
    );
    expect(result.status).toBe('passed');
    expect(mockAcquire).toHaveBeenCalledWith('user:1', 'embedded', undefined, signal);
    expect(mockAcquireSlot).toHaveBeenCalledWith({ onWait: expect.any(Function), signal });
  });
});
