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
});
