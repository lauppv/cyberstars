// The analog sensors: light on A0, temperature on A1 and the battery's
// voltage on A2, each a voltage the chip's ADC reads with analogRead. The
// scenario says how each changes over the run (day into night, a battery
// running down); a little noise is on each, as on a real one.

import type { Board } from './board.js';
import { valueAt, type Scenario, type Sensor } from './scenario.js';
import { PIN } from './wiring.js';

/** The ADC's reference, the Uno's 5 V supply */
export const AREF = 5;
/** The noise on each reading, in volts either way: under half a step of the ADC's 4.9 mV */
const NOISE = 0.002;

/** The pin each sensor is wired to */
export const SENSOR_PINS: Readonly<Record<Sensor, number>> = {
  light: PIN.LIGHT,
  temperature: PIN.TEMPERATURE,
  battery: PIN.BATTERY,
};

/**
 * The voltage a sensor puts on its pin for a value: the light sensor's
 * divider gives 5 V in full sun, the TMP36 0.5 V at 0 °C and 10 mV a degree,
 * and the battery's divider halves its voltage so it fits under 5 V
 */
export function volts(sensor: Sensor, value: number): number {
  if (sensor === 'light') return (AREF * value) / 100;
  if (sensor === 'temperature') return 0.5 + value * 0.01;
  return value / 2;
}

/** The number analogRead gives for a voltage: 0 to 1023 over 0 to 5 V */
export function adcValue(voltage: number): number {
  return Math.max(0, Math.min(1023, Math.floor((voltage / AREF) * 1024)));
}

export class AnalogSensors {
  /** Each wired sensor's voltage now, before the noise */
  readonly volts: Partial<Record<Sensor, number>> = {};

  constructor(
    private readonly board: Board,
    private readonly scenario: Scenario,
    private readonly sensors: readonly Sensor[],
    private readonly random: () => number,
    /** The battery's voltage now, when it runs down and the scenario has no curve for it */
    private readonly batteryVolts: (() => number) | null = null,
  ) {
    this.update(0);
  }

  /** Sets each sensor's voltage for `seconds` into the run, a world step's worth */
  update(seconds: number): void {
    for (const sensor of this.sensors) {
      // A battery that runs down has no curve: its charge says its voltage
      const curve = this.scenario[sensor];
      const value = curve ? valueAt(curve, seconds) : this.batteryVolts!();
      const v = volts(sensor, value);
      this.volts[sensor] = v;
      const pin = SENSOR_PINS[sensor];
      const noisy = Math.max(0, Math.min(AREF, v + (this.random() * 2 - 1) * NOISE));
      this.board.adc.channelValues[pin - PIN.LIGHT] = noisy;
      // Read as a digital pin, it is high above half the supply; the voltage
      // without its noise decides, or one held near the middle would flip every step
      this.board.drive(pin, v > AREF / 2 ? 1 : 0);
    }
  }
}
