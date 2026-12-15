import { describe, it, expect } from 'vitest';
import { GYRO_REGISTERS, GYRO_WHO_AM_I, Gyro } from './gyro.js';
import { Rover } from './rover.js';

const word = (bytes: Uint8Array, at: number) => {
  const value = (bytes[at] << 8) | bytes[at + 1];
  return value >= 0x8000 ? value - 0x10000 : value;
};

describe('Gyro', () => {
  it('reads its rates and tilt in tenths, high byte first, negative as two’s complement', () => {
    const rover = new Rover({ x: 0, z: 0, heading: 0 }, []);
    rover.turnRate = -Math.PI / 4;
    rover.pitch = (12.34 * Math.PI) / 180;
    rover.roll = (-3 * Math.PI) / 180;
    const bytes = new Gyro(rover, 0, 0, Math.random).registers();
    expect(bytes[GYRO_REGISTERS.WHO_AM_I]).toBe(GYRO_WHO_AM_I);
    expect(word(bytes, GYRO_REGISTERS.TURN)).toBe(-450);
    expect(word(bytes, GYRO_REGISTERS.PITCH)).toBe(123);
    expect(word(bytes, GYRO_REGISTERS.ROLL)).toBe(-30);
  });

  it('reads how fast the tilt changed over the last step', () => {
    const rover = new Rover({ x: 0, z: 0, heading: 0 }, []);
    const gyro = new Gyro(rover, 0, 0, Math.random);
    rover.pitch = (0.01 * Math.PI) / 180;
    gyro.update(0.001);
    expect(word(gyro.registers(), GYRO_REGISTERS.PITCH_RATE)).toBe(100);
    expect(word(gyro.registers(), GYRO_REGISTERS.ROLL_RATE)).toBe(0);
  });

  it('adds its drift to the turn rate and noise within its bound', () => {
    const rover = new Rover({ x: 0, z: 0, heading: 0 }, []);
    const gyro = new Gyro(rover, 0.5, 0.2, Math.random);
    for (let i = 0; i < 200; i++) {
      const turn = word(gyro.registers(), GYRO_REGISTERS.TURN);
      expect(turn).toBeGreaterThanOrEqual(3);
      expect(turn).toBeLessThanOrEqual(7);
    }
  });
});
