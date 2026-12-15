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

  // Flagged and enabled, as each part's own registers would have them
  const TIMER0_OVERFLOW = {
    address: 0x20,
    flagRegister: 0x35,
    flagMask: 1,
    enableRegister: 0x6e,
    enableMask: 1,
  };
  const TIMER2_OVERFLOW = {
    address: 0x12,
    flagRegister: 0x37,
    flagMask: 1,
    enableRegister: 0x70,
    enableMask: 1,
  };
  const ADC_DONE = {
    address: 0x2a,
    flagRegister: 0x7a,
    flagMask: 0x10,
    enableRegister: 0x7a,
    enableMask: 0x08,
  };

  it.each([
    ['ADC noise reduction', 0xe003, TIMER2_OVERFLOW],
    ['ADC noise reduction', 0xe003, ADC_DONE],
    ['power-save', 0xe007, TIMER2_OVERFLOW],
    ['extended standby', 0xe00f, TIMER2_OVERFLOW],
  ])('sleeps lightly in %s through timer 0, until what still runs wakes it', (_, mode, wake) => {
    // ldi r16, <SE and the mode>; out SMCR, r16; sleep; nop
    const chip = board([mode, 0xbf03, 0x9588, 0x0000]);
    for (let i = 0; i < 3; i++) chip.step(1e6);
    expect(chip.sleeping).toBe('light');
    chip.cpu.queueInterrupt(TIMER0_OVERFLOW);
    chip.step(1e6);
    expect(chip.sleeping).toBe('light');
    chip.cpu.queueInterrupt(wake);
    chip.step(2e6);
    expect(chip.sleeping).toBe(null);
    expect(chip.slept).toEqual({ idle: 0, light: 2e6 - 3, deep: 0 });
  });

  it.each([
    ['power-down', 0xe005, 'deep'],
    ['standby', 0xe00d, 'light'],
  ])('stays asleep in %s through timer 2, whose clock stops there', (_, mode, sleep) => {
    const chip = board([mode, 0xbf03, 0x9588, 0x0000]);
    for (let i = 0; i < 3; i++) chip.step(1e6);
    chip.cpu.queueInterrupt(TIMER2_OVERFLOW);
    chip.step(1e6);
    expect(chip.sleeping).toBe(sleep);
  });

  it('starts a conversion as it falls asleep in ADC noise reduction, which wakes it', () => {
    // ldi r16, ADEN | ADIE; sts ADCSRA, r16; ldi r16, <SE, ADC noise reduction>;
    // out SMCR, r16; sleep; nop: the sketch never sets ADSC
    const chip = board([0xe808, 0x9300, 0x007a, 0xe003, 0xbf03, 0x9588, 0x0000]);
    for (let i = 0; i < 5; i++) chip.step(1e6);
    expect(chip.sleeping).toBe('light');
    chip.step(1e6);
    expect(chip.sleeping).toBe(null);
    // A conversion's time, not the limit
    expect(chip.cpu.cycles).toBeLessThan(1000);
    expect(chip.slept.light).toBeGreaterThan(0);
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
