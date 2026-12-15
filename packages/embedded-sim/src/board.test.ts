import { describe, it, expect } from 'vitest';
import { Board } from './board.js';
import { PIN } from './wiring.js';

const board = (program: number[] = []) => {
  const words = new Uint16Array(0x4000);
  words.set(program);
  return new Board(
    words,
    { left: 100, truncated: false },
    { left: 100, truncated: false },
    Math.random,
  );
};

describe('Board', () => {
  it('has the 2 KB of SRAM an ATmega328P has, its stack starting at RAMEND', () => {
    const { cpu } = board();
    expect(cpu.data.length).toBe(0x900);
    expect(cpu.SP).toBe(0x8ff);
  });

  it('wakes at once from a SLEEP done with interrupts off and one already waiting', () => {
    // ldi r16, 1; out SMCR, r16 (SE); sleep; nop
    const chip = board([0xe001, 0xbf03, 0x9588, 0x0000]);
    chip.step(1e6);
    chip.step(1e6);
    // Timer 0's overflow, flagged and enabled, with the I bit clear
    chip.cpu.queueInterrupt({
      address: 0x20,
      flagRegister: 0x35,
      flagMask: 1,
      enableRegister: 0x6e,
      enableMask: 1,
    });
    chip.step(1e6);
    const cycles = chip.cpu.cycles;
    chip.step(1e6);
    expect(chip.cpu.pc).toBe(4);
    expect(chip.cpu.cycles - cycles).toBe(1);
  });

  it('stays in power-down through a timer interrupt, and wakes on INT0', () => {
    // ldi r16, 5; out SMCR, r16 (SE, power-down); sleep; nop
    const chip = board([0xe005, 0xbf03, 0x9588, 0x0000]);
    chip.step(1e6);
    chip.step(1e6);
    chip.step(1e6);
    expect(chip.sleeping).toBe('deep');
    // Timer 0's overflow, flagged and enabled
    chip.cpu.queueInterrupt({
      address: 0x20,
      flagRegister: 0x35,
      flagMask: 1,
      enableRegister: 0x6e,
      enableMask: 1,
    });
    chip.step(1e6);
    expect(chip.sleeping).toBe('deep');
    expect(chip.cpu.pc).toBe(3);
    chip.cpu.queueInterrupt({
      address: 0x02,
      flagRegister: 0x3c,
      flagMask: 1,
      enableRegister: 0x3d,
      enableMask: 1,
    });
    chip.step(2e6);
    expect(chip.sleeping).toBe(null);
    // From the SLEEP, three cycles in, to the limit it jumped to
    expect(chip.slept.deep).toBe(2e6 - 3);
  });

  it('wakes from power-down when the watchdog resets the chip, and runs from the start', () => {
    // inc r20 (left as it was by a reset, so it counts the starts); the
    // watchdog's timed sequence, WDCE|WDE then WDE alone (reset after 16 ms);
    // power-down; sleep; back to the sleep
    const chip = board([
      0x9543, 0xe108, 0x9300, 0x0060, 0xe008, 0x9300, 0x0060, 0xe015, 0xbf13, 0x9588, 0xcfff,
    ]);
    const end = 16_000 * 100;
    while (chip.cpu.cycles < end) chip.step(end);
    // A start, then one every 16 ms
    expect(chip.cpu.data[20]).toBeGreaterThanOrEqual(6);
    expect(chip.slept.deep).toBeGreaterThan(end * 0.99);
  });

  it('records the pins the parts drive on their own budget, leaving the chip its own', () => {
    const chip = { left: 100, truncated: false };
    const world = { left: 10, truncated: false };
    const words = new Uint16Array(0x4000);
    const b = new Board(words, chip, world, Math.random);
    // A part that keeps answering, faster than a stretch can fold
    for (let i = 0; i < 40; i++)
      b.drive(PIN.DISTANCE_ECHO, (i % 2) as 0 | 1, i * 1000 + i * i * 37);
    expect(world).toEqual({ left: 0, truncated: true });
    expect(chip).toEqual({ left: 100, truncated: false });
    expect(b.pins[PIN.DISTANCE_ECHO].truncated).toBe(true);
    expect(b.pins[PIN.LED].truncated).toBe(false);
  });
});
