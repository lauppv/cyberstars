import type { BuildError, BuildResult } from '@cyberstars/shared/embeddedBuild';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { sendable, type Scenario } from '@cyberstars/embedded-sim/scenario';
import { ScopeTrace } from '@cyberstars/embedded-sim/scope';
import type { TutorEmbeddedRun } from '@cyberstars/shared/tutor';

// An embedded lesson's Run as the page holds it (#753): the sketch built on
// the server, then played frame by frame in a worker (simulation.worker.ts),
// and what the board, the map and the serial monitor show, kept in a store
// they each read, so a frame redraws them and not the page around them.

export type ToWorker =
  | { type: 'start'; hex: string; scenario: Scenario }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'press'; down: boolean }
  | { type: 'send'; text: string };

export type FromWorker = { type: 'frame'; frame: Frame } | { type: 'error'; message: string };

/** What a worker must do for the run: enough of a Worker to fake in a test */
export interface RunWorker {
  postMessage(message: ToWorker): void;
  onmessage: ((event: MessageEvent<FromWorker>) => void) | null;
  terminate(): void;
}

/** Characters of serial output the monitor keeps: the newest, so a sketch printing forever doesn't freeze the page */
export const SERIAL_KEEP = 16 * 1024;
/** Points of the rover's path the map keeps, the newest */
export const PATH_KEEP = 3000;
/** A new point of the path once the rover moved this far, in metres */
/** Below this share of real time the run counts as slow motion */
const SLOW = 0.9;
/** The frames whose pace is averaged, about a second of them (one every 16 ms): one frame's alone jumps around */
const PACE_FRAMES = 60;
/** The frames slow motion stays shown after the run keeps up again, about 2 s, so it doesn't blink */
const SLOW_HOLD = 120;

const PATH_STEP = 0.02;

/**
 * idle: nothing run yet; building: the server compiles it; running; paused:
 * the tab is in the background; done: the world's time is up; stopped: the
 * student stopped it; failed: it didn't compile (`errors`); error: the build
 * couldn't be asked for, or the hex couldn't be read (`message`)
 */
type RunStatus =
  | 'idle'
  | 'building'
  | 'running'
  | 'paused'
  | 'done'
  | 'stopped'
  | 'failed'
  | 'error';

export interface LiveState {
  status: RunStatus;
  /** The run's last frame; null before one comes, so the board shows every pin low */
  frame: Frame | null;
  /** The run hasn't kept up with real time lately: the pace averaged over a second, held a while */
  slow: boolean;
  serial: string;
  /** The monitor dropped the oldest of what was printed */
  serialCut: boolean;
  path: { x: number; z: number }[];
  /** The cycle the scope's pins are known up to: it moves with every frame that brings their edges */
  scopeCycle: number;
  errors: BuildError[];
  message: string | null;
}

const EMPTY: LiveState = {
  status: 'idle',
  frame: null,
  slow: false,
  serial: '',
  serialCut: false,
  path: [],
  scopeCycle: 0,
  errors: [],
  message: null,
};

export class LiveRunner {
  private state: LiveState = EMPTY;
  private readonly listeners = new Set<() => void>();
  private worker: RunWorker | null = null;
  /** Bumped by every Run and Stop, so an answer for an older run is dropped */
  private generation = 0;
  /** The newest run going when the page was left: a build up to it has nobody to tell */
  private leftAt = 0;
  private hidden = false;
  /** What the last Run was asked to play, for a Try again */
  private last: { code: string; scenario: Scenario } | null = null;
  /** The newest edges of the scope's pins, kept here rather than in the state, since every frame adds to them */
  private traces = new Map<number, ScopeTrace>();
  /** The last PACE_FRAMES frames' pace, for `slow` */
  private paces: number[] = [];
  /** Frames since the averaged pace was last below SLOW */
  private sinceSlow = 0;

  constructor(
    private readonly deps: {
      /** `left` says whether the page was left since, so a build still waiting shows nothing */
      build: (code: string, left: () => boolean) => Promise<BuildResult>;
      createWorker: () => RunWorker;
    },
  ) {}

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getState = (): LiveState => this.state;

  /** The sketch the last Run was asked to play; null before one */
  get ranCode(): string | null {
    return this.last?.code ?? null;
  }

  /** The scope's pins' newest edges, up to the state's `scopeCycle` */
  scopeTraces(): ReadonlyMap<number, ScopeTrace> {
    return this.traces;
  }

  /** Builds the sketch and plays it from the start in `scenario`, whatever ran before */
  async run(code: string, scenario: Scenario): Promise<void> {
    this.last = { code, scenario };
    const generation = ++this.generation;
    this.endWorker();
    this.traces = new Map((scenario.scope?.pins ?? []).map((pin) => [pin, new ScopeTrace()]));
    this.paces = [];
    this.set({ ...EMPTY, status: 'building' });
    let result: BuildResult;
    try {
      result = await this.deps.build(code, () => generation <= this.leftAt);
    } catch (err) {
      if (generation === this.generation) {
        this.set({ status: 'error', message: (err as Error).message });
      }
      return;
    }
    if (generation !== this.generation) return;
    if ('errors' in result) {
      this.set({ status: 'failed', errors: result.errors });
      return;
    }
    const worker = this.deps.createWorker();
    this.worker = worker;
    worker.onmessage = ({ data }) => {
      if (this.worker !== worker) return;
      if (data.type === 'error') {
        this.endWorker();
        this.set({ status: 'error', message: data.message });
      } else {
        this.take(data.frame);
      }
    };
    worker.postMessage({ type: 'start', hex: result.hex, scenario });
    if (this.hidden) worker.postMessage({ type: 'pause' });
    this.set({ status: this.hidden ? 'paused' : 'running' });
  }

  /** Runs the last sketch again, as a busy server's Try again does */
  retry(): Promise<void> {
    return this.last ? this.run(this.last.code, this.last.scenario) : Promise.resolve();
  }

  /** Halts the run where it is, its last frame still shown */
  stop(): void {
    const { status } = this.state;
    if (status !== 'building' && status !== 'running' && status !== 'paused') return;
    this.generation++;
    this.endWorker();
    this.set({ status: 'stopped' });
  }

  /** The student pressed the board's button or let it go: the run going on hears it */
  press(down: boolean): void {
    if (this.state.status === 'running') this.worker?.postMessage({ type: 'press', down });
  }

  /**
   * The student typed a line in the serial monitor: base sends it to the run
   * going on. False, and nothing sent, for a line a scenario couldn't send
   * either (past 64 characters, or not printable ASCII) or with no run going.
   */
  send(text: string): boolean {
    if (this.state.status !== 'running' || !this.worker || !sendable(text)) return false;
    this.worker.postMessage({ type: 'send', text });
    return true;
  }

  /** The tab went to the background or came back: a run there waits for it */
  setHidden(hidden: boolean): void {
    this.hidden = hidden;
    const { status } = this.state;
    if (!this.worker || (status !== 'running' && status !== 'paused')) return;
    // The button can't be let go while the run waits, so it is let go now
    if (hidden && status === 'running') this.worker.postMessage({ type: 'press', down: false });
    this.worker.postMessage({ type: hidden ? 'pause' : 'resume' });
    this.set({ status: hidden ? 'paused' : 'running' });
  }

  /** Another lesson opened: the run ends and the board starts over, all pins low */
  clear(): void {
    this.generation++;
    this.endWorker();
    this.traces = new Map();
    this.set(EMPTY);
  }

  /** The page is leaving: the run goes with it */
  dispose(): void {
    this.leftAt = this.generation;
    this.generation++;
    this.endWorker();
  }

  private take(frame: Frame): void {
    const { state } = this;
    let serial = state.serial + frame.serial;
    let serialCut = state.serialCut;
    if (serial.length > SERIAL_KEEP) {
      serial = serial.slice(-SERIAL_KEEP);
      serialCut = true;
    }
    let path = state.path;
    const at = path.at(-1);
    const { x, z } = frame.rover;
    if (!at || Math.hypot(x - at.x, z - at.z) >= PATH_STEP) {
      path = [...path.slice(-(PATH_KEEP - 1)), { x, z }];
    }
    if (frame.scope) {
      for (const chunk of frame.scope.pins) {
        const trace = this.traces.get(chunk.pin);
        if (!trace) continue;
        if (chunk.restart) trace.restart(chunk.restart.cycle, chunk.restart.level);
        for (let i = 0; i < chunk.edges.length; i += 2) {
          trace.push(chunk.edges[i], chunk.edges[i + 1] as 0 | 1);
        }
      }
    }
    if (frame.done) this.endWorker();
    this.set({
      frame,
      slow: this.slowAfter(frame),
      serial,
      serialCut,
      path,
      ...(frame.scope && { scopeCycle: frame.scope.cycle }),
      ...(frame.done && { status: 'done' as const }),
    });
  }

  /**
   * Whether slow motion shows after `frame`: once a second of frames is in, it
   * comes when their averaged pace drops, and goes SLOW_HOLD frames after it recovers
   */
  private slowAfter(frame: Frame): boolean {
    this.paces.push(frame.pace);
    if (this.paces.length > PACE_FRAMES) this.paces.shift();
    if (this.paces.length < PACE_FRAMES) return false;
    const average = this.paces.reduce((sum, pace) => sum + pace, 0) / PACE_FRAMES;
    if (average < SLOW) {
      this.sinceSlow = 0;
      return true;
    }
    this.sinceSlow++;
    return this.state.slow && this.sinceSlow < SLOW_HOLD;
  }

  private endWorker(): void {
    if (!this.worker) return;
    this.worker.onmessage = null;
    this.worker.terminate();
    this.worker = null;
  }

  private set(change: Partial<LiveState>): void {
    this.state = { ...this.state, ...change };
    for (const listener of this.listeners) listener();
  }
}

/** What the run said, for the tutor: the compiler's errors, why it didn't start, or what it printed */
export function runOutputOf(state: LiveState): string {
  if (state.status === 'failed') {
    return state.errors
      .map((error) => (error.line ? `line ${error.line}: ${error.message}` : error.message))
      .join('\n');
  }
  if (state.status === 'error') return state.message ?? '';
  return state.serial;
}

const hundredths = (value: number) => Math.round(value * 100) / 100;

/** What the run did, for the tutor, beside `runOutputOf`; undefined before one. `code` is what the editor holds now */
export function roverRunOf(runner: LiveRunner, code: string): TutorEmbeddedRun | undefined {
  const { status, frame } = runner.getState();
  if (status === 'idle') return undefined;
  const changed = runner.ranCode !== code;
  if (!frame) return { status, changed };
  const { x, z, heading, left, right, crashed, tipped, bumping } = frame.rover;
  return {
    status,
    changed,
    at: {
      seconds: hundredths(frame.seconds),
      rover: {
        x: hundredths(x),
        z: hundredths(z),
        heading: Math.round(heading),
        left: hundredths(left),
        right: hundredths(right),
        crashed,
        tipped,
        bumping,
      },
      ...(frame.battery && { battery: frame.battery.charge }),
    },
  };
}
