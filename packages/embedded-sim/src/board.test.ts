import { describe, it, expect } from 'vitest';
import { Board } from './board.js';

const board = (program: number[] = []) => {
  const words = new Uint16Array(0x4000);
  words.set(program);
  return new Board(words, { left: 100, truncated: false });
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
});
