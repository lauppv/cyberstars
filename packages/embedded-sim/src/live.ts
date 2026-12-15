// A run the page plays as it goes (#753): the simulation cut into frames,
// each saying how the board and the rover look at its end and what the sketch
// printed since the one before. It keeps up with real time when the device
// can; when it can't, the run goes slower and never skips ahead, so a slow
// device shows the same run in slow motion, as the judge's report would.

import type { DrawPart } from './battery.js';
import type { Sleep } from './board.js';
import type { Scenario, Sensor } from './scenario.js';
import { SCOPE_EDGES_MAX, ScopeTrace } from './scope.js';
import { Simulation } from './simulation.js';
import { CLOCK_HZ, PIN_COUNT } from './wiring.js';

/** The most wall time one frame plays, so a tab that waited long doesn't jump */
export const FRAME_MAX_MS = 50;
/** Simulated time run between two looks at the clock, in cycles: 2 ms */
const CHUNK = CLOCK_HZ / 500;

export interface Frame {
  /** Simulated seconds the run has reached */
  seconds: number;
  /** Each pin's level at the frame's end */
  levels: (0 | 1)[];
  /** Each pin's share of the frame spent high, 0 to 1 */
  duty: number[];
  /** Which pins the program has made outputs */
  outputs: boolean[];
  /** Which pins float: inputs nothing drives and no pull-up holds, which read noise */
  floating: boolean[];
  /** The voltage on each wired analog sensor's pin, before the noise */
  analog: Partial<Record<Sensor, number>>;
  /** The voltage on the line sensor's pin, before the noise, when it is wired */
  line: number | null;
  /** What the gyroscope measures, without its errors, when it is wired: °/s turning right, degrees of tilt */
  gyro: { turn: number; pitch: number; roll: number } | null;
  /** The battery, when it runs down: its charge, 0 to 1, and what each part draws now, in mA */
  battery: { charge: number; drawing: Record<DrawPart, number> } | null;
  /** How the chip sleeps now (`Sleep` in board.ts); null while awake */
  asleep: Sleep | null;
  /** The button is held down */
  pressed: boolean;
  /**
   * The distance sensor's last sound: the simulated second it went out, from
   * where and which way (degrees, as the rover's heading), where it met a
   * rock and how far that was (null for nothing in range), in metres
   */
  ping: {
    seconds: number;
    from: { x: number; z: number };
    heading: number;
    hit: { x: number; z: number } | null;
    distance: number | null;
  } | null;
  /** What the sketch printed during the frame */
  serial: string;
  /**
   * The scope's pins' new edges since the frame before, as cycle and level
   * pairs, and the cycle the run reached; null without a scope. `restart`,
   * on the first frame and on one that held more than the scope keeps, says
   * what came before is forgotten, and the pin was at `level` from `cycle` on
   */
  scope: {
    cycle: number;
    pins: { pin: number; edges: number[]; restart?: { cycle: number; level: 0 | 1 } }[];
  } | null;
  /**
   * Metres; heading in degrees, 0 faces +z and 90 faces +x; each side's
   * speed in metres a second, negative backwards; the rock it hit, by its
   * place in placeRocks(scenario), or null
   */
  rover: {
    x: number;
    z: number;
    heading: number;
    left: number;
    right: number;
    crashed: boolean;
    crashedInto: number | null;
    /** Its bumper is pressed against a rock */
    bumping: boolean;
    /** It tipped over on a slope */
    tipped: boolean;
    /** The ground's height under it, in metres, and its tilt in degrees: nose up, right side down */
    y: number;
    pitch: number;
    roll: number;
  };
  /** Simulated time over wall time for this frame: 1 keeps up, below 1 is slow motion */
  pace: number;
  /** The scenario's time is up */
  done: boolean;
}

export class LiveRun {
  private readonly simulation: Simulation;
  private serial = '';
  private lastCycle = 0;
  private readonly lastHigh = new Array<number>(PIN_COUNT).fill(0);
  /** Each scope pin's edges since the last frame, the newest SCOPE_EDGES_MAX, and how many came */
  private readonly scopeEdges = new Map<number, { trace: ScopeTrace; fresh: number }>();
  /** A frame has handed the scope over already */
  private scopeSent = false;

  constructor(program: string | Uint16Array, scenario: Scenario) {
    this.simulation = new Simulation(program, scenario);
    this.simulation.onSerial = (char) => {
      this.serial += char;
    };
    for (const pin of scenario.scope?.pins ?? []) {
      const kept = { trace: new ScopeTrace(), fresh: 0 };
      // A sensor's pin is driven while the simulation is made, before this hears it
      kept.trace.restart(0, this.simulation.board.pins[pin].level);
      this.scopeEdges.set(pin, kept);
      this.simulation.board.pins[pin].onChange = (level, cycle) => {
        kept.trace.push(cycle, level);
        kept.fresh++;
      };
    }
  }

  get done(): boolean {
    return this.simulation.done;
  }

  /** The student typed a line in the serial monitor: base sends it */
  send(text: string): void {
    this.simulation.send(text);
  }

  /** The student pressed the button on the page, or let it go */
  press(down: boolean): void {
    this.simulation.button?.set(down);
  }

  /**
   * Plays `wallMs` of real time, at most FRAME_MAX_MS, spending no more than
   * `budgetMs` of `now()`'s time on it, and answers the frame: the run reaches
   * as far as the budget lets it, so a device too slow for real time plays it slower
   */
  play(wallMs: number, budgetMs: number, now: () => number): Frame {
    const wanted = Math.min(Math.max(wallMs, 0), FRAME_MAX_MS);
    const from = this.simulation.cycle;
    const goal = from + Math.round((wanted / 1000) * CLOCK_HZ);
    const stop = now() + budgetMs;
    while (this.simulation.cycle < goal && !this.simulation.done && now() < stop) {
      this.simulation.runUntil(Math.min(goal, this.simulation.cycle + CHUNK));
    }
    const ran = ((this.simulation.cycle - from) / CLOCK_HZ) * 1000;
    return this.frame(wanted > 0 ? Math.min(1, ran / wanted) : 1);
  }

  /** How the run stands now, from the end of the last frame */
  frame(pace = 1): Frame {
    const { board, rover, distanceSensor, gyro, lineSensor, battery } = this.simulation;
    const cycle = this.simulation.cycle;
    const span = cycle - this.lastCycle;
    const levels: (0 | 1)[] = [];
    const duty: number[] = [];
    const outputs: boolean[] = [];
    const floating: boolean[] = [];
    for (let pin = 0; pin < PIN_COUNT; pin++) {
      const level = board.level(pin);
      const high = board.pins[pin].highCycles(cycle);
      levels.push(level);
      duty.push(span > 0 ? Math.min(1, (high - this.lastHigh[pin]) / span) : level);
      outputs.push(board.isOutput(pin));
      floating.push(board.floats(pin));
      this.lastHigh[pin] = high;
    }
    this.lastCycle = cycle;
    const serial = this.serial;
    this.serial = '';
    const ping = distanceSensor?.ping;
    return {
      ...this.takeScope(cycle),
      seconds: cycle / CLOCK_HZ,
      levels,
      duty,
      outputs,
      floating,
      analog: { ...this.simulation.analog.volts },
      line: lineSensor ? lineSensor.volts : null,
      gyro: gyro
        ? {
            turn: (rover.turnRate * 180) / Math.PI,
            pitch: (rover.pitch * 180) / Math.PI,
            roll: (rover.roll * 180) / Math.PI,
          }
        : null,
      battery: battery ? { charge: battery.charge, drawing: { ...battery.drawing } } : null,
      asleep: board.sleeping,
      pressed: this.simulation.button?.pressed ?? false,
      ping: ping
        ? {
            seconds: ping.at / CLOCK_HZ,
            from: ping.from,
            heading: (ping.heading * 180) / Math.PI,
            hit: ping.hit,
            distance: ping.distance,
          }
        : null,
      serial,
      rover: {
        x: rover.x,
        z: rover.z,
        heading: (rover.heading * 180) / Math.PI,
        left: rover.left,
        right: rover.right,
        crashed: rover.crashedInto !== null,
        crashedInto: rover.crashedInto,
        bumping: rover.touching !== null,
        tipped: rover.tipped,
        y: rover.ground?.height(rover.x, rover.z) ?? 0,
        pitch: (rover.pitch * 180) / Math.PI,
        roll: (rover.roll * 180) / Math.PI,
      },
      pace,
      done: this.simulation.done,
    };
  }

  /**
   * The scope's new edges, which the frame hands over and forgets; the first
   * frame starts the page's traces at each pin's level when the run began
   */
  private takeScope(cycle: number): Pick<Frame, 'scope'> {
    if (!this.scopeEdges.size) return { scope: null };
    const pins: NonNullable<Frame['scope']>['pins'] = [];
    for (const [pin, kept] of this.scopeEdges) {
      pins.push(
        kept.fresh > SCOPE_EDGES_MAX || !this.scopeSent
          ? { pin, edges: kept.trace.edges(), restart: kept.trace.first }
          : { pin, edges: kept.trace.edges(kept.fresh) },
      );
      kept.fresh = 0;
    }
    this.scopeSent = true;
    return { scope: { cycle, pins } };
  }
}
