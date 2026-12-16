import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { BuildResult } from '@cyberstars/shared/embeddedBuild';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import type { FromWorker, ToWorker } from './liveRun';
import { SketchCell } from './SketchCell';

const build = vi.hoisted(() => vi.fn());
vi.mock('../../services/embeddedService', () => ({ buildSketch: build }));

// The real editor, with its renders counted
const drawn = vi.hoisted(() => vi.fn());
vi.mock('../code/CodeEditor', async (original) => {
  const { CodeEditor } = await original<typeof import('../code/CodeEditor')>();
  return {
    CodeEditor: (props: Parameters<typeof CodeEditor>[0]) => {
      drawn(props);
      return <CodeEditor {...props} />;
    },
  };
});

const workers: FakeWorker[] = [];
class FakeWorker {
  onmessage: ((event: { data: FromWorker }) => void) | null = null;
  sent: ToWorker[] = [];
  terminated = false;
  constructor() {
    workers.push(this);
  }
  postMessage(message: ToWorker) {
    this.sent.push(message);
  }
  terminate() {
    this.terminated = true;
  }
}

function frame(change: Partial<Frame> = {}): Frame {
  const off = new Array(20).fill(false);
  const zero = new Array(20).fill(0);
  return {
    seconds: 1,
    levels: zero,
    duty: zero,
    outputs: off,
    floating: off,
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

const BLINK = 'void setup() {}\nvoid loop() {}';
const TALK = 'void setup() { Serial.begin(9600); }\nvoid loop() {}';

beforeEach(() => {
  workers.length = 0;
  build.mockReset().mockResolvedValue({ hex: ':00' } satisfies BuildResult);
  vi.stubGlobal('Worker', FakeWorker);
});
afterEach(() => vi.unstubAllGlobals());

const board = () => document.querySelector('[data-live-board]');

async function run() {
  fireEvent.click(screen.getByRole('button', { name: /run/i }));
  await waitFor(() => expect(workers).toHaveLength(1));
  return workers[0];
}

describe('SketchCell', () => {
  it('shows only the code until it runs, then the board with the parts it wires', async () => {
    render(
      <SketchCell source={BLINK} scenario={parseScenario({ seconds: 10, devices: ['led'] })} />,
    );
    expect(board()).toBeNull();
    const worker = await run();
    expect(build.mock.calls[0][0]).toBe(BLINK);
    expect(worker.sent[0]).toMatchObject({ type: 'start', hex: ':00' });
    const levels = new Array(20).fill(0);
    levels[13] = 1;
    act(() => worker.onmessage?.({ data: { type: 'frame', frame: frame({ levels }) } }));
    expect(board()!.querySelector('[data-glow]')).toHaveAttribute('data-glow', '1.00');
    // It prints nothing, so no serial monitor takes up the text's room
    expect(document.querySelector('[data-serial]')).toBeNull();
  });

  it('shows what a sketch that uses Serial prints', async () => {
    render(<SketchCell source={TALK} scenario={parseScenario({ seconds: 10 })} />);
    const worker = await run();
    act(() =>
      worker.onmessage?.({ data: { type: 'frame', frame: frame({ serial: 'Hello, base\n' }) } }),
    );
    expect(document.querySelector('[data-serial]')).toHaveTextContent('Hello, base');
    expect(board()).toBeNull();
  });

  it('leaves the editor alone while the frames come', async () => {
    render(
      <SketchCell
        source={BLINK}
        scenario={parseScenario({ seconds: 10, devices: ['led', 'motors'] })}
      />,
    );
    const worker = await run();
    await screen.findByRole('button', { name: /stop/i });
    drawn.mockClear();
    const { rover } = frame();
    for (let i = 1; i <= 5; i++) {
      act(() =>
        worker.onmessage?.({
          data: { type: 'frame', frame: frame({ seconds: i, rover: { ...rover, z: i } }) },
        }),
      );
    }
    expect(drawn).not.toHaveBeenCalled();
  });

  it('keeps what a run printed while the code is edited', async () => {
    render(<SketchCell source={TALK} scenario={parseScenario({ seconds: 10 })} />);
    const worker = await run();
    act(() =>
      worker.onmessage?.({ data: { type: 'frame', frame: frame({ serial: 'Hello, base\n' }) } }),
    );
    act(() => drawn.mock.lastCall![0].onChange(BLINK));
    expect(document.querySelector('[data-serial]')).toHaveTextContent('Hello, base');
  });

  it('shows no serial monitor for Serial typed after the run, or in a comment', async () => {
    const source = `// No Serial here\n/* nor\n Serial here */\n${BLINK}`;
    render(<SketchCell source={source} scenario={parseScenario({ seconds: 10 })} />);
    await run();
    expect(document.querySelector('[data-serial]')).toBeNull();
    act(() => drawn.mock.lastCall![0].onChange(TALK));
    expect(document.querySelector('[data-serial]')).toBeNull();
  });

  it('draws the rover from above when the example drives', async () => {
    render(
      <SketchCell source={BLINK} scenario={parseScenario({ seconds: 10, devices: ['motors'] })} />,
    );
    await run();
    expect(screen.getByRole('img', { name: /seen from above/i })).toBeInTheDocument();
  });

  it('shows the compiler’s errors in place of the board', async () => {
    build.mockResolvedValue({ errors: [{ line: 2, message: "expected ';'" }] });
    render(
      <SketchCell source={BLINK} scenario={parseScenario({ seconds: 10, devices: ['led'] })} />,
    );
    fireEvent.click(screen.getByRole('button', { name: /run/i }));
    expect(await screen.findByText(/expected ';'/)).toBeInTheDocument();
    expect(board()).toBeNull();
  });

  it('stops its run on Stop, and with the page', async () => {
    const { unmount } = render(
      <SketchCell source={BLINK} scenario={parseScenario({ seconds: 10, devices: ['led'] })} />,
    );
    const worker = await run();
    fireEvent.click(screen.getByRole('button', { name: /stop/i }));
    expect(worker.terminated).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: /run/i }));
    await waitFor(() => expect(workers).toHaveLength(2));
    unmount();
    expect(workers[1].terminated).toBe(true);
  });
});
