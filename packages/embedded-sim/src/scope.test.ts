import { describe, it, expect } from 'vitest';
import {
  PRE_TRIGGER,
  ScopeTrace,
  readingsOf,
  sweep,
  type ScopeSetup,
  type Sweep,
} from './scope.js';
import { CLOCK_HZ, PIN } from './wiring.js';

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
