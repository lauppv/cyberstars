// The rover's wiring, the same in every lesson of the Embedded Programming
// course: a pin means one thing from the first lesson to the last. The devices
// a scenario can wire are listed in `scenario.ts` (DEVICES, DEVICE_PINS).

/** The clock of the ATmega328P on an Arduino Uno */
export const CLOCK_HZ = 16_000_000;

/** A pin as an Arduino sketch numbers it: 0-13 digital, 14-19 are A0-A5 */
export const PIN = {
  RX: 0,
  TX: 1,
  WHEEL_COUNTER_LEFT: 2,
  WHEEL_COUNTER_RIGHT: 3,
  MOTOR_DIR_LEFT: 4,
  MOTOR_SPEED_LEFT: 5,
  MOTOR_SPEED_RIGHT: 6,
  MOTOR_DIR_RIGHT: 7,
  BUMPER: 8,
  DISTANCE_TRIG: 9,
  DISTANCE_ECHO: 10,
  BUTTON: 12,
  LED: 13,
  LIGHT: 14,
  TEMPERATURE: 15,
  BATTERY: 16,
  LINE: 17,
  GYRO_SDA: 18,
  GYRO_SCL: 19,
} as const;

export const PIN_COUNT = 20;

export type Port = 'B' | 'C' | 'D';

/** Where an Arduino pin sits on the chip: D0-D7 on port D, D8-D13 on port B, A0-A5 on port C */
export function pinPort(pin: number): { port: Port; bit: number } {
  if (!Number.isInteger(pin) || pin < 0 || pin >= PIN_COUNT) throw new RangeError(`No pin ${pin}`);
  if (pin < 8) return { port: 'D', bit: pin };
  if (pin < 14) return { port: 'B', bit: pin - 8 };
  return { port: 'C', bit: pin - 14 };
}

/** The Arduino pin at a port's bit, or null for a bit the Uno doesn't bring out */
export function portPin(port: Port, bit: number): number | null {
  if (port === 'D') return bit;
  if (port === 'B') return bit < 6 ? bit + 8 : null;
  return bit < 6 ? bit + 14 : null;
}

/** A part of the rover a wire leads to */
export type Part =
  | 'computer'
  | 'wheelCounterLeft'
  | 'wheelCounterRight'
  | 'motorLeft'
  | 'motorRight'
  | 'bumper'
  | 'distanceSensor'
  | 'button'
  | 'led'
  | 'lightSensor'
  | 'temperatureSensor'
  | 'battery'
  | 'lineSensor'
  | 'gyro';

/** Which way a wire carries its signal: out of the board, into it, or both ways */
export type WireDirection = 'out' | 'in' | 'both';

export interface Wire {
  part: Part;
  /** The name printed beside the part's own pin; the board's RX meets the computer's TX */
  label: string;
  direction: WireDirection;
}

/** Each wired pin's wire; pin 11 leads nowhere */
export const WIRES: Readonly<Record<number, Wire>> = {
  [PIN.RX]: { part: 'computer', label: 'TX', direction: 'in' },
  [PIN.TX]: { part: 'computer', label: 'RX', direction: 'out' },
  [PIN.WHEEL_COUNTER_LEFT]: { part: 'wheelCounterLeft', label: 'OUT', direction: 'in' },
  [PIN.WHEEL_COUNTER_RIGHT]: { part: 'wheelCounterRight', label: 'OUT', direction: 'in' },
  [PIN.MOTOR_DIR_LEFT]: { part: 'motorLeft', label: 'DIR', direction: 'out' },
  [PIN.MOTOR_SPEED_LEFT]: { part: 'motorLeft', label: 'SPEED', direction: 'out' },
  [PIN.MOTOR_SPEED_RIGHT]: { part: 'motorRight', label: 'SPEED', direction: 'out' },
  [PIN.MOTOR_DIR_RIGHT]: { part: 'motorRight', label: 'DIR', direction: 'out' },
  [PIN.BUMPER]: { part: 'bumper', label: 'OUT', direction: 'in' },
  [PIN.DISTANCE_TRIG]: { part: 'distanceSensor', label: 'TRIG', direction: 'out' },
  [PIN.DISTANCE_ECHO]: { part: 'distanceSensor', label: 'ECHO', direction: 'in' },
  [PIN.BUTTON]: { part: 'button', label: 'OUT', direction: 'in' },
  [PIN.LED]: { part: 'led', label: '+', direction: 'out' },
  [PIN.LIGHT]: { part: 'lightSensor', label: 'OUT', direction: 'in' },
  [PIN.TEMPERATURE]: { part: 'temperatureSensor', label: 'OUT', direction: 'in' },
  [PIN.BATTERY]: { part: 'battery', label: '+', direction: 'in' },
  [PIN.LINE]: { part: 'lineSensor', label: 'OUT', direction: 'in' },
  [PIN.GYRO_SDA]: { part: 'gyro', label: 'SDA', direction: 'both' },
  [PIN.GYRO_SCL]: { part: 'gyro', label: 'SCL', direction: 'out' },
};

/** A pin as the Uno prints it: 0-13, then A0-A5 */
export function pinName(pin: number): string {
  pinPort(pin);
  return pin < 14 ? String(pin) : `A${pin - 14}`;
}
