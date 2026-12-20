import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, render, screen, waitFor } from '@testing-library/react';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import { LiveRunner, type RunWorker } from './liveRun';
import { RoverView } from './RoverView';

const h = vi.hoisted(() => ({
  loadThree: vi.fn(),
  createRoverScene: vi.fn(),
}));
vi.mock('../../pages/laniakea/scene/loadThree', () => ({ loadThree: h.loadThree }));
vi.mock('./scene/roverScene', () => ({ createRoverScene: h.createRoverScene }));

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
  const runner = new LiveRunner({
    build: async () => ({ hex: ':00' }),
    createWorker: () => (worker = { postMessage: () => {}, onmessage: null, terminate: () => {} }),
  });
  const send = (f: Frame) =>
    act(() => worker!.onmessage!({ data: { type: 'frame', frame: f } } as MessageEvent));
  return { runner, send };
}

const scenario = parseScenario({
  seconds: 10,
  devices: ['motors'],
  rocks: [{ x: 0, z: 3, r: 0.5 }],
});

describe('RoverView', () => {
  describe('without WebGL', () => {
    it('shows the map, which follows the run, and never loads three.js', async () => {
      const { runner, send } = setup();
      const { container } = render(<RoverView runner={runner} scenario={scenario} />);
      expect(container.querySelector('[data-rover-map]')).not.toBeNull();
      await act(() => runner.run('x', scenario));
      send(frame({ rover: { ...frame().rover, z: 1.5 } }));
      expect(screen.getByRole('img')).toHaveAccessibleName(
        'The rover seen from above, at x 0.0 m, z 1.5 m',
      );
      expect(h.loadThree).not.toHaveBeenCalled();
    });
  });

  describe('with WebGL', () => {
    const scene = { show: vi.fn(), resetCamera: vi.fn(), dispose: vi.fn() };

    beforeEach(() => {
      vi.stubGlobal('WebGLRenderingContext', function WebGLRenderingContext() {});
      h.loadThree.mockReset().mockResolvedValue({});
      h.createRoverScene.mockReset().mockReturnValue(scene);
      scene.show.mockReset();
      scene.resetCamera.mockReset();
      scene.dispose.mockReset();
    });
    afterEach(() => vi.unstubAllGlobals());

    it('draws each frame and its path in the scene, and puts the camera back on Run', async () => {
      const { runner, send } = setup();
      const { container, unmount } = render(<RoverView runner={runner} scenario={scenario} />);
      await waitFor(() =>
        expect(container.querySelector('[data-rover-scene="ready"]')).not.toBeNull(),
      );
      expect(container.querySelector('[data-rover-map]')).toBeNull();
      expect(h.createRoverScene.mock.calls[0][2]).toBe(scenario);
      expect(scene.show).toHaveBeenLastCalledWith(null, []);

      await act(() => runner.run('x', scenario));
      expect(scene.resetCamera).toHaveBeenCalledTimes(1);
      const moved = frame({ seconds: 1, rover: { ...frame().rover, z: 0.5 } });
      send(moved);
      expect(scene.show).toHaveBeenLastCalledWith(moved, [{ x: 0, z: 0.5 }]);

      unmount();
      expect(scene.dispose).toHaveBeenCalled();
    });

    it('says which rock it hit, over the scene beside the words it is given', async () => {
      const { runner, send } = setup();
      const { container } = render(
        <RoverView runner={runner} scenario={scenario} hud={<p>Where the run stands</p>} />,
      );
      const hud = container.querySelector('[data-rover-hud]')!;
      expect(hud).toHaveTextContent('Where the run stands');
      expect(screen.queryByRole('status')).toBeNull();
      await act(() => runner.run('x', scenario));
      send(
        frame({
          rover: { ...frame().rover, z: 2.05, crashed: true, crashedInto: 0, bumping: false },
        }),
      );
      expect(hud).toContainElement(screen.getByRole('status'));
      expect(screen.getByRole('status')).toHaveTextContent('It hit the rock at x 0.0 m, z 3.0 m');
    });

    it('reads out the end of the run and an empty battery, which only the run line shows', async () => {
      const { runner, send } = setup();
      render(<RoverView runner={runner} scenario={scenario} />);
      await act(() => runner.run('x', scenario));
      const drawing = { chip: 0, motors: 0, led: 0, sensors: 0 };
      send(frame({ seconds: 4.2, done: true, battery: { charge: 0, drawing } }));
      expect(screen.getByRole('status')).toHaveTextContent('The battery ran empty');
      expect(screen.getByRole('status')).toHaveClass('sr-only');
    });

    it('draws no box over the rover when it has nothing to say', () => {
      const { runner } = setup();
      const { container } = render(<RoverView runner={runner} scenario={scenario} />);
      expect(container.querySelector('[data-rover-hud]')).toBeNull();
    });

    it('reads out a run that went its whole time', async () => {
      const { runner, send } = setup();
      render(<RoverView runner={runner} scenario={scenario} />);
      await act(() => runner.run('x', scenario));
      send(frame({ seconds: 10, done: true }));
      expect(screen.getByRole('status')).toHaveTextContent('The run is over');
    });

    it('says where it tipped over', async () => {
      const { runner, send } = setup();
      render(<RoverView runner={runner} scenario={scenario} />);
      await act(() => runner.run('x', scenario));
      send(frame({ rover: { ...frame().rover, x: 1.04, z: 3.96, tipped: true, roll: -31 } }));
      expect(screen.getByRole('status')).toHaveTextContent('It tipped over at x 1.0 m, z 4.0 m');
    });

    it('falls back to the map when three.js fails to load or the scene to start', async () => {
      h.loadThree.mockRejectedValue(new Error('offline'));
      const first = render(<RoverView runner={setup().runner} scenario={scenario} />);
      await waitFor(() => expect(first.container.querySelector('[data-rover-map]')).not.toBeNull());
      first.unmount();

      h.loadThree.mockResolvedValue({});
      h.createRoverScene.mockImplementation(() => {
        throw new Error('Error creating WebGL context.');
      });
      const second = render(<RoverView runner={setup().runner} scenario={scenario} />);
      await waitFor(() =>
        expect(second.container.querySelector('[data-rover-map]')).not.toBeNull(),
      );
    });

    it('falls back to the map when the GPU drops the scene', async () => {
      const { container } = render(<RoverView runner={setup().runner} scenario={scenario} />);
      await waitFor(() => expect(h.createRoverScene).toHaveBeenCalled());
      const { onLost } = h.createRoverScene.mock.calls[0][3];
      act(() => onLost());
      expect(container.querySelector('[data-rover-map]')).not.toBeNull();
      expect(scene.dispose).toHaveBeenCalled();
    });
  });
});
