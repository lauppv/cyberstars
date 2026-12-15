import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { parseScenario, type Scenario } from '@cyberstars/embedded-sim/scenario';
import { CLOCK_HZ } from '@cyberstars/embedded-sim/wiring';
import { LiveRunner, type RunWorker } from './liveRun';
import { RoverPanel } from './RoverPanel';
import { ScopePanel } from './ScopePanel';

function frame(scope: Frame['scope'], done = false): Frame {
  return {
    seconds: (scope?.cycle ?? 0) / CLOCK_HZ,
    levels: new Array(20).fill(0),
    duty: new Array(20).fill(0),
    outputs: new Array(20).fill(false),
    floating: new Array(20).fill(false),
    analog: {},
    line: null,
    gyro: null,
    battery: null,
    asleep: null,
    pressed: false,
    ping: null,
    serial: '',
    scope,
    rover: {
      x: 0,
      z: 0,
      heading: 0,
      left: 0,
      right: 0,
      crashed: false,
      crashedInto: null,
      bumping: false,
      tipped: false,
      y: 0,
      pitch: 0,
      roll: 0,
    },
    pace: 1,
    done,
  };
}

/** A square wave's edges from `from`: high `high` cycles of every `period`, `count` times */
function square(from: number, period: number, high: number, count: number): number[] {
  const edges: number[] = [];
  for (let k = 0; k < count; k++) edges.push(from + k * period, 1, from + k * period + high, 0);
  return edges;
}

async function started(scenario: Scenario) {
  let worker: RunWorker | null = null;
  const runner = new LiveRunner({
    build: async () => ({ hex: ':00' }),
    createWorker: () => (worker = { postMessage: () => {}, onmessage: null, terminate: () => {} }),
  });
  const send = (f: Frame) =>
    act(() => worker!.onmessage!({ data: { type: 'frame', frame: f } } as MessageEvent));
  return { runner, send, start: () => act(() => runner.run('x', scenario)) };
}

let ctx: { clearRect: ReturnType<typeof vi.fn>; [name: string]: unknown };
beforeEach(() => {
  ctx = {
    setTransform: vi.fn(),
    clearRect: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    stroke: vi.fn(),
  };
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D,
  );
});
afterEach(() => vi.restoreAllMocks());

const PERIOD = CLOCK_HZ / 1000;

describe('ScopePanel', () => {
  const pwm = parseScenario({
    seconds: 5,
    devices: ['motors'],
    scope: {
      pins: [5],
      trigger: { pin: 5 },
      span: 0.005,
      readings: [{ kind: 'duty', pin: 5 }],
    },
  });

  it('shows the PWM’s duty, and the new one when the code changes it', async () => {
    const { runner, send, start } = await started(pwm);
    render(<ScopePanel runner={runner} setup={pwm.scope!} />);
    expect(screen.getByText('Press Run to see the signals.')).toBeInTheDocument();
    expect(screen.getByText('5 SPEED: not enough of the signal yet')).toBeInTheDocument();
    await start();
    send(
      frame({ cycle: 20 * PERIOD, pins: [{ pin: 5, edges: square(0, PERIOD, PERIOD / 4, 20) }] }),
    );
    expect(screen.getByText('5 SPEED is HIGH 25% of the time')).toBeInTheDocument();
    send(
      frame({
        cycle: 40 * PERIOD,
        pins: [{ pin: 5, edges: square(20 * PERIOD, PERIOD, (PERIOD * 3) / 4, 20) }],
      }),
    );
    expect(screen.getByText('5 SPEED is HIGH 75% of the time')).toBeInTheDocument();
  });

  it('waits for its trigger, then holds on it without drawing again', async () => {
    const { runner, send, start } = await started(pwm);
    render(<ScopePanel runner={runner} setup={pwm.scope!} />);
    await start();
    send(frame({ cycle: 1000, pins: [{ pin: 5, edges: [] }] }));
    expect(screen.getByText('Waiting for 5 SPEED to go HIGH')).toBeInTheDocument();
    act(() => runner.stop());
    expect(screen.queryByText(/Waiting/)).toBeNull();
    await start();
    send(frame({ cycle: 1000, pins: [{ pin: 5, edges: [] }] }));
    // One rise, then the line held low long enough for its whole picture to play
    send(frame({ cycle: 10 * PERIOD, pins: [{ pin: 5, edges: [PERIOD, 1, PERIOD + 100, 0] }] }));
    expect(screen.queryByText(/Waiting/)).toBeNull();
    const draws = ctx.clearRect.mock.calls.length;
    send(frame({ cycle: 11 * PERIOD, pins: [{ pin: 5, edges: [] }] }));
    send(frame({ cycle: 12 * PERIOD, pins: [{ pin: 5, edges: [] }] }));
    expect(ctx.clearRect.mock.calls.length).toBe(draws);
  });

  it('draws nothing more once the run is stopped', async () => {
    const rolling = parseScenario({ seconds: 5, scope: { pins: [13], span: 1 } });
    const { runner, send, start } = await started(rolling);
    render(<ScopePanel runner={runner} setup={rolling.scope!} />);
    await start();
    send(frame({ cycle: PERIOD, pins: [{ pin: 13, edges: [100, 1] }] }));
    send(frame({ cycle: 2 * PERIOD, pins: [{ pin: 13, edges: [] }] }));
    act(() => runner.stop());
    const draws = ctx.clearRect.mock.calls.length;
    expect(draws).toBeGreaterThan(0);
    // Nothing comes after a stop: only a change of width draws again
    act(() => runner.setHidden(true));
    expect(ctx.clearRect.mock.calls.length).toBe(draws);
    fireEvent.click(screen.getByRole('button', { name: 'Show less time' }));
    expect(ctx.clearRect.mock.calls.length).toBe(draws + 1);
    expect(screen.getByText('500 ms wide')).toBeInTheDocument();
  });

  it('reads the echo after the last TRIG pulse as the distance it stands for', async () => {
    const sonar = parseScenario({
      seconds: 5,
      devices: ['distanceSensor'],
      scope: {
        pins: [9, 10],
        trigger: { pin: 9 },
        span: 0.05,
        readings: [{ kind: 'distance', pin: 10 }],
      },
    });
    const { runner, send, start } = await started(sonar);
    render(<ScopePanel runner={runner} setup={sonar.scope!} />);
    await start();
    const trig = 1000;
    const echo = trig + 160 + 0.00025 * CLOCK_HZ;
    send(
      frame({
        cycle: CLOCK_HZ / 10,
        pins: [
          { pin: 9, edges: [trig, 1, trig + 160, 0] },
          { pin: 10, edges: [echo, 1, echo + 0.00696 * CLOCK_HZ, 0] },
        ],
      }),
    );
    expect(
      screen.getByText('The echo on 10 ECHO lasted 6.96 ms: the rock is 120 cm away'),
    ).toBeInTheDocument();
  });

  it('shows the time width in the page’s steps, from the lesson’s', async () => {
    const { runner } = await started(pwm);
    render(<ScopePanel runner={runner} setup={pwm.scope!} />);
    expect(screen.getByText('5 ms wide')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Show more time' }));
    expect(screen.getByText('10 ms wide')).toBeInTheDocument();
  });
});

describe('RoverPanel and the scope', () => {
  it('shows no scope for a lesson whose world names none', async () => {
    const { runner } = await started(parseScenario({ seconds: 5, devices: ['led'] }));
    const { container } = render(
      <RoverPanel runner={runner} scenario={parseScenario({ seconds: 5, devices: ['led'] })} />,
    );
    expect(container.querySelector('[data-scope]')).toBeNull();
    const scoped = parseScenario({ seconds: 5, devices: ['led'], scope: { pins: [13], span: 1 } });
    const again = render(<RoverPanel runner={runner} scenario={scoped} />);
    expect(again.container.querySelector('[data-scope]')).not.toBeNull();
  });

  it('starts another lesson’s scope on its own width', async () => {
    const first = parseScenario({ seconds: 5, scope: { pins: [13], span: 1 } });
    const { runner } = await started(first);
    const { rerender } = render(<RoverPanel runner={runner} scenario={first} />);
    fireEvent.click(screen.getByRole('button', { name: 'Show more time' }));
    expect(screen.getByText('2 s wide')).toBeInTheDocument();
    rerender(
      <RoverPanel
        runner={runner}
        scenario={parseScenario({ seconds: 5, scope: { pins: [5], span: 0.005 } })}
      />,
    );
    expect(screen.getByText('5 ms wide')).toBeInTheDocument();
  });
});
