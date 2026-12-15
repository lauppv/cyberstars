// The gyroscope on the I2C bus (A4 SDA, A5 SCL): how fast the rover turns
// about each axis and how far it leans, read with the Arduino core's Wire
// library through the chip's TWI. The register map is the course's own,
// small enough to read in one lesson, not a real part's:
//
//   0x00       WHO_AM_I    always 0x52
//   0x01-0x02  TURN        turn rate, tenths of °/s, + turning right
//   0x03-0x04  PITCH_RATE  tenths of °/s, + nose going up
//   0x05-0x06  ROLL_RATE   tenths of °/s, + right side going down
//   0x07-0x08  PITCH       tenths of a degree, + nose up
//   0x09-0x0A  ROLL        tenths of a degree, + right side down
//
// Each value is a signed 16-bit number, high byte first. A write's first
// byte sets the register every read after it starts at; within a read each
// byte moves on by one, past the last one reading 0xFF. A read takes all
// values at its start, so the bytes of one read are from one moment. Only address GYRO_ADDRESS
// answers; any other gets no answer (a NACK), as on a real bus.

import type { TWIEventHandler } from 'avr8js';
import type { Board } from './board.js';
import type { Rover } from './rover.js';
import { CLOCK_HZ } from './wiring.js';

/** The gyroscope's address on the bus, 7 bits */
export const GYRO_ADDRESS = 0x42;
/** What WHO_AM_I holds, so a sketch can check it talks to the right part */
export const GYRO_WHO_AM_I = 0x52;
/** The registers, by name */
export const GYRO_REGISTERS = {
  WHO_AM_I: 0x00,
  TURN: 0x01,
  PITCH_RATE: 0x03,
  ROLL_RATE: 0x05,
  PITCH: 0x07,
  ROLL: 0x09,
} as const;
const REGISTER_COUNT = 0x0b;

const DEGREES = 180 / Math.PI;

/** A tenth of a unit as a signed 16-bit number, clamped */
const tenths = (value: number) =>
  Math.max(-32768, Math.min(32767, Math.round(value * 10))) & 0xffff;

export class Gyro {
  /** The pitch and roll at the last world step, for their rates */
  private last: { pitch: number; roll: number };
  private pitchRate = 0;
  private rollRate = 0;

  constructor(
    private readonly rover: Rover,
    /** Added to the turn rate it reads, in °/s: a real gyroscope's error that never goes */
    private readonly drift: number,
    /** The noise on each rate it reads, in °/s either way, and half as many degrees on the tilt */
    private readonly noise: number,
    private readonly random: () => number,
  ) {
    this.last = { pitch: rover.pitch, roll: rover.roll };
  }

  /** After each world step of `dt` seconds: how fast the tilt changed in it */
  update(dt: number): void {
    const { pitch, roll } = this.rover;
    this.pitchRate = (pitch - this.last.pitch) / dt;
    this.rollRate = (roll - this.last.roll) / dt;
    this.last = { pitch, roll };
  }

  /** The registers as they read now */
  registers(): Uint8Array {
    const rate = () => (this.random() * 2 - 1) * this.noise;
    const tilt = () => (this.random() * 2 - 1) * (this.noise / 2);
    const values = [
      this.rover.turnRate * DEGREES + this.drift + rate(),
      this.pitchRate * DEGREES + rate(),
      this.rollRate * DEGREES + rate(),
      this.rover.pitch * DEGREES + tilt(),
      this.rover.roll * DEGREES + tilt(),
    ];
    const bytes = new Uint8Array(REGISTER_COUNT);
    bytes[GYRO_REGISTERS.WHO_AM_I] = GYRO_WHO_AM_I;
    values.forEach((value, i) => {
      const word = tenths(value);
      bytes[1 + 2 * i] = word >> 8;
      bytes[2 + 2 * i] = word & 0xff;
    });
    return bytes;
  }
}

/**
 * The bus as the chip's TWI sees it: the gyroscope when the scenario wires
 * it, else nothing that answers. Each step takes the bus's own time at the
 * clock the sketch set (Wire's 100 kHz: 90 µs a byte).
 */
export class I2CBus implements TWIEventHandler {
  /** The register the sketch wrote last, where each read starts */
  private register = 0;
  /** The register the next byte of the read going on comes from */
  private pointer = 0;
  /** What a read started with; null until one starts */
  private snapshot: Uint8Array | null = null;
  /** The bytes written since the address, so the first sets the register */
  private written = 0;

  constructor(
    private readonly board: Board,
    private readonly gyro: Gyro | null,
  ) {
    board.twi.eventHandler = this;
  }

  start(): void {
    this.after(1, () => this.board.twi.completeStart());
  }

  stop(): void {
    this.after(1, () => this.board.twi.completeStop());
  }

  connectToSlave(address: number, write: boolean): void {
    const ack = this.gyro !== null && address === GYRO_ADDRESS;
    if (ack) {
      this.written = 0;
      this.snapshot = write ? null : this.gyro!.registers();
      this.pointer = this.register;
    }
    this.after(9, () => this.board.twi.completeConnect(ack));
  }

  writeByte(value: number): void {
    if (this.written++ === 0) this.register = value;
    this.after(9, () => this.board.twi.completeWrite(true));
  }

  readByte(): void {
    const value =
      this.snapshot && this.pointer < this.snapshot.length ? this.snapshot[this.pointer] : 0xff;
    this.pointer++;
    this.after(9, () => this.board.twi.completeRead(value));
  }

  /** Runs `done` after `bits` of the bus's clock */
  private after(bits: number, done: () => void): void {
    const { twi, cpu } = this.board;
    cpu.addClockEvent(done, Math.round((bits * CLOCK_HZ) / twi.sclFrequency));
  }
}
