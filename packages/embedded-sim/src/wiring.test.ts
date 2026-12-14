import { describe, it, expect } from 'vitest';
import { PIN, pinPort, portPin } from './wiring.js';

describe('the Uno’s pins on the chip', () => {
  it('finds each pin on its port and back', () => {
    expect(pinPort(PIN.MOTOR_SPEED_LEFT)).toEqual({ port: 'D', bit: 5 });
    expect(pinPort(PIN.LED)).toEqual({ port: 'B', bit: 5 });
    expect(pinPort(PIN.GYRO_SCL)).toEqual({ port: 'C', bit: 5 });
    for (let pin = 0; pin < 20; pin++) {
      const { port, bit } = pinPort(pin);
      expect(portPin(port, bit)).toBe(pin);
    }
  });

  it('knows the bits an Uno doesn’t bring out and the pins it hasn’t', () => {
    expect(portPin('B', 6)).toBeNull();
    expect(portPin('C', 6)).toBeNull();
    expect(() => pinPort(20)).toThrow('No pin 20');
    expect(() => pinPort(1.5)).toThrow('No pin 1.5');
  });
});
