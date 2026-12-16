// A run: the board and the rover's world stepping together on the chip's own
// clock, never the wall clock. The world moves every millisecond of chip time
// and everything random comes from the scenario's seed, so the same hex and
// scenario give the same report on a phone, a laptop and the server, however
// the run is cut into steps; a slow device only shows it in slow motion.

import { AnalogSensors } from './analog.js';
import { Battery, DRAW_MA, type DrawPart } from './battery.js';
import { Board } from './board.js';
import { Button } from './button.js';
import { DistanceSensor } from './distance.js';
import { Gyro, I2CBus } from './gyro.js';
import { LineSensor, type LineProgress } from './line.js';
import { parseHex } from './hex.js';
import { PATH_STEP, type PathPoint } from './path.js';
import type { PinEntry } from './pin-trace.js';
import { seededStream } from './random.js';
import { Rover, placeRocks } from './rover.js';
import { Ground } from './terrain.js';
import { WheelCounters } from './wheels.js';
import type { Scenario } from './scenario.js';
import { CLOCK_HZ, PIN, PIN_COUNT } from './wiring.js';

/** Cycles between two steps of the world: a millisecond */
export const WORLD_STEP = CLOCK_HZ / 1000;
/** A motor's speed is the duty of its PWM pin over the last this many world steps */
const DUTY_WINDOW = 20;
/** The rover's path keeps a point every this many world steps it moved in */
const PATH_EVERY = PATH_STEP / WORLD_STEP;
/** Edges kept for the pins the chip drives, together, past which a pin stops recording */
export const PIN_ENTRIES_MAX = 2000;
/** And as many again for the pins the parts drive into the board */
export const WORLD_ENTRIES_MAX = 2000;
/** What each pin keeps of its own once its side's are used up */
export const PIN_ENTRIES_OWN = 100;
/** Characters of serial output a report keeps */
export const SERIAL_MAX = 8 * 1024;
/** Characters of the newest serial output a report keeps besides, past the cap too */
export const SERIAL_TAIL = 256;
/** What a report of the longest run may weigh as JSON, at most */
export const REPORT_MAX_BYTES = 256 * 1024;

/**
 * Something the world did: the rover running into a rock, or touching one
 * with its bumper, the rock by its place in `placeRocks`' list; or tipping
 * over on a slope
 */
export type WorldEvent =
  | { at: number; kind: 'crash' | 'bump'; rock: number }
  | { at: number; kind: 'tip' | 'empty' };

/** What a run did, for the judge and the page alike; every time is a cycle of the chip's clock */
export interface Report {
  clockHz: number;
  /** The cycle the run stopped at */
  cycles: number;
  /** Every pin that changed, in pin order; `truncated` on one that stopped recording */
  pins: { pin: number; entries: PinEntry[]; truncated?: true }[];
  /** A pin stopped recording because the run spent its entries, the chip's or the world's */
  pinsTruncated: boolean;
  serial: string;
  serialTruncated: boolean;
  /** The last SERIAL_TAIL characters printed, for a check that reads the newest value */
  serialTail: string;
  rover: {
    /** A point every 100 ms it moved in, the last one where it stands when the report is taken */
    path: PathPoint[];
    /** Metres driven, forward and back */
    distance: number;
    crash: { at: number; x: number; z: number; rock: number } | null;
    /** Where it tipped over on a slope, which ends its drive as a crash does */
    tipped: { at: number; x: number; z: number } | null;
  };
  events: WorldEvent[];
  /**
   * The battery, when the scenario's `power` makes it run down: its charge at
   * the report, 0 to 1, the mAh drawn and the cycle it ran empty, which ended the run
   */
  battery: { charge: number; used: number; empty: number | null } | null;
  /** How the line sensor went along the scenario's line, when it is wired */
  line: LineProgress | null;
}

const round = (value: number, places: number) => {
  const scale = 10 ** places;
  return Math.round(value * scale) / scale;
};

/** Two points with the same key put the rover in the same place */
const pointKey = (point: PathPoint) => `${point.x},${point.z},${point.heading}`;

export class Simulation {
  readonly board: Board;
  readonly rover: Rover;
  /** The button, when the scenario wires it */
  readonly button: Button | null;
  /** The distance sensor, when the scenario wires it */
  readonly distanceSensor: DistanceSensor | null;
  /** The light and temperature sensors and the battery's divider the scenario wires */
  readonly analog: AnalogSensors;
  /** The wheel counters, when the scenario wires them */
  readonly wheels: WheelCounters | null;
  /** The gyroscope, when the scenario wires it */
  readonly gyro: Gyro | null;
  /** The line sensor, when the scenario wires it */
  readonly lineSensor: LineSensor | null;
  /** The battery, when the scenario's power makes it run down */
  readonly battery: Battery | null;
  /** The cycle the run ends at: the scenario's time, or earlier once the battery is empty */
  get end(): number {
    return this.ends;
  }
  private ends: number;
  /** What the chip had slept, and the LED's high cycles, at the last world step */
  private lastDraw = { idle: 0, light: 0, deep: 0, led: 0 };
  /** The motors' speed pins' duty over the last world steps, 0 to 1 */
  private duties = { left: 0, right: 0 };
  private readonly budget = { left: PIN_ENTRIES_MAX, own: PIN_ENTRIES_OWN, truncated: false };
  private readonly worldBudget = {
    left: WORLD_ENTRIES_MAX,
    own: PIN_ENTRIES_OWN,
    truncated: false,
  };
  private serial = '';
  private serialTruncated = false;
  private serialTail = '';
  private readonly path: PathPoint[] = [];
  private readonly events: WorldEvent[] = [];
  /** The motors' speed pins' high cycles at each of the last world steps */
  private readonly highs: { left: number[]; right: number[] } = { left: [0], right: [0] };
  private steps = 0;
  private lastPoint = '';
  /** The bytes base has sent that are still on their way, in order */
  private readonly incoming: number[] = [];
  /** A byte from base is on the wire now */
  private arriving = false;
  /**
   * Hears every character the sketch prints, past the report's cap too: the
   * page's serial monitor shows the newest, where the report keeps the first
   */
  onSerial: ((char: string) => void) | null = null;

  constructor(
    program: string | Uint16Array,
    readonly scenario: Scenario,
  ) {
    this.board = new Board(
      typeof program === 'string' ? parseHex(program) : program,
      this.budget,
      this.worldBudget,
      seededStream(scenario.seed, 'floating'),
    );
    this.rover = new Rover(
      scenario.start,
      placeRocks(scenario),
      scenario.devices.includes('bumper'),
      scenario.hills.length ? new Ground(scenario.hills) : null,
    );
    this.ends = Math.round(scenario.seconds * CLOCK_HZ);
    this.battery = scenario.power
      ? new Battery(scenario.power.capacity, scenario.power.charge)
      : null;
    const { cpu, usart } = this.board;
    usart.onByteTransmit = (byte) => {
      // With the transmitter off, before Serial.begin or after Serial.end, a
      // byte the sketch writes never leaves the chip; the emulator reports it all the same
      if (!usart.txEnable) return;
      const char = String.fromCharCode(byte);
      if (this.serial.length < SERIAL_MAX) this.serial += char;
      else this.serialTruncated = true;
      this.serialTail += char;
      if (this.serialTail.length > 2 * SERIAL_TAIL)
        this.serialTail = this.serialTail.slice(-SERIAL_TAIL);
      this.onSerial?.(char);
    };
    for (const message of scenario.messages) {
      const at = Math.round(message.at * CLOCK_HZ);
      cpu.addClockEvent(() => this.send(message.text), at - cpu.cycles);
    }
    const worldStep = () => {
      this.stepWorld();
      cpu.addClockEvent(worldStep, (this.steps + 1) * WORLD_STEP - cpu.cycles);
    };
    cpu.addClockEvent(worldStep, WORLD_STEP);
    // avr8js puts a clock event before those already due at the same cycle, so
    // adding them last first keeps the scenario's order: of two at once, the later wins
    for (const event of [...scenario.events].reverse()) {
      const at = Math.round(event.at * CLOCK_HZ);
      cpu.addClockEvent(() => this.board.drive(event.pin, event.level, at), at - cpu.cycles);
    }
    this.button = scenario.devices.includes('button')
      ? new Button(this.board, seededStream(scenario.seed, 'button'), scenario.bounce)
      : null;
    for (const press of scenario.presses) {
      for (const [seconds, down] of [
        [press.at, true],
        [press.at + press.for, false],
      ] as const) {
        const at = Math.round(seconds * CLOCK_HZ);
        if (at > this.end) continue;
        cpu.addClockEvent(() => this.button!.set(down, at), at - cpu.cycles);
      }
    }
    this.distanceSensor = scenario.devices.includes('distanceSensor')
      ? new DistanceSensor(
          this.board,
          this.rover,
          seededStream(scenario.seed, 'distance'),
          scenario.beam,
        )
      : null;
    this.analog = new AnalogSensors(
      this.board,
      scenario,
      (
        [
          ['lightSensor', 'light'],
          ['temperatureSensor', 'temperature'],
          ['battery', 'battery'],
        ] as const
      )
        .filter(([device]) => scenario.devices.includes(device))
        .map(([, sensor]) => sensor),
      seededStream(scenario.seed, 'analog'),
      this.battery ? () => this.battery!.volts : null,
    );
    this.wheels = scenario.devices.includes('wheelCounters')
      ? new WheelCounters(this.board, this.rover, scenario.wheelPulses)
      : null;
    this.gyro = scenario.devices.includes('gyro')
      ? new Gyro(
          this.rover,
          scenario.gyro.drift,
          scenario.gyro.noise,
          seededStream(scenario.seed, 'gyro'),
        )
      : null;
    new I2CBus(this.board, this.gyro);
    this.lineSensor = scenario.devices.includes('lineSensor')
      ? new LineSensor(this.board, this.rover, scenario.line!, seededStream(scenario.seed, 'line'))
      : null;
    this.board.onOutput = (pin, level, cycle) => {
      if (pin === PIN.DISTANCE_TRIG) this.distanceSensor?.trig(level, cycle);
    };
    this.notePoint(0);
  }

  /**
   * Base sends a line over serial: its characters and a newline, each taking
   * a character's time at the baud rate the sketch set, so a sketch that reads
   * too early finds only part of it. Bytes that come while the sketch hasn't
   * turned serial on, or has turned it off again, are lost, as on a real board.
   */
  send(text: string): void {
    for (const char of `${text}\n`) this.incoming.push(char.charCodeAt(0));
    this.receive();
  }

  /**
   * The next byte from base starts on the wire, once the one before has
   * arrived. The run times it itself: the emulator's own delayed byte says
   * nothing when it arrives with the receiver off, and the rest would wait
   * for a line that never comes.
   */
  private receive(): void {
    const { board } = this;
    const { cpu, usart } = board;
    if (this.arriving) return;
    // With the receiver off, what base still sends is lost
    if (!usart.rxEnable) this.incoming.length = 0;
    const byte = this.incoming.shift();
    if (byte === undefined) return;
    this.arriving = true;
    cpu.addClockEvent(() => {
      this.arriving = false;
      // Lost too if the sketch turned the receiver off meanwhile
      usart.writeByte(byte, true);
      this.receive();
    }, board.charCycles);
  }

  /** The cycle the run has reached */
  get cycle(): number {
    return this.board.cpu.cycles;
  }

  get done(): boolean {
    return this.cycle >= this.end;
  }

  /** Runs on to the first instruction that reaches `cycle`, or the scenario's end if that comes first */
  runUntil(cycle: number): void {
    const { board } = this;
    // The battery running empty brings the end nearer while it runs
    for (let limit = Math.min(cycle, this.end); board.cpu.cycles < limit; ) {
      board.step(limit);
      limit = Math.min(cycle, this.end);
    }
  }

  /** Runs `seconds` of chip time on */
  runFor(seconds: number): void {
    this.runUntil(this.cycle + Math.round(seconds * CLOCK_HZ));
  }

  /** What the run did so far; the run going on doesn't change a report already taken */
  report(): Report {
    const { rover } = this;
    const crash = this.events.find(
      (event): event is Extract<WorldEvent, { rock: number }> => event.kind === 'crash',
    );
    const tipped = this.events.find((event) => event.kind === 'tip');
    const path = [...this.path];
    // Where it stands now, unless the last point already says it
    const now = this.pointAt(this.steps * WORLD_STEP);
    if (pointKey(now) !== this.lastPoint) path.push(now);
    const pins: Report['pins'] = [];
    for (let pin = 0; pin < PIN_COUNT; pin++) {
      const trace = this.board.pins[pin];
      const entries = trace.entries();
      // A pin cut off before its first entry still changed
      if (trace.truncated) pins.push({ pin, entries, truncated: true });
      else if (entries.length) pins.push({ pin, entries });
    }
    return {
      clockHz: CLOCK_HZ,
      cycles: this.cycle,
      pins,
      pinsTruncated: this.budget.truncated || this.worldBudget.truncated,
      serial: this.serial,
      serialTruncated: this.serialTruncated,
      serialTail: this.serialTail.slice(-SERIAL_TAIL),
      rover: {
        path,
        distance: round(rover.distance, 3),
        crash: crash
          ? { at: crash.at, x: round(rover.x, 3), z: round(rover.z, 3), rock: crash.rock }
          : null,
        tipped: tipped ? { at: tipped.at, x: round(rover.x, 3), z: round(rover.z, 3) } : null,
      },
      events: [...this.events],
      battery: this.battery
        ? {
            charge: round(this.battery.charge, 4),
            used: round(this.battery.used, 6),
            empty: this.events.find((event) => event.kind === 'empty')?.at ?? null,
          }
        : null,
      line: this.lineSensor?.report() ?? null,
    };
  }

  private stepWorld(): void {
    this.steps++;
    const at = this.steps * WORLD_STEP;
    this.analog.update(at / CLOCK_HZ);
    if (this.scenario.devices.includes('motors')) this.driveMotors(at);
    this.wheels?.schedule(at, WORLD_STEP);
    this.gyro?.update(1 / 1000);
    this.lineSensor?.update(at);
    if (this.battery) this.drawPower(at);
    if (this.steps % PATH_EVERY === 0) this.notePoint(at);
  }

  private driveMotors(at: number): void {
    const { board, rover } = this;
    const now = board.cpu.cycles;
    const left = this.duty(this.highs.left, board.pins[PIN.MOTOR_SPEED_LEFT].highCycles(now));
    const right = this.duty(this.highs.right, board.pins[PIN.MOTOR_SPEED_RIGHT].highCycles(now));
    this.duties = { left, right };
    const forwardLeft = board.level(PIN.MOTOR_DIR_LEFT) === 1 ? 1 : -1;
    const forwardRight = board.level(PIN.MOTOR_DIR_RIGHT) === 1 ? 1 : -1;
    const touched = rover.touching !== null;
    const hit = rover.step(1 / 1000, forwardLeft * left, forwardRight * right);
    if (hit === 'crash') {
      this.events.push({ at, kind: 'crash', rock: rover.crashedInto! });
      this.notePoint(at);
    } else if (hit === 'bump') {
      this.events.push({ at, kind: 'bump', rock: rover.touching! });
      this.notePoint(at);
    } else if (hit === 'tip') {
      this.events.push({ at, kind: 'tip' });
      this.notePoint(at);
    }
    // The bumper's switch closes to ground while it touches, as the button's does
    if (this.rover.bumper && touched !== (rover.touching !== null)) {
      if (rover.touching !== null) board.drive(PIN.BUMPER, 0, at);
      else board.release(PIN.BUMPER, at);
    }
  }

  /**
   * What the parts drew over the world step that ends at `at`: the chip by
   * the share of it spent awake and in each kind of sleep, the motors by
   * their duty, the LED by its pin's, each wired sensor all along. An empty
   * battery ends the run there.
   */
  private drawPower(at: number): void {
    const battery = this.battery!;
    if (battery.empty) return;
    const { board, scenario } = this;
    const { slept } = board;
    const idle = (slept.idle - this.lastDraw.idle) / WORLD_STEP;
    const light = (slept.light - this.lastDraw.light) / WORLD_STEP;
    const deep = (slept.deep - this.lastDraw.deep) / WORLD_STEP;
    const led = board.pins[PIN.LED].highCycles(at);
    const lit = scenario.devices.includes('led') ? (led - this.lastDraw.led) / WORLD_STEP : 0;
    this.lastDraw = { ...slept, led };
    const sensors = (
      ['distanceSensor', 'lineSensor', 'gyro', 'lightSensor', 'temperatureSensor'] as const
    )
      .filter((device) => scenario.devices.includes(device))
      .reduce((sum, device) => sum + DRAW_MA[device], 0);
    const drawing: Record<DrawPart, number> = {
      chip:
        DRAW_MA.awake * Math.max(0, 1 - idle - light - deep) +
        DRAW_MA.idle * idle +
        DRAW_MA.light * light +
        DRAW_MA.deep * deep,
      motors: scenario.devices.includes('motors')
        ? DRAW_MA.motor * (this.duties.left + this.duties.right)
        : 0,
      led: DRAW_MA.led * Math.min(1, lit),
      sensors,
    };
    battery.draw(drawing, 1 / 1000);
    if (battery.empty) {
      this.events.push({ at, kind: 'empty' });
      this.ends = Math.min(this.ends, at);
    }
  }

  /** The share of the last world steps a speed pin spent high, from its high cycles now */
  private duty(history: number[], high: number): number {
    history.push(high);
    if (history.length > DUTY_WINDOW + 1) history.shift();
    // The steps come a few cycles apart from their mark, so a pin high all along can read past 1
    return Math.min(1, (high - history[0]) / ((history.length - 1) * WORLD_STEP));
  }

  private pointAt(at: number): PathPoint {
    const { rover } = this;
    return {
      at,
      x: round(rover.x, 3),
      z: round(rover.z, 3),
      heading: round((rover.heading * 180) / Math.PI, 1),
    };
  }

  private notePoint(at: number): void {
    const point = this.pointAt(at);
    const key = pointKey(point);
    if (key === this.lastPoint) return;
    this.lastPoint = key;
    this.path.push(point);
  }
}

/** Runs a whole scenario and reports it */
export function simulate(program: string | Uint16Array, scenario: Scenario): Report {
  const simulation = new Simulation(program, scenario);
  simulation.runUntil(simulation.end);
  return simulation.report();
}
