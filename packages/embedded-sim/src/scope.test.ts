import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { LiveRun, type Frame } from './live.js';
import { parseScenario } from './scenario.js';
import {
  PRE_TRIGGER,
  SCOPE_EDGES_MAX,
  ScopeTrace,
  readingsOf,
  sweep,
  type ScopeSetup,
  type Sweep,
} from './scope.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

/** A trace with these edges, cycle and level pairs */
function traceOf(edges: [number, 0 | 1][], capacity?: number): ScopeTrace {
  const trace = new ScopeTrace(capacity);
  for (const [cycle, level] of edges) trace.push(cycle, level);
  return trace;
}

/** A square wave on a pin from `from`: high for `high` cycles of every `period`, `count` times */
function square(from: number, period: number, high: number, count: number): [number, 0 | 1][] {
  const edges: [number, 0 | 1][] = [];
  for (let k = 0; k < count; k++) {
    edges.push([from + k * period, 1], [from + k * period + high, 0]);
  }
  return edges;
}

const setup = (change: Partial<ScopeSetup>): ScopeSetup => ({
  pins: [PIN.MOTOR_SPEED_LEFT],
  trigger: { pin: PIN.MOTOR_SPEED_LEFT, edge: 'rise' },
  span: 0.005,
  readings: [],
  ...change,
});

describe('ScopeTrace', () => {
  it('gives what the pin did between two cycles, low before its first edge', () => {
    const trace = traceOf([
      [100, 1],
      [150, 0],
      [300, 1],
    ]);
    expect(trace.segments(0, 400)).toEqual([
      { from: 0, to: 100, level: 0 },
      { from: 100, to: 150, level: 1 },
      { from: 150, to: 300, level: 0 },
      { from: 300, to: 400, level: 1 },
    ]);
    expect(trace.segments(120, 200)).toEqual([
      { from: 120, to: 150, level: 1 },
      { from: 150, to: 200, level: 0 },
    ]);
  });

  it('keeps only its newest edges, and knows nothing from before the oldest it dropped', () => {
    const trace = traceOf(square(1000, 100, 30, 10), 4);
    // 20 edges in, 4 kept: the last two periods' rises and falls
    expect(trace.edges()).toEqual([1800, 1, 1830, 0, 1900, 1, 1930, 0]);
    expect(trace.first).toEqual({ cycle: 1730, level: 0 });
    expect(trace.segments(0, 1850)).toEqual([
      { from: 1730, to: 1800, level: 0 },
      { from: 1800, to: 1830, level: 1 },
      { from: 1830, to: 1850, level: 0 },
    ]);
    expect(trace.edges(2)).toEqual([1900, 1, 1930, 0]);
  });

  it('finds the last rise or fall at or before a cycle', () => {
    const trace = traceOf(square(0, 100, 30, 3));
    expect(trace.lastEdge('rise', 250)).toBe(200);
    expect(trace.lastEdge('rise', 199)).toBe(100);
    expect(trace.lastEdge('fall', 250)).toBe(230);
    expect(trace.lastEdge('fall', 229)).toBe(130);
    expect(trace.lastEdge('rise', -1)).toBeNull();
  });
});

describe('sweep', () => {
  // A PWM of 1 ms at 25%, from 0 for 20 ms
  const period = CLOCK_HZ / 1000;
  const traces = new Map([[PIN.MOTOR_SPEED_LEFT, traceOf(square(0, period, period / 4, 20))]]);

  it('holds still on the last trigger whose whole picture has played', () => {
    const width = 0.005 * CLOCK_HZ;
    const now = 12.5 * period;
    const picture = sweep(setup({}), traces, 0.005, now)!;
    // The picture needs 90% of its width after the trigger: rises up to 8 ms in fit
    expect(picture.trigger).toBe(8 * period);
    expect(picture.from).toBe(8 * period - width * PRE_TRIGGER);
    expect(picture.to).toBe(picture.from + width);
    // A frame later, still before the next rise fits, the same picture
    expect(sweep(setup({}), traces, 0.005, now + period / 4)!.trigger).toBe(8 * period);
  });

  it('waits for a trigger whose picture has played, and rolls with the run without a trigger', () => {
    expect(sweep(setup({}), traces, 0.005, period)).toBeNull();
    const rolling = sweep(setup({ trigger: null }), traces, 0.005, 12 * period)!;
    expect(rolling).toMatchObject({ from: 7 * period, to: 12 * period, trigger: null });
  });

  it('rolls when the width is wider than the edges kept, all its triggers too new', () => {
    // 20 ms of PWM kept as its newest 16 edges: the last 8 ms
    const kept = new Map([[PIN.MOTOR_SPEED_LEFT, traceOf(square(0, period, period / 4, 20), 16)]]);
    const now = 20 * period;
    const picture = sweep(setup({}), kept, 0.01, now)!;
    expect(picture).toMatchObject({ from: 10 * period, to: now, trigger: null });
    // Nothing is known before the last edge dropped, the fall at 11.25 ms; the rest is the PWM
    expect(picture.lines[0].segments[0]).toEqual({
      from: 11.25 * period,
      to: 12 * period,
      level: 0,
    });
    expect(
      readingsOf(setup({ readings: [{ kind: 'duty', pin: PIN.MOTOR_SPEED_LEFT }] }), picture)[0]
        .value,
    ).toBeCloseTo(0.25, 6);
  });

  it('draws nothing past the run, before a run has filled the width', () => {
    const picture = sweep(setup({ trigger: null }), traces, 0.005, 2 * period)!;
    expect(picture.from).toBe(0);
    expect(picture.lines[0].segments.at(-1)!.to).toBe(2 * period);
  });
});

/** A picture of one pin with these segments' edges, from `from` to `to` */
function picture(pin: number, edges: [number, 0 | 1][], from: number, to: number): Sweep {
  return { from, to, trigger: null, lines: [{ pin, segments: traceOf(edges).segments(from, to) }] };
}

describe('readingsOf', () => {
  const pin = PIN.MOTOR_SPEED_LEFT;
  const ask = (kind: ScopeSetup['readings'][number]['kind']) =>
    setup({ readings: [{ kind, pin }] });

  it('reads the duty over the whole periods in the picture', () => {
    const p = picture(pin, square(0, 1000, 784, 10), 500, 8700);
    expect(readingsOf(ask('duty'), p)[0].value).toBeCloseTo(0.784, 6);
  });

  it('reads a pin held at a level as 0% or 100%, and one edge as nothing yet', () => {
    expect(readingsOf(ask('duty'), picture(pin, [], 0, 1000))[0].value).toBe(0);
    expect(readingsOf(ask('duty'), picture(pin, [[0, 1]], 10, 1000))[0].value).toBe(1);
    expect(readingsOf(ask('duty'), picture(pin, [[500, 1]], 0, 1000))[0].value).toBeNull();
  });

  it("reads a blink's period from its last two rises, in seconds", () => {
    const p = picture(pin, square(0, CLOCK_HZ / 2, CLOCK_HZ / 4, 4), 0, 2 * CLOCK_HZ);
    expect(readingsOf(ask('period'), p)[0].value).toBe(0.5);
  });

  it('reads the last whole pulse, not one the picture cuts', () => {
    // A pulse of 100 cycles, then one cut by the picture's end
    const p = picture(
      pin,
      [
        [1000, 1],
        [1100, 0],
        [5000, 1],
      ],
      0,
      6000,
    );
    expect(readingsOf(ask('pulse'), p)[0].value).toBe(100 / CLOCK_HZ);
  });

  it('reads an echo as centimetres, and the 38 ms one as nothing in range', () => {
    const echo = (us: number) =>
      readingsOf(
        ask('distance'),
        picture(
          pin,
          [
            [1000, 1],
            [1000 + (us * CLOCK_HZ) / 1e6, 0],
          ],
          0,
          CLOCK_HZ / 10,
        ),
      )[0];
    expect(echo(58 * 120).value).toBeCloseTo(120, 6);
    expect(echo(38_000)).toMatchObject({ value: null, seconds: 0.038 });
  });
});

/** Frames of 16 ms until `seconds` of the run have played, the traces filled from them as the page does */
function playScope(run: LiveRun, seconds: number, pins: number[]) {
  const traces = new Map(pins.map((pin) => [pin, new ScopeTrace()]));
  let last: Frame | null = null;
  while (!run.done && (last?.seconds ?? 0) < seconds) {
    last = run.play(16, 1000, () => 0);
    for (const chunk of last.scope!.pins) {
      const trace = traces.get(chunk.pin)!;
      if (chunk.restart) trace.restart(chunk.restart.cycle, chunk.restart.level);
      for (let i = 0; i < chunk.edges.length; i += 2) {
        trace.push(chunk.edges[i], chunk.edges[i + 1] as 0 | 1);
      }
    }
  }
  return { traces, now: last!.scope!.cycle };
}

describe('the scope on a real run', () => {
  it("shows analogWrite(5, 200)'s duty, held on its rise", () => {
    const scope = setup({ readings: [{ kind: 'duty', pin: PIN.MOTOR_SPEED_LEFT }] });
    const run = new LiveRun(
      sketch('drive'),
      parseScenario({ seconds: 5, devices: ['motors', 'led'], scope }),
    );
    const { traces, now } = playScope(run, 0.5, scope.pins);
    const picture = sweep(scope, traces, scope.span, now)!;
    const first = picture.lines[0].segments.find((s) => s.from === picture.trigger)!;
    expect(first.level).toBe(1);
    // Timer 0's PWM: high 201 of every 256 counts of 64 cycles
    expect(readingsOf(scope, picture)[0].value).toBeCloseTo(201 / 256, 2);
  });

  it('holds on the last TRIG pulse and reads the echo after it as the distance to the rock', () => {
    const scope: ScopeSetup = {
      pins: [PIN.DISTANCE_TRIG, PIN.DISTANCE_ECHO],
      trigger: { pin: PIN.DISTANCE_TRIG, edge: 'rise' },
      span: 0.02,
      readings: [{ kind: 'distance', pin: PIN.DISTANCE_ECHO }],
    };
    const run = new LiveRun(
      sketch('ping'),
      parseScenario({
        seconds: 5,
        devices: ['distanceSensor'],
        rocks: [{ x: 0, z: 1.5, r: 0.3 }],
        scope,
      }),
    );
    const { traces, now } = playScope(run, 1, scope.pins);
    const picture = sweep(scope, traces, scope.span, now)!;
    expect(traces.get(PIN.DISTANCE_TRIG)!.lastEdge('rise', now)).toBeGreaterThanOrEqual(
      picture.trigger!,
    );
    const [reading] = readingsOf(scope, picture);
    // The rock's near side: 1.5 m less its radius and the sensor's place at the front
    const frontToRock = 1.5 - 0.3 - run.frame().ping!.from.z;
    expect(reading.value! / 100).toBeCloseTo(frontToRock, 1);
  });

  it('starts the page over when a frame holds more edges than the scope keeps', () => {
    const scope = setup({ pins: [11], trigger: null, span: 0.0001 });
    const run = new LiveRun(sketch('toggle'), parseScenario({ seconds: 1, scope }));
    const chunk = run.play(16, 1000, () => 0).scope!.pins[0];
    expect(chunk.edges.length).toBe(2 * SCOPE_EDGES_MAX);
    expect(chunk.restart!.cycle).toBeLessThan(chunk.edges[0]);
    const { traces, now } = playScope(run, 0.05, [11]);
    // The newest 100 µs are all there, toggling every few cycles
    const segments = sweep(scope, traces, scope.span, now)!.lines[0].segments;
    expect(segments[0].from).toBe(now - 0.0001 * CLOCK_HZ);
    expect(segments.length).toBeGreaterThan(200);
  });
});

describe('a scope on a pin high from the start', () => {
  it("draws the light sensor's pin high, though it never changed", () => {
    const scope = setup({
      pins: [PIN.LIGHT],
      trigger: null,
      span: 0.01,
      readings: [{ kind: 'duty', pin: PIN.LIGHT }],
    });
    const run = new LiveRun(
      sketch('drive'),
      parseScenario({ seconds: 1, devices: ['lightSensor'], light: 60, scope }),
    );
    const { traces, now } = playScope(run, 0.1, scope.pins);
    const picture = sweep(scope, traces, scope.span, now)!;
    expect(picture.lines[0].segments).toEqual([{ from: picture.from, to: now, level: 1 }]);
    expect(readingsOf(scope, picture)[0].value).toBe(1);
  });
});

describe('a run without a scope', () => {
  it('sends no edges', () => {
    const run = new LiveRun(sketch('drive'), parseScenario({ seconds: 1, devices: ['motors'] }));
    expect(run.play(16, 1000, () => 0).scope).toBeNull();
  });
});
