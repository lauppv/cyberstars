// The rover's battery, when a scenario gives it a `power`: a charge that goes
// down with what draws from it, each part's current a world step at a time.
// The chip draws far less asleep than awake, less the more of it sleeps and
// next to nothing in power-down, so a program that sleeps between its readings
// lives through a night that one waiting in `delay` doesn't. An empty battery ends the run. Its voltage, on
// A2 through the divider (analog.ts), follows the charge.
//
// The currents are a real ATmega328P's and a small rover's; the battery is
// far smaller than a real one, so a scenario's night fits the judge's time.

/**
 * What each part draws, in mA: the chip by how it spends its time (awake, or
 * asleep as `Sleep` in board.ts tells them apart), a motor at full speed, the
 * rest while wired
 */
export const DRAW_MA = {
  awake: 15,
  idle: 4,
  light: 1,
  deep: 0.01,
  motor: 400,
  led: 15,
  distanceSensor: 2,
  lineSensor: 10,
  gyro: 3,
  lightSensor: 0.5,
  temperatureSensor: 0.05,
} as const;

/** The voltage of a full and of an empty battery: two lithium cells */
export const BATTERY_VOLTS = { full: 8.4, empty: 6.6 } as const;

/** The parts the battery shows as drawing from it */
export type DrawPart = 'chip' | 'motors' | 'led' | 'sensors';

export class Battery {
  /** Charge left, 0 to 1 */
  charge: number;
  /** What each part drew in the last world step, in mA */
  drawing: Record<DrawPart, number> = { chip: 0, motors: 0, led: 0, sensors: 0 };
  /** mAh drawn so far */
  used = 0;

  constructor(
    /** mAh when full */
    readonly capacity: number,
    /** The charge it starts with, 0 to 1 */
    charge: number,
  ) {
    this.charge = charge;
  }

  get empty(): boolean {
    return this.charge <= 0;
  }

  /** Its voltage now */
  get volts(): number {
    const { full, empty } = BATTERY_VOLTS;
    return empty + (full - empty) * Math.max(0, this.charge);
  }

  /** The whole current drawn in the last step, in mA */
  get total(): number {
    return Object.values(this.drawing).reduce((a, b) => a + b, 0);
  }

  /** Draws `drawing` for `seconds` */
  draw(drawing: Record<DrawPart, number>, seconds: number): void {
    this.drawing = drawing;
    const mAh = (this.total * seconds) / 3600;
    this.used += mAh;
    this.charge = Math.max(0, this.charge - mAh / this.capacity);
  }
}

/**
 * A charge, 0 to 1, as the whole percent the page and the judge both say is
 * left: rounded down, so a battery just under a bound never reads as the bound
 */
export function percentLeft(charge: number): number {
  // The sliver keeps a charge like 0.57, a hair under 57 once multiplied, at 57
  return Math.max(0, Math.floor(charge * 100 + 1e-9));
}
