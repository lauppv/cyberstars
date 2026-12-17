import { describe, it, expect, vi } from 'vitest';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import type { BuildResult } from '@cyberstars/shared/embeddedBuild';
import {
  LiveRunner,
  PATH_KEEP,
  SERIAL_KEEP,
  roverRunOf,
  runOutputOf,
  type RunWorker,
  type ToWorker,
} from './liveRun';

const scenario = parseScenario({ seconds: 5, devices: ['led'] });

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

class FakeWorker implements RunWorker {
  sent: ToWorker[] = [];
  terminated = false;
  onmessage: RunWorker['onmessage'] = null;
  postMessage(message: ToWorker) {
    this.sent.push(message);
  }
  terminate() {
    this.terminated = true;
  }
  send(f: Frame) {
    this.onmessage?.({ data: { type: 'frame', frame: f } } as MessageEvent);
  }
}

function setup(build: (code: string) => Promise<BuildResult> = async () => ({ hex: ':00' })) {
  const workers: FakeWorker[] = [];
  const runner = new LiveRunner({
    build,
    createWorker: () => {
      const worker = new FakeWorker();
      workers.push(worker);
      return worker;
    },
  });
  return { runner, workers };
}

describe('LiveRunner', () => {
  it('builds the sketch, starts it in the lesson’s world and shows its frames', async () => {
    const build = vi.fn(async () => ({ hex: ':00000001FF' }));
    const { runner, workers } = setup(build);
    const seen: string[] = [];
    runner.subscribe(() => seen.push(runner.getState().status));
    await runner.run('void setup() {}', scenario);
    expect(build).toHaveBeenCalledWith('void setup() {}', expect.any(Function));
    expect(seen.slice(0, 2)).toEqual(['building', 'running']);
    expect(workers[0].sent).toEqual([{ type: 'start', hex: ':00000001FF', scenario }]);

    const levels = new Array(20).fill(0);
    levels[13] = 1;
    workers[0].send(frame({ seconds: 0.5, levels, serial: 'on\n' }));
    workers[0].send(frame({ seconds: 1, serial: 'off\n', done: true }));
    const state = runner.getState();
    expect(state.frame?.seconds).toBe(1);
    expect(state.serial).toBe('on\noff\n');
    expect(state.status).toBe('done');
    expect(workers[0].terminated).toBe(true);
  });

  it('shows slow motion only while the pace stays low, not for one slow frame', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    const play = (from: number, to: number, pace: (seconds: number) => number) => {
      for (let tick = Math.round(from * 60); tick < Math.round(to * 60); tick++) {
        workers[0].send(frame({ seconds: tick / 60, pace: pace(tick / 60) }));
      }
    };
    // Every few frames one runs out of its budget: the average still keeps up
    play(0, 2, (seconds) => (Math.round(seconds * 60) % 8 === 0 ? 0.5 : 1));
    expect(runner.getState().slow).toBe(false);

    // Steadily below real time
    const seen: boolean[] = [];
    runner.subscribe(() => seen.push(runner.getState().slow));
    play(2, 4, () => 0.7);
    expect(runner.getState().slow).toBe(true);

    // It stays a while after the run keeps up again, without blinking
    play(4, 5, () => 1);
    expect(runner.getState().slow).toBe(true);
    play(5, 7, () => 1);
    expect(runner.getState().slow).toBe(false);
    let changes = 0;
    for (let i = 1; i < seen.length; i++) if (seen[i] !== seen[i - 1]) changes++;
    expect(changes).toBe(2);

    await runner.run('x', scenario);
    expect(runner.getState().slow).toBe(false);
  });

  it('shows the compiler’s errors and plays nothing when the sketch doesn’t build', async () => {
    const errors = [{ line: 2, message: "expected ';'" }];
    const { runner, workers } = setup(async () => ({ errors }));
    await runner.run('x', scenario);
    expect(runner.getState()).toMatchObject({ status: 'failed', errors });
    expect(workers).toHaveLength(0);
  });

  it('says why when the build couldn’t be asked for', async () => {
    const { runner } = setup(async () => {
      throw new Error('Too many runs, wait a minute');
    });
    await runner.run('x', scenario);
    expect(runner.getState()).toMatchObject({
      status: 'error',
      message: 'Too many runs, wait a minute',
    });
  });

  it('stops where it is, and a Run again starts clean', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    workers[0].send(
      frame({
        seconds: 2,
        serial: 'hello',
        rover: {
          x: 0,
          z: 1,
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
    runner.stop();
    expect(runner.getState()).toMatchObject({ status: 'stopped', serial: 'hello' });
    expect(workers[0].terminated).toBe(true);
    // A frame the old worker had on its way is dropped
    workers[0].send(frame({ seconds: 3 }));
    expect(runner.getState().frame?.seconds).toBe(2);

    const again = runner.run('x', scenario);
    expect(runner.getState()).toMatchObject({
      status: 'building',
      frame: null,
      serial: '',
      path: [],
    });
    await again;
    expect(workers).toHaveLength(2);
  });

  it('runs the last sketch again on a Try again', async () => {
    const build = vi.fn(async () => ({ hex: ':00' }));
    const { runner, workers } = setup(build);
    await runner.retry();
    expect(build).not.toHaveBeenCalled();
    await runner.run('blink', scenario);
    await runner.retry();
    const again = ['blink', expect.any(Function)];
    expect(build.mock.calls).toEqual([again, again]);
    expect(workers[1].sent[0]).toMatchObject({ type: 'start', scenario });
  });

  it('drops a build that comes back after Stop', async () => {
    let finish: (result: BuildResult) => void = () => {};
    const { runner, workers } = setup(() => new Promise((resolve) => (finish = resolve)));
    const run = runner.run('x', scenario);
    runner.stop();
    finish({ hex: ':00' });
    await run;
    expect(runner.getState().status).toBe('stopped');
    expect(workers).toHaveLength(0);
  });

  it('pauses while the tab is in the background', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    runner.setHidden(true);
    expect(runner.getState().status).toBe('paused');
    runner.setHidden(false);
    expect(runner.getState().status).toBe('running');
    expect(workers[0].sent.slice(1)).toEqual([
      { type: 'press', down: false },
      { type: 'pause' },
      { type: 'resume' },
    ]);

    // A run started while hidden waits for the tab to come back
    runner.setHidden(true);
    await runner.run('x', scenario);
    expect(workers[1].sent.at(-1)).toEqual({ type: 'pause' });
    expect(runner.getState().status).toBe('paused');
  });

  it('sends the run a line from the serial monitor while it runs, one a scenario could send', async () => {
    const { runner, workers } = setup();
    expect(runner.send('GO')).toBe(false);
    await runner.run('x', scenario);
    expect(runner.send('FORWARD 2')).toBe(true);
    expect(runner.send('é')).toBe(false);
    expect(runner.send('x'.repeat(65))).toBe(false);
    runner.stop();
    expect(runner.send('STOP')).toBe(false);
    expect(workers[0].sent.slice(1)).toEqual([{ type: 'send', text: 'FORWARD 2' }]);
  });

  it('hands the board’s button to the run while it runs, and only then', async () => {
    const { runner, workers } = setup();
    runner.press(true);
    await runner.run('x', scenario);
    runner.press(true);
    runner.press(false);
    expect(workers[0].sent.slice(1)).toEqual([
      { type: 'press', down: true },
      { type: 'press', down: false },
    ]);
    // Held as the tab goes to the background, it is let go: its release
    // would come while the run waits, and be lost
    runner.press(true);
    runner.setHidden(true);
    runner.press(false);
    runner.stop();
    runner.press(true);
    expect(workers[0].sent.slice(3)).toEqual([
      { type: 'press', down: true },
      { type: 'press', down: false },
      { type: 'pause' },
    ]);
  });

  it('keeps the newest of what was printed and of the path', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    const line = 'x'.repeat(1000) + '\n';
    for (let i = 0; i < 20; i++) workers[0].send(frame({ serial: line }));
    expect(runner.getState().serial).toHaveLength(SERIAL_KEEP);
    expect(runner.getState().serialCut).toBe(true);

    for (let i = 0; i < PATH_KEEP + 10; i++) {
      workers[0].send(
        frame({
          rover: {
            x: i,
            z: 0,
            heading: 90,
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
    }
    const { path } = runner.getState();
    expect(path).toHaveLength(PATH_KEEP);
    expect(path.at(-1)).toEqual({ x: PATH_KEEP + 9, z: 0 });
  });

  it('says a hex the simulation can’t read went wrong', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    workers[0].onmessage?.({ data: { type: 'error', message: 'Bad hex' } } as MessageEvent);
    expect(runner.getState()).toMatchObject({ status: 'error', message: 'Bad hex' });
    expect(workers[0].terminated).toBe(true);
  });
});

describe('LiveRunner scope', () => {
  const scoped = parseScenario({
    seconds: 5,
    devices: ['led'],
    scope: { pins: [13], span: 1 },
  });

  it('keeps the scope pins’ edges the frames bring, and starts them over on a restart', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scoped);
    workers[0].send(
      frame({ scope: { cycle: 1000, pins: [{ pin: 13, edges: [100, 1, 400, 0] }] } }),
    );
    workers[0].send(frame({ scope: { cycle: 2000, pins: [{ pin: 13, edges: [1500, 1] }] } }));
    expect(runner.getState().scopeCycle).toBe(2000);
    expect(runner.scopeTraces().get(13)!.edges()).toEqual([100, 1, 400, 0, 1500, 1]);

    workers[0].send(
      frame({
        scope: {
          cycle: 9000,
          pins: [{ pin: 13, edges: [8000, 0, 8500, 1], restart: { cycle: 7000, level: 1 } }],
        },
      }),
    );
    const trace = runner.scopeTraces().get(13)!;
    expect(trace.first).toEqual({ cycle: 7000, level: 1 });
    expect(trace.edges()).toEqual([8000, 0, 8500, 1]);
  });

  it('forgets the edges on a new Run and for another lesson', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scoped);
    workers[0].send(frame({ scope: { cycle: 1000, pins: [{ pin: 13, edges: [100, 1] }] } }));
    await runner.run('x', scoped);
    expect(runner.scopeTraces().get(13)!.edges()).toEqual([]);
    expect(runner.getState().scopeCycle).toBe(0);
    runner.clear();
    expect(runner.scopeTraces().size).toBe(0);
  });
});

describe('LiveRunner.clear', () => {
  it('ends the run and starts the board over for another lesson', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    workers[0].send(frame({ seconds: 1, serial: 'hi' }));
    runner.clear();
    expect(workers[0].terminated).toBe(true);
    expect(runner.getState()).toMatchObject({ status: 'idle', frame: null, serial: '' });
  });
});

describe('runOutputOf', () => {
  it('gives the tutor what the run said', async () => {
    const { runner, workers } = setup();
    await runner.run('x', scenario);
    workers[0].send(frame({ serial: 'LED on\n' }));
    expect(runOutputOf(runner.getState())).toBe('LED on\n');

    const failed = setup(async () => ({
      errors: [{ line: 3, message: "expected ';'" }, { message: 'no loop()' }],
    }));
    await failed.runner.run('x', scenario);
    expect(runOutputOf(failed.runner.getState())).toBe("line 3: expected ';'\nno loop()");

    const refused = setup(async () => {
      throw new Error('Too many runs');
    });
    await refused.runner.run('x', scenario);
    expect(runOutputOf(refused.runner.getState())).toBe('Too many runs');
  });
});

describe('roverRunOf', () => {
  it('tells the tutor how the last frame stands, rounded, and whether the code changed since', async () => {
    const { runner, workers } = setup();
    expect(roverRunOf(runner, 'a')).toBeUndefined();
    await runner.run('a', scenario);
    expect(roverRunOf(runner, 'a')).toEqual({ status: 'running', changed: false });

    const rover = { ...frame().rover, x: 1.23456, heading: 233.97, left: 0.5979, right: -0.5979 };
    workers[0].send(frame({ seconds: 6.0000001, rover, done: true }));
    expect(roverRunOf(runner, 'b')).toEqual({
      status: 'done',
      changed: true,
      at: {
        seconds: 6,
        rover: {
          x: 1.23,
          z: 0,
          heading: 234,
          left: 0.6,
          right: -0.6,
          crashed: false,
          tipped: false,
          bumping: false,
        },
      },
    });
  });

  it('brings the battery when it runs down, and a build that failed with no rover', async () => {
    const { runner, workers } = setup();
    await runner.run('a', scenario);
    workers[0].send(frame({ battery: { charge: 0.4, drawing: {} as never } }));
    expect(roverRunOf(runner, 'a')?.at?.battery).toBe(0.4);

    const failed = setup(async () => ({ errors: [{ line: 1, message: 'no' }] }));
    await failed.runner.run('a', scenario);
    expect(roverRunOf(failed.runner, 'a')).toEqual({ status: 'failed', changed: false });

    runner.clear();
    expect(roverRunOf(runner, 'a')).toBeUndefined();
  });
});
