import { describe, it, expect } from 'vitest';
import { PIN, WIRES, pinName, pinPort, portPin } from './wiring.js';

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

describe('the rover’s wires', () => {
  it('give every pin of the wiring a wire, and no other pin', () => {
    expect(
      Object.keys(WIRES)
        .map(Number)
        .sort((a, b) => a - b),
    ).toEqual(Object.values(PIN).sort((a, b) => a - b));
  });

  it('name the part’s own pin', () => {
    expect(WIRES[PIN.DISTANCE_TRIG]).toEqual({
      part: 'distanceSensor',
      label: 'TRIG',
      direction: 'out',
    });
    expect(WIRES[PIN.RX].label).toBe('TX');
    expect(WIRES[11]).toBeUndefined();
  });

  it('name a pin as the Uno prints it', () => {
    expect(pinName(PIN.LED)).toBe('13');
    expect(pinName(PIN.LIGHT)).toBe('A0');
    expect(pinName(PIN.GYRO_SCL)).toBe('A5');
    expect(() => pinName(20)).toThrow('No pin 20');
  });
});
