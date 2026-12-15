import { describe, it, expect } from 'vitest';
import type { Board } from './board.js';
import { GYRO_ADDRESS, GYRO_REGISTERS, GYRO_WHO_AM_I, Gyro, I2CBus } from './gyro.js';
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

  it('starts every read at the register written last, so one write serves many reads', () => {
    const rover = new Rover({ x: 0, z: 0, heading: 0 }, []);
    rover.turnRate = Math.PI / 4;
    rover.pitch = (5 * Math.PI) / 180;
    const read: number[] = [];
    // A board whose bus answers at once, keeping the bytes the chip would get
    const board = {
      twi: {
        sclFrequency: 100_000,
        completeStart() {},
        completeStop() {},
        completeConnect() {},
        completeWrite() {},
        completeRead: (value: number) => read.push(value),
      },
      cpu: { addClockEvent: (done: () => void) => done() },
    } as unknown as Board;
    const bus = new I2CBus(board, new Gyro(rover, 0, 0, Math.random));
    bus.connectToSlave(GYRO_ADDRESS, true);
    bus.writeByte(GYRO_REGISTERS.TURN);
    for (let i = 0; i < 2; i++) {
      bus.connectToSlave(GYRO_ADDRESS, false);
      bus.readByte();
      bus.readByte();
    }
    // 450 tenths of a degree a second, both times, not the pitch rate after it
    expect(read).toEqual([0x01, 0xc2, 0x01, 0xc2]);
    // Within one read it goes on, and past the last register reads 0xFF
    bus.connectToSlave(GYRO_ADDRESS, true);
    bus.writeByte(GYRO_REGISTERS.ROLL + 1);
    bus.connectToSlave(GYRO_ADDRESS, false);
    read.length = 0;
    bus.readByte();
    bus.readByte();
    expect(read).toEqual([0, 0xff]);
  });
});
