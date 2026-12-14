// The rover's wiring, the same in every lesson of the Embedded Programming
// course: a pin means one thing from the first lesson to the last. The devices
// that are not simulated yet only hold their pins here (#758, #759).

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
