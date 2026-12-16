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
import { CLOCK_HZ, PIN, PIN_COUNT, WIRES, pinPort, portPin, type Port } from './wiring.js';

/**
 * Read once: avr8js's CommonJS build hands its exports out through getters,
 * and a loader that reads the import on every call (vitest does) would pay
 * for one on every instruction, about half the emulator's speed
 */
const runInstruction = avrInstruction;

/** The opcode of SLEEP */
const SLEEP = 0x9588;
/** SMCR, whose bit 0 (SE) lets SLEEP sleep and bits 1-3 (SM) pick the sleep mode */
const SMCR = 0x53;
/** SREG, whose bit 7 (I) lets interrupts in */
const SREG = 0x5f;
/** ADCSRA's bits that turn the ADC on (ADEN) and start a conversion (ADSC) */
const ADEN = 0x80;
const ADSC = 0x40;

/**
 * How the chip sleeps, for what it draws meanwhile: `idle`, only the CPU
 * stopped; `light`, the clock still running for the ADC or timer 2 while the
 * rest stands still; `deep`, power-down, every clock stopped
 */
export type Sleep = 'idle' | 'light' | 'deep';

/**
 * What wakes the chip from any sleep, by vector address: INT0, INT1, the
 * three pin changes and the watchdog. Past idle the clock of timers 0 and 1
 * (millis among them) and of serial stops, so they can't wake it, as on a
 * real ATmega328P
 */
const PINS_AND_WATCHDOG = [0x02, 0x04, 0x06, 0x08, 0x0a, 0x0c];
/** Timer 2's interrupts, which keeps its clock in some sleeps */
const TIMER2 = [
  timer2Config.compAInterrupt,
  timer2Config.compBInterrupt,
  timer2Config.ovfInterrupt,
];

/**
 * The sleep modes, by SMCR's SM bits: how the chip sleeps in each and which
 * interrupts end it (null for any). ADC noise reduction also starts a
 * conversion as the chip falls asleep.
 */
const SLEEP_MODES: Record<
  number,
  { sleep: Sleep; wakes: readonly number[] | null; converts?: true }
> = {
  // Idle
  0: { sleep: 'idle', wakes: null },
  // ADC noise reduction
  1: {
    sleep: 'light',
    wakes: [...PINS_AND_WATCHDOG, ...TIMER2, adcConfig.adcInterrupt],
    converts: true,
  },
  // Power-down
  2: { sleep: 'deep', wakes: PINS_AND_WATCHDOG },
  // Power-save
  3: { sleep: 'light', wakes: [...PINS_AND_WATCHDOG, ...TIMER2] },
  // Standby: power-down with the oscillator kept running, to wake faster
  6: { sleep: 'light', wakes: PINS_AND_WATCHDOG },
  // Extended standby: power-save, likewise
  7: { sleep: 'light', wakes: [...PINS_AND_WATCHDOG, ...TIMER2] },
};
/** SM values the chip has no mode for sleep as power-down */
const POWER_DOWN = SLEEP_MODES[2];
/** The ATmega328P's SRAM, 2 KB, so the data space ends at RAMEND 0x8FF as on the chip */
export const SRAM_BYTES = 0x800;
/** A floating pin holds what it picked up for a random time up to this many cycles (3 ms) */
const FLOAT_HOLD_MAX = CLOCK_HZ * 0.003;

/** UCSR0A's flags: a byte received (RXC), sent (TXC), room to send (UDRE) */
const RXC = 0x80;
const TXC = 0x40;
const UDRE = 0x20;

/** UCSR0B's receiver enable */
const RXEN = 0x10;

/**
 * avr8js drops a byte received but not yet read whenever the sketch writes
 * UCSR0B with the receiver on, and the flags of UCSR0A whenever it writes
 * that, though on the chip a byte stays until it is read and UCSR0A's flags
 * can't be written but TXC, cleared by a 1. The Arduino core writes both with
 * every byte it prints (turning its sending interrupt on and off), so a byte
 * from base that came while the sketch printed was never read. This keeps them.
 */
function keepUsartFlags(cpu: CPU, usart: AVRUSART): void {
  const { UCSRA, UCSRB } = usart0Config;
  const writeA = cpu.writeHooks[UCSRA];
  cpu.writeHooks[UCSRA] = (value, oldValue, addr, mask) => {
    writeA(value, oldValue, addr, mask);
    cpu.data[UCSRA] |= oldValue & (RXC | UDRE | (value & TXC ? 0 : TXC));
    return true;
  };
  const received = (usart as unknown as { RXC: Parameters<CPU['setInterruptFlag']>[0] }).RXC;
  const writeB = cpu.writeHooks[UCSRB];
  cpu.writeHooks[UCSRB] = (value, oldValue, addr, mask) => {
    const waiting = (cpu.data[UCSRA] & RXC) !== 0;
    writeB(value, oldValue, addr, mask);
    // Turning the receiver off does drop it, as on the chip
    if (waiting && value & RXEN) cpu.setInterruptFlag(received);
    return true;
  };
}

/** The next clock event the CPU has queued; avr8js keeps it private */
interface ClockEvents {
  nextClockEvent: { cycles: number } | null;
}

/** The interrupts flagged and enabled, by vector address; private in avr8js too */
interface PendingInterrupts {
  pendingInterrupts: (object | null)[];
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
  /** Between a SLEEP and the interrupt that ends it, how the chip sleeps; null while awake */
  sleeping: Sleep | null = null;
  /** The interrupts that end the sleep it is in, when not any does */
  private wakes: readonly number[] = PINS_AND_WATCHDOG;
  /** The cycles the chip spent in each kind of sleep so far, for the battery */
  readonly slept: Record<Sleep, number> = { idle: 0, light: 0, deep: 0 };
  /** Hears each level the chip puts on a pin it drives, with the cycle: a part listening to that wire */
  onOutput: ((pin: number, level: 0 | 1, cycle: number) => void) | null = null;
  /** The cycle each floating pin picks up a new level at */
  private readonly floatUntil = new Float64Array(PIN_COUNT);

  /**
   * `budget` is for the pins the chip drives, `worldBudget` for the pins a
   * part drives into the board (the wires that come in): a sensor answering
   * all run long spends only its own, so it can't leave the LED or the
   * motors' pins unrecorded
   */
  constructor(
    program: Uint16Array,
    budget: EntryBudget,
    worldBudget: EntryBudget,
    /** What a floating pin reads comes from it: the run's seeded random, so a run is the same everywhere */
    private readonly random: () => number,
  ) {
    const cpu = new CPU(program, SRAM_BYTES);
    this.cpu = cpu;
    this.ports = {
      B: new AVRIOPort(cpu, portBConfig),
      C: new AVRIOPort(cpu, portCConfig),
      D: new AVRIOPort(cpu, portDConfig),
    };
    for (const config of [timer0Config, timer1Config, timer2Config]) new AVRTimer(cpu, config);
    this.usart = new AVRUSART(cpu, usart0Config, CLOCK_HZ);
    keepUsartFlags(cpu, this.usart);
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
      const address = this.ports[port].portConfig.PIN;
      cpu.readHooks[address] = () => {
        this.pickUpNoise(port);
        return cpu.data[address];
      };
    }
  }

  /** The cycles a character takes on the serial line at the baud rate the sketch set; avr8js keeps it private */
  get charCycles(): number {
    return (this.usart as unknown as { cyclesPerChar: number }).cyclesPerChar;
  }

  /** The pin's level: what the chip drives on an output, what the world drives on an input */
  level(pin: number): 0 | 1 {
    return this.pins[pin].level;
  }

  /**
   * An input nothing drives and no pull-up holds: it reads whatever it picks
   * up, high or low by chance. Its trace stays low, since no level is on it.
   */
  floats(pin: number): boolean {
    const { port, bit } = pinPort(pin);
    const mask = 1 << bit;
    const { DDR, PORT } = this.ports[port].portConfig;
    return (
      this.driven[pin] < 0 &&
      (this.cpu.data[DDR] & mask) === 0 &&
      (this.cpu.data[PORT] & mask) === 0
    );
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
   * The world lets go of the pin, as a switch that opens: it reads its
   * pull-up if the program set one, and floats if not
   */
  release(pin: number, cycle = this.cpu.cycles): void {
    const { port, bit } = pinPort(pin);
    this.driven[pin] = -1;
    const level = this.floats(pin) ? 0 : 1;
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
    if (this.sleeping === 'idle') {
      const before = cpu.pc;
      this.sleepUntil(limit);
      cpu.tick();
      // Woken by an interrupt it took, or, with interrupts off, by one waiting
      if (cpu.pc !== before || this.interruptWaiting()) this.sleeping = null;
      return;
    }
    if (this.sleeping !== null) {
      this.sleepUntil(limit);
      // The clock event runs, but an interrupt that can't wake the chip stays
      // waiting: with the I bit cleared for the tick, none is taken
      const sreg = cpu.data[SREG];
      const before = cpu.pc;
      cpu.data[SREG] = sreg & 0x7f;
      cpu.tick();
      if (cpu.pc !== before) {
        // The watchdog reset the chip: it starts again awake, its I bit off as after a reset
        this.sleeping = null;
        return;
      }
      cpu.data[SREG] = sreg;
      if (this.wakeWaiting()) {
        this.sleeping = null;
        // It wakes into the interrupt, before the instruction after SLEEP
        cpu.tick();
      }
      return;
    }
    const sleeps = cpu.progMem[cpu.pc] === SLEEP && (cpu.data[SMCR] & 1) !== 0;
    runInstruction(cpu);
    const after = cpu.pc;
    cpu.tick();
    if (!sleeps || cpu.pc !== after) return;
    const mode = SLEEP_MODES[(cpu.data[SMCR] >> 1) & 7] ?? POWER_DOWN;
    if (mode.wakes === null) {
      // An interrupt already waiting wakes it at once, taken or, with interrupts off, not
      if (!this.interruptWaiting()) this.sleeping = mode.sleep;
      return;
    }
    this.wakes = mode.wakes;
    const { ADCSRA } = adcConfig;
    const adc = cpu.data[ADCSRA];
    // Through its register's hook, as the sketch would start one
    if (mode.converts && adc & ADEN && !(adc & ADSC)) cpu.writeData(ADCSRA, adc | ADSC);
    if (!this.wakeWaiting()) this.sleeping = mode.sleep;
  }

  /** Jumps the clock to the next clock event, never past `limit`, counting the nap */
  private sleepUntil(limit: number): void {
    const { cpu } = this;
    const next = (cpu as unknown as ClockEvents).nextClockEvent?.cycles ?? Infinity;
    const to = Math.max(cpu.cycles, Math.min(next, limit));
    this.slept[this.sleeping!] += to - cpu.cycles;
    cpu.cycles = to;
  }

  /** An interrupt is flagged and enabled while interrupts are off: it wakes the chip without being taken */
  private interruptWaiting(): boolean {
    return !this.cpu.interruptsEnabled && this.cpu.nextInterrupt >= 0;
  }

  /** One of the interrupts that end the sleep it is in is flagged and enabled, interrupts on or off */
  private wakeWaiting(): boolean {
    const pending = (this.cpu as unknown as PendingInterrupts).pendingInterrupts;
    return this.wakes.some((address) => pending[address]);
  }

  /** Before the chip reads a port: each floating pin's level, picked up anew once its time is up */
  private pickUpNoise(port: Port): void {
    const io = this.ports[port];
    const now = this.cpu.cycles;
    for (let bit = 0; bit < 8; bit++) {
      const pin = portPin(port, bit);
      if (pin === null || !this.floats(pin) || now < this.floatUntil[pin]) continue;
      this.floatUntil[pin] = now + 1 + Math.floor(this.random() * FLOAT_HOLD_MAX);
      io.setPin(bit, this.random() < 0.5);
    }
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
        if (level !== this.pins[pin].level) this.onOutput?.(pin, level, this.cpu.cycles);
      } else if (this.driven[pin] >= 0) {
        level = this.driven[pin] as 0 | 1;
      } else if (io.pinState(bit) === PinState.InputPullUp) {
        // A part that reads the wire reads a pull-up as high. The LED takes its
        // current from the pin, and the pull-up's 20 to 50 kΩ let through about
        // a hundredth of it: it stays dark, its trace low
        level = pin === PIN.LED ? 0 : 1;
        io.setPin(bit, true);
      } else {
        // Floating: the chip reads what it picks up (pickUpNoise), the trace shows no level
        level = 0;
      }
      this.pins[pin].set(level, this.cpu.cycles);
    }
  }
}
