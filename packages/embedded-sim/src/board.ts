// The rover's board: an ATmega328P as on an Arduino Uno, emulated by avr8js
// (MIT), with every peripheral the Arduino core and its bundled libraries use.
// It knows pins, not devices: the world reads and drives them.

import {
  AVRADC,
  AVRClock,
  AVREEPROM,
  AVRIOPort,
  AVRSPI,
  AVRTWI,
  AVRTimer,
  AVRUSART,
  AVRWatchdog,
  CPU,
  EEPROMMemoryBackend,
  PinState,
  adcConfig,
  avrInstruction,
  clockConfig,
  eepromConfig,
  portBConfig,
  portCConfig,
  portDConfig,
  spiConfig,
  timer0Config,
  timer1Config,
  timer2Config,
  twiConfig,
  usart0Config,
  watchdogConfig,
} from 'avr8js';
import { PinTrace, type EntryBudget } from './pin-trace.js';
import { CLOCK_HZ, PIN_COUNT, WIRES, pinPort, portPin, type Port } from './wiring.js';

/**
 * Read once: avr8js's CommonJS build hands its exports out through getters,
 * and a loader that reads the import on every call (vitest does) would pay
 * for one on every instruction, about half the emulator's speed
 */
const runInstruction = avrInstruction;

/** The opcode of SLEEP */
const SLEEP = 0x9588;
/** SMCR, whose bit 0 (SE) lets SLEEP sleep */
const SMCR = 0x53;
/** The ATmega328P's SRAM, 2 KB, so the data space ends at RAMEND 0x8FF as on the chip */
export const SRAM_BYTES = 0x800;

/** The next clock event the CPU has queued; avr8js keeps it private */
interface ClockEvents {
  nextClockEvent: { cycles: number } | null;
}

export class Board {
  readonly cpu: CPU;
  readonly adc: AVRADC;
  readonly twi: AVRTWI;
  readonly usart: AVRUSART;
  /** Each pin's levels over the run */
  readonly pins: PinTrace[];
  private readonly ports: Record<Port, AVRIOPort>;
  /**
   * What the world drives on each pin, for when the chip reads it, or -1 while
   * it drives nothing: then an input reads its pull-up, high when the program
   * set its PORT bit (avr8js doesn't model the pull-ups) and low otherwise
   */
  private readonly driven = new Int8Array(PIN_COUNT).fill(-1);
  /** Between a SLEEP and the interrupt that ends it */
  private asleep = false;

  /**
   * `budget` is for the pins the chip drives, `worldBudget` for the pins a
   * part drives into the board (the wires that come in): a sensor answering
   * all run long spends only its own, so it can't leave the LED or the
   * motors' pins unrecorded
   */
  constructor(program: Uint16Array, budget: EntryBudget, worldBudget: EntryBudget = budget) {
    const cpu = new CPU(program, SRAM_BYTES);
    this.cpu = cpu;
    this.ports = {
      B: new AVRIOPort(cpu, portBConfig),
      C: new AVRIOPort(cpu, portCConfig),
      D: new AVRIOPort(cpu, portDConfig),
    };
    for (const config of [timer0Config, timer1Config, timer2Config]) new AVRTimer(cpu, config);
    this.usart = new AVRUSART(cpu, usart0Config, CLOCK_HZ);
    this.adc = new AVRADC(cpu, adcConfig);
    this.twi = new AVRTWI(cpu, twiConfig, CLOCK_HZ);
    new AVRSPI(cpu, spiConfig, CLOCK_HZ);
    new AVREEPROM(cpu, new EEPROMMemoryBackend(1024), eepromConfig);
    new AVRWatchdog(cpu, watchdogConfig, new AVRClock(cpu, CLOCK_HZ, clockConfig));
    this.pins = Array.from(
      { length: PIN_COUNT },
      (_, pin) => new PinTrace(WIRES[pin]?.direction === 'in' ? worldBudget : budget),
    );
    for (const port of ['B', 'C', 'D'] as const) {
      this.ports[port].addListener(() => this.readPort(port));
    }
  }

  /** The pin's level: what the chip drives on an output, what the world drives on an input */
  level(pin: number): 0 | 1 {
    return this.pins[pin].level;
  }

  /** Whether the program made the pin an output */
  isOutput(pin: number): boolean {
    const { port, bit } = pinPort(pin);
    return (this.cpu.data[this.ports[port].portConfig.DDR] & (1 << bit)) !== 0;
  }

  /**
   * The world puts a level on the pin, as a switch or a sensor would, at
   * `cycle`: the clock event that calls this runs after the instruction that
   * passed it, so the trace keeps the time it was meant for
   */
  drive(pin: number, level: 0 | 1, cycle = this.cpu.cycles): void {
    const { port, bit } = pinPort(pin);
    this.driven[pin] = level;
    this.ports[port].setPin(bit, level === 1);
    if (!this.isOutput(pin)) this.pins[pin].set(level, cycle);
  }

  /**
   * Runs one instruction and what is due after it, or, while the chip sleeps,
   * jumps the clock to its next event (never past `limit`): the emulator takes
   * SLEEP for a NOP, so this is what makes the chip wait for an interrupt as a
   * real one does, without counting every cycle of the nap.
   */
  step(limit: number): void {
    const { cpu } = this;
    if (this.asleep) {
      const before = cpu.pc;
      const next = (cpu as unknown as ClockEvents).nextClockEvent?.cycles ?? Infinity;
      cpu.cycles = Math.max(cpu.cycles, Math.min(next, limit));
      cpu.tick();
      // Woken by an interrupt it took, or, with interrupts off, by one waiting
      if (cpu.pc !== before || this.interruptWaiting()) this.asleep = false;
      return;
    }
    const sleeps = cpu.progMem[cpu.pc] === SLEEP && (cpu.data[SMCR] & 1) !== 0;
    runInstruction(cpu);
    const after = cpu.pc;
    cpu.tick();
    // An interrupt already waiting wakes it at once, taken or, with interrupts off, not
    if (sleeps && cpu.pc === after && !this.interruptWaiting()) this.asleep = true;
  }

  /** An interrupt is flagged and enabled while interrupts are off: it wakes the chip without being taken */
  private interruptWaiting(): boolean {
    return !this.cpu.interruptsEnabled && this.cpu.nextInterrupt >= 0;
  }

  /** A port's pins after the chip wrote it */
  private readPort(port: Port): void {
    const io = this.ports[port];
    const ddr = this.cpu.data[io.portConfig.DDR];
    for (let bit = 0; bit < 8; bit++) {
      const pin = portPin(port, bit);
      if (pin === null) continue;
      const out = (ddr & (1 << bit)) !== 0;
      let level: 0 | 1;
      if (out) {
        // pinState says High or Low for an output, a timer's PWM included
        level = io.pinState(bit) === PinState.High ? 1 : 0;
      } else if (this.driven[pin] >= 0) {
        level = this.driven[pin] as 0 | 1;
      } else {
        level = io.pinState(bit) === PinState.InputPullUp ? 1 : 0;
        io.setPin(bit, level === 1);
      }
      this.pins[pin].set(level, this.cpu.cycles);
    }
  }
}
