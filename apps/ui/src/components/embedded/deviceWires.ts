import { DEVICE_PINS, type Device } from '@cyberstars/embedded-sim/scenario';
import { WIRES, pinName } from '@cyberstars/embedded-sim/wiring';
import type { WiringLine } from './parseWiring';

/** The wires a world's devices bring to the board, in pin order */
export function wiresOf(devices: readonly Device[]): WiringLine[] {
  return devices
    .flatMap((device) => DEVICE_PINS[device])
    .sort((a, b) => a - b)
    .map((pin) => ({ pin, name: pinName(pin), ...WIRES[pin] }));
}
