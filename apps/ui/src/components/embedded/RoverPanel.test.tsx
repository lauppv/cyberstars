import { describe, it, expect } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import { LiveRunner, type RunWorker, type ToWorker } from './liveRun';
import { RoverPanel } from './RoverPanel';

function frame(change: Partial<Frame> = {}): Frame {
  return {
    seconds: 0,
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
    scope: null,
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
    done: false,
    ...change,
  };
}

function setup() {
  let worker: RunWorker | null = null;
  const sent: ToWorker[] = [];
  const runner = new LiveRunner({
    build: async () => ({ hex: ':00' }),
    createWorker: () =>
      (worker = { postMessage: (m) => sent.push(m), onmessage: null, terminate: () => {} }),
  });
  const send = (f: Frame) =>
    act(() => worker!.onmessage!({ data: { type: 'frame', frame: f } } as MessageEvent));
  return { runner, send, sent };
}

describe('RoverPanel', () => {
  it('shows the rover on a lesson with only an LED, its board under it', () => {
    const { runner } = setup();
    const { container } = render(
      <RoverPanel runner={runner} scenario={parseScenario({ seconds: 5, devices: ['led'] })} />,
    );
    expect(screen.getByText('Press Run to start the board.')).toBeInTheDocument();
    expect(container.querySelector('[data-live-board]')).not.toBeNull();
    // jsdom has no WebGL, so the map stands in for the scene
    expect(container.querySelector('[data-rover-map]')).not.toBeNull();
  });

  it('says the battery’s charge and draw, and when the chip sleeps', async () => {
    const { runner, send } = setup();
    const scenario = parseScenario({ seconds: 20, power: { capacity: 0.04 } });
    const { container } = render(<RoverPanel runner={runner} scenario={scenario} />);
    await act(() => runner.run('x', scenario));
    send(
      frame({
        asleep: 'deep',
        battery: { charge: 0.981, drawing: { chip: 0.01, motors: 0, led: 0, sensors: 0 } },
      }),
    );
    // Rounded down, as the judge says it
    expect(container.querySelector('[data-battery]')).toHaveTextContent('Battery 98% · 0.01 mA');
    expect(container.querySelector('[data-asleep="deep"]')).toHaveTextContent(
      'The chip is in deep sleep',
    );
    send(frame({ asleep: 'light' }));
    expect(container.querySelector('[data-asleep="light"]')).toHaveTextContent(
      'The chip is in light sleep',
    );
    send(
      frame({ battery: { charge: 0.5, drawing: { chip: 15, motors: 400, led: 0, sensors: 3 } } }),
    );
    expect(container.querySelector('[data-battery]')).toHaveTextContent('Battery 50% · 418 mA');
    expect(container.querySelector('[data-asleep]')).toBeNull();
    // It ends the run when it runs empty, well before the 20 s
    send(
      frame({
        seconds: 9.63,
        done: true,
        battery: { charge: 0, drawing: { chip: 15, motors: 400, led: 0, sensors: 3 } },
      }),
    );
    expect(container.querySelector('[data-run-status="done"]')).toHaveTextContent(
      'The battery ran empty at 9.6 s.',
    );
    expect(container.querySelector('[data-battery]')).toHaveTextContent('Battery 0% · 0 mA');
  });

  it('follows the run: its time, slow motion, the rover on the map and a crash', async () => {
    const { runner, send } = setup();
    const scenario = parseScenario({
      seconds: 10,
      devices: ['motors'],
      rocks: [
        { x: 0, z: 3, r: 0.5 },
        { x: 40, z: 40, r: 1 },
      ],
    });
    const { container } = render(<RoverPanel runner={runner} scenario={scenario} />);
    expect(container.querySelectorAll('[data-rock]')).toHaveLength(1);
    await act(() => runner.run('x', scenario));

    send(
      frame({
        seconds: 1.26,
        rover: {
          x: 0,
          z: 1.2,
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
      }),
    );
    expect(screen.getByText('1.3 s of 10.0 s')).toBeInTheDocument();
    expect(container.querySelector('[data-rover]')).toHaveAttribute(
      'transform',
      'translate(0 -1.2) rotate(0)',
    );

    // A second of frames below real time
    for (let i = 0; i < 60; i++) send(frame({ seconds: 1.4, pace: 0.5 }));
    expect(screen.getByText(/Slow motion/)).toBeInTheDocument();

    send(
      frame({
        seconds: 2,
        rover: {
          x: 0,
          z: 2.05,
          heading: 0,
          left: 0,
          right: 0,
          crashed: true,
          crashedInto: 0,
          bumping: false,
          tipped: false,
          y: 0,
          pitch: 0,
          roll: 0,
        },
      }),
    );
    expect(screen.getByRole('status')).toHaveTextContent('It hit the rock at x 0.0 m, z 3.0 m');
    // One frame that keeps up doesn't hide it: it waits, so it doesn't blink
    expect(screen.getByText(/Slow motion/)).toBeInTheDocument();

    act(() => runner.stop());
    expect(screen.getByText('Stopped at 2.0 s')).toBeInTheDocument();
    expect(screen.queryByText(/Slow motion/)).not.toBeInTheDocument();
  });

  it('shows the hills and the line on the map, and a rover that tipped over', async () => {
    const { runner, send } = setup();
    const scenario = parseScenario({
      seconds: 10,
      devices: ['motors'],
      hills: [
        { x: 2, z: 3, r: 4, height: 2 },
        { x: -3, z: 0, r: 2, height: -1 },
      ],
      line: { width: 0.05, parts: [{ straight: 2 }, { turn: 90, radius: 1 }] },
    });
    const { container } = render(<RoverPanel runner={runner} scenario={scenario} />);
    const hills = container.querySelectorAll('[data-hill]');
    expect(hills).toHaveLength(2);
    expect(hills[0]).toHaveAttribute('fill', '#ffffff');
    expect(hills[1]).toHaveAttribute('fill', '#000000');
    const line = container.querySelector('[data-line]')!;
    expect(line).toHaveAttribute('stroke-width', '0.05');
    expect(line.getAttribute('points')!.startsWith('0,0 0,-0.05')).toBe(true);
    await act(() => runner.run('x', scenario));
    send(frame({ rover: { ...frame().rover, tipped: true } }));
    expect(screen.getByRole('status')).toHaveTextContent('It tipped over');
  });

  it('lets the board’s button be pressed only while the run goes', async () => {
    const { runner, sent } = setup();
    render(
      <RoverPanel runner={runner} scenario={parseScenario({ seconds: 5, devices: ['button'] })} />,
    );
    const button = screen.getByRole('button', { name: 'Press the button' });
    expect(button).toBeDisabled();
    await act(() => runner.run('x', parseScenario({ seconds: 5, devices: ['button'] })));
    expect(button).toBeEnabled();
    fireEvent.keyDown(button, { key: 'Enter' });
    expect(sent.at(-1)).toEqual({ type: 'press', down: true });
    act(() => runner.stop());
    expect(button).toBeDisabled();
  });
});
