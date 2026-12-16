// Real sketches, built by the build endpoint's image (test/build-sketches.sh),
// run on the emulated chip in the rover's world.

import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import type { PinEntry } from './pin-trace.js';
import { MAX_SPEED, TRACK } from './rover.js';
import { parseScenario } from './scenario.js';
import { SERIAL_MAX, SERIAL_TAIL, Simulation, simulate, type Report } from './simulation.js';
import { CLOCK_HZ, PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

const pinEntries = (report: Report, pin: number): PinEntry[] =>
  report.pins.find((p) => p.pin === pin)?.entries ?? [];

const seconds = (cycles: number) => cycles / CLOCK_HZ;

describe('Simulation', () => {
  it('drives forward into the rock in front and stops there', () => {
    const report = simulate(
      sketch('drive'),
      parseScenario({ seconds: 2, devices: ['motors', 'led'], rocks: [{ x: 0, z: 1.6, r: 0.4 }] }),
    );
    expect(report.rover.crash).toMatchObject({ x: 0, rock: 0 });
    // The body's front (0.45 m ahead of its middle) stops at the rock's edge
    expect(report.rover.crash!.z).toBeCloseTo(1.6 - 0.4 - 0.45, 1);
    expect(seconds(report.rover.crash!.at)).toBeGreaterThan(0.8);
    expect(report.events).toEqual([{ at: report.rover.crash!.at, kind: 'crash', rock: 0 }]);
    expect(report.rover.path.at(-1)).toMatchObject({ z: report.rover.crash!.z, heading: 0 });
    // PWM on 5 and 6 is one stretch each: timer 0's period, duty 200/256
    for (const pin of [PIN.MOTOR_SPEED_LEFT, PIN.MOTOR_SPEED_RIGHT]) {
      expect(pinEntries(report, pin)).toEqual([
        expect.objectContaining({ period: expect.closeTo(16384, 0), high: 12800 }),
      ]);
    }
    const [led] = pinEntries(report, PIN.LED);
    expect(led).toMatchObject({ period: expect.closeTo(CLOCK_HZ / 2, -4) });
  });

  it('turns as the two PWM speeds say', () => {
    const simulation = new Simulation(
      sketch('turn'),
      parseScenario({ seconds: 1.6, devices: ['motors'] }),
    );
    simulation.runFor(0.8);
    const before = simulation.rover.heading;
    simulation.runFor(0.5);
    expect(simulation.done).toBe(false);
    // Duty 80/256 on the left and 200/256 on the right: it turns left
    const expected = (((80 / 256 - 200 / 256) * MAX_SPEED) / TRACK) * 0.5;
    expect(simulation.rover.heading - before).toBeCloseTo(expected, 2);
    simulation.runFor(5);
    expect(simulation.done).toBe(true);
    // It stops on the first instruction that reaches the end
    expect(simulation.cycle - 1.6 * CLOCK_HZ).toBeGreaterThanOrEqual(0);
    expect(simulation.cycle - 1.6 * CLOCK_HZ).toBeLessThan(5);
    expect(simulation.report().serial).toBe('L80 R200\r\n');
  });

  it('backs up while the direction pins are low, and stops with the PWM', () => {
    const report = simulate(sketch('back'), parseScenario({ seconds: 2.2, devices: ['motors'] }));
    const last = report.rover.path.at(-1)!;
    expect(last.z).toBeLessThan(-0.3);
    expect(last.x).toBe(0);
    expect(report.rover.distance).toBeCloseTo(-last.z, 2);
    expect(seconds(last.at)).toBeLessThan(2.1);
  });

  it('ends the path where the rover stands, between two of its 100 ms points', () => {
    const report = simulate(sketch('drive'), parseScenario({ seconds: 1.05, devices: ['motors'] }));
    const last = report.rover.path.at(-1)!;
    expect(seconds(last.at)).toBeGreaterThan(1.04);
    expect(last.z).toBeCloseTo(report.rover.distance, 3);
  });

  it('leaves the rover still without motors wired', () => {
    const report = simulate(sketch('drive'), parseScenario({ seconds: 0.3, devices: ['led'] }));
    expect(report.rover.path).toEqual([{ at: 0, x: 0, z: 0, heading: 0 }]);
  });

  it('drives a pin from outside when the scenario says, and the program reads it', () => {
    const report = simulate(
      sketch('mirror'),
      parseScenario({
        seconds: 0.4,
        events: [
          // Driven from the start, so it never floats
          { at: 0, pin: PIN.BUTTON, level: 0 },
          { at: 0.1, pin: PIN.BUTTON, level: 1 },
          { at: 0.3, pin: PIN.BUTTON, level: 0 },
        ],
      }),
    );
    expect(pinEntries(report, PIN.BUTTON)).toEqual([
      { at: 0.1 * CLOCK_HZ, level: 1 },
      { at: 0.3 * CLOCK_HZ, level: 0 },
    ]);
    const led = pinEntries(report, PIN.LED) as { at: number; level: 0 | 1 }[];
    expect(led.map((e) => e.level)).toEqual([1, 0]);
    // The core's digitalRead and digitalWrite take a few microseconds each
    expect(seconds(led[0].at) - 0.1).toBeLessThan(50e-6);
    expect(seconds(led[1].at) - 0.3).toBeLessThan(50e-6);
  });

  it('takes events at the same time in the order the scenario lists them, the last one winning', () => {
    const simulation = new Simulation(
      sketch('mirror'),
      parseScenario({
        seconds: 0.2,
        events: [
          { at: 0.1, pin: PIN.BUTTON, level: 1 },
          { at: 0.1, pin: PIN.BUTTON, level: 0 },
        ],
      }),
    );
    simulation.runUntil(simulation.end);
    expect(simulation.board.level(PIN.BUTTON)).toBe(0);
  });

  it('reads an input with its pull-up on high until the world drives it low', () => {
    const report = simulate(
      sketch('pullup'),
      parseScenario({ seconds: 0.2, events: [{ at: 0.1, pin: PIN.BUTTON, level: 0 }] }),
    );
    const led = pinEntries(report, PIN.LED) as { at: number; level: 0 | 1 }[];
    expect(led.map((e) => e.level)).toEqual([1, 0]);
    expect(seconds(led[0].at)).toBeLessThan(0.01);
    expect(seconds(led[1].at) - 0.1).toBeLessThan(50e-6);
  });

  it('leaves the LED dark on a pull-up alone, when the sketch forgot pinMode', () => {
    const simulation = new Simulation(
      sketch('no-pinmode'),
      parseScenario({ seconds: 0.5, devices: ['led', 'motors'] }),
    );
    simulation.runFor(0.05);
    // The pin is still an input, held high by its pull-up for the chip to read
    expect(simulation.board.isOutput(PIN.LED)).toBe(false);
    expect(simulation.board.floats(PIN.LED)).toBe(false);
    simulation.runUntil(simulation.end);
    const report = simulation.report();
    expect(pinEntries(report, PIN.LED)).toEqual([]);
    // A wire a part only reads is high on its pull-up
    expect(pinEntries(report, PIN.MOTOR_DIR_LEFT).map((e) => 'level' in e && e.level)).toEqual([1]);
  });

  it('reads noise on an input nothing drives and no pull-up holds, the same for the same seed', () => {
    const ledOf = (seed: number) =>
      pinEntries(simulate(sketch('mirror'), parseScenario({ seconds: 0.3, seed })), PIN.LED);
    const led = ledOf(1);
    // About one change every 1.5 ms, held by the pin a random time up to 3 ms
    expect(led.length).toBeGreaterThan(100);
    expect(led.length).toBeLessThan(400);
    expect(ledOf(1)).toEqual(led);
    expect(ledOf(2)).not.toEqual(led);
    // The pin's own trace shows no level on it
    const report = simulate(sketch('mirror'), parseScenario({ seconds: 0.3 }));
    expect(pinEntries(report, PIN.BUTTON)).toEqual([]);
  });

  it('floats again when the world lets go, unless the pull-up holds it', () => {
    const run = (name: string) => {
      const simulation = new Simulation(sketch(name), parseScenario({ seconds: 0.4 }));
      simulation.runFor(0.05);
      simulation.board.drive(PIN.BUTTON, 0);
      simulation.runFor(0.1);
      simulation.board.release(PIN.BUTTON);
      const changesBefore = simulation.report().pins.find((p) => p.pin === PIN.LED)!.entries.length;
      simulation.runFor(0.1);
      const changesAfter = simulation.report().pins.find((p) => p.pin === PIN.LED)!.entries.length;
      return { simulation, changesBefore, changesAfter };
    };
    const floating = run('mirror');
    expect(floating.simulation.board.floats(PIN.BUTTON)).toBe(true);
    expect(floating.changesAfter - floating.changesBefore).toBeGreaterThan(20);
    const held = run('pullup');
    expect(held.simulation.board.floats(PIN.BUTTON)).toBe(false);
    expect(held.simulation.board.level(PIN.BUTTON)).toBe(1);
    expect(held.simulation.board.level(PIN.LED)).toBe(1);
    expect(held.changesAfter - held.changesBefore).toBe(1);
  });

  it('closes the bumper on a slow touch, and opens it as the rover backs away', () => {
    // The rock as near as a scenario lets it stand, 21 cm ahead of the bumper:
    // the touch comes after a second, and every second of this busy sketch is
    // ten on a runner that measures coverage
    const scenario = {
      seconds: 1.8,
      devices: ['motors', 'bumper'],
      rocks: [{ x: 0, z: 1.06, r: 0.4 }],
    };
    const report = simulate(sketch('creep'), parseScenario(scenario));
    expect(report.serial).toBe('bump\r\n');
    expect(report.rover.crash).toBeNull();
    expect(report.events).toEqual([{ at: expect.any(Number), kind: 'bump', rock: 0 }]);
    const [{ at }] = report.events;
    const bumper = pinEntries(report, PIN.BUMPER) as { at: number; level: 0 | 1 }[];
    // The pull-up, the touch, then backing away
    expect(bumper.map((e) => e.level)).toEqual([1, 0, 1]);
    expect(bumper[1].at).toBe(at);
    // Clear by a centimetre, backing at a quarter of full speed after the motors turn round
    expect(seconds(bumper[2].at - at)).toBeLessThan(0.2);
    expect(report.rover.path.at(-1)!.z).toBeLessThan(1.06 - 0.4 - 0.45 - 0.05);
    // Without a bumper the same touch is a crash, and the run can end there
    const bare = simulate(
      sketch('creep'),
      parseScenario({ ...scenario, seconds: 1.2, devices: ['motors'] }),
    );
    expect(bare.rover.crash).toMatchObject({ rock: 0 });
    expect(bare.serial).toBe('');
  });

  it('tells a listener every character printed, past the cap the report keeps', () => {
    const simulation = new Simulation(sketch('noisy'), parseScenario({ seconds: 2 }));
    let heard = '';
    simulation.onSerial = (char) => (heard += char);
    simulation.runUntil(simulation.end);
    const report = simulation.report();
    expect(report.serialTruncated).toBe(true);
    expect(heard.length).toBeGreaterThan(SERIAL_MAX);
    expect(heard.startsWith(report.serial)).toBe(true);
    // The tail is the newest, not the report's first
    expect(report.serialTail).toHaveLength(SERIAL_TAIL);
    expect(heard.endsWith(report.serialTail)).toBe(true);
  });

  it('sleeps until the timer wakes it, keeping time', () => {
    const report = simulate(sketch('sleep'), parseScenario({ seconds: 2.2 }));
    expect(report.serial).toBe('1\r\n2\r\n3\r\n4\r\n');
    const led = pinEntries(report, PIN.LED) as { at: number }[];
    expect(led.map((e) => Math.round(seconds(e.at) * 100) / 100)).toEqual([0.5, 1, 1.5, 2]);
  });

  it('reports the rover tipping over on a steep hill, where it stops', () => {
    const report = simulate(
      sketch('drive'),
      parseScenario({
        seconds: 2,
        devices: ['motors'],
        // Its foot half a metre ahead, steep from the start
        hills: [{ x: 0, z: 3.5, r: 3, height: 4 }],
      }),
    );
    const tipped = report.rover.tipped!;
    expect(tipped.z).toBeGreaterThan(0.5);
    expect(tipped.z).toBeLessThan(1);
    expect(report.rover.crash).toBeNull();
    expect(report.events).toEqual([{ at: tipped.at, kind: 'tip' }]);
    expect(report.rover.path[report.rover.path.length - 1]).toMatchObject({ z: tipped.z });
  });

  const gyroLines = (hills: object[]) =>
    simulate(
      sketch('gyro'),
      parseScenario({
        seconds: 2.5,
        devices: ['motors', 'gyro'],
        gyro: { drift: 0.3, noise: 0 },
        hills,
      }),
    )
      .serial.trim()
      .split('\r\n');

  it('answers a sketch on the I2C bus as the gyroscope, at its address only', () => {
    const [missing, whoAmI, level, turn] = gyroLines([]);
    // Wire's "no answer to the address"
    expect(missing).toBe('2');
    expect(whoAmI).toBe('52');
    expect(level).toBe('0');
    // Tenths of °/s: 0.4 of full speed between the sides, and the drift
    const rate = ((0.4 * MAX_SPEED) / TRACK) * (180 / Math.PI) + 0.3;
    expect(Number(turn)).toBeCloseTo(rate * 10, -1);
  });

  it('tells a sketch the roll of a rover standing on a side slope', () => {
    // Its right side up the flank of a hill east of it, about 15°
    const [, , roll] = gyroLines([{ x: 20, z: 0, r: 40, height: 6.8 }]);
    expect(Number(roll)).toBeCloseTo((-Math.atan((6.8 * Math.PI) / 80) * 1800) / Math.PI, -1);
  });

  // The flank of a wide hill to the west, falling about 20° to the rover's right
  const sideSlope = {
    seconds: 2.5,
    devices: ['motors', 'gyro'],
    hills: [{ x: -60, z: 0, r: 120, height: 27.8 }],
  };

  it('drifts off its heading on a side slope with both sides driven the same', () => {
    const straight = simulate(sketch('drive'), parseScenario(sideSlope));
    // The nose swings downhill, to its right
    expect(straight.rover.path.at(-1)!.heading).toBeGreaterThan(20);
  });

  it('holds its heading on the same slope steering by the gyroscope', () => {
    const held = simulate(sketch('gyro-hold'), parseScenario(sideSlope));
    const worst = Math.max(...held.rover.path.map((point) => Math.abs(point.heading)));
    expect(worst).toBeLessThan(3);
    expect(held.rover.distance).toBeGreaterThan(1);
    expect(held.rover.tipped).toBeNull();
  });

  it('leaves the bus without an answer when no gyroscope is wired', () => {
    const report = simulate(sketch('gyro'), parseScenario({ seconds: 0.2 }));
    expect(report.serial.split('\r\n')[1]).toBe('FFFFFFFF');
  });

  it('follows the line along its edge to its end, reading it on A3', () => {
    const report = simulate(
      sketch('line-follow'),
      parseScenario({
        seconds: 3,
        devices: ['motors', 'lineSensor'],
        line: { parts: [{ straight: 0.4 }, { turn: 45, radius: 1.2 }, { straight: 0.4 }] },
      }),
    );
    const line = report.line!;
    expect(line.length).toBeCloseTo(0.8 + 0.3 * Math.PI, 2);
    // The line starts under the rover, so the sensor is over it from the first moment
    expect(line.touched).toBe(0);
    expect(line.end).not.toBeNull();
    expect(line.reached).toBeGreaterThan(line.length - 0.1);
    // On its edge: the spot's middle at most a spot from the line's edge
    expect(line.wander).toBeLessThan(0.05 + 0.06);
  });

  it('notes a sensor that never comes over the line', () => {
    const report = simulate(
      sketch('drive'),
      parseScenario({
        seconds: 1,
        devices: ['motors', 'lineSensor'],
        line: { from: { x: 3, z: 0 }, parts: [{ straight: 5 }] },
      }),
    );
    expect(report.line).toMatchObject({ touched: null, reached: 0, end: null, wander: 0 });
  });

  describe('on a battery that runs down', () => {
    // 36 mA·s: a chip awake all along (15 mA) lasts 2.4 s. A night far shorter
    // than a lesson's, since the chip awake is what a test waits for
    const night = (devices: string[] = []) =>
      parseScenario({ seconds: 6, devices, power: { capacity: 0.01 } });

    it('lives through the night asleep in power-down, woken by the watchdog', () => {
      const report = simulate(sketch('deep-sleep'), night());
      expect(report.cycles).toBe(6 * CLOCK_HZ);
      expect(report.battery!.empty).toBeNull();
      expect(report.battery!.charge).toBeGreaterThan(0.95);
      expect(report.serial.trim().split('\r\n')).toHaveLength(5);
    });

    it('runs out waiting in delay, which ends the run there', () => {
      const report = simulate(sketch('night-delay'), night());
      const empty = report.battery!.empty!;
      expect(seconds(empty)).toBeCloseTo(36 / 15, 1);
      expect(report.cycles - empty).toBeLessThan(100);
      expect(report.battery!.charge).toBe(0);
      expect(report.events).toEqual([{ at: empty, kind: 'empty' }]);
      expect(report.serial.trim().split('\r\n')).toHaveLength(2);
    });

    it('counts what the LED and the sensors draw when they are wired', () => {
      const asleep = simulate(sketch('deep-sleep'), night(['led']));
      // The LED (15 mA) is lit every other 1.024 s from the first wake, so its
      // 2.4 s of light end 0.35 s into the third lit stretch, which starts at 5.12 s
      expect(seconds(asleep.battery!.empty!)).toBeCloseTo(5.12 + 0.35, 0);
      const simulation = new Simulation(sketch('deep-sleep'), night(['gyro']));
      simulation.runFor(1);
      expect(simulation.battery!.drawing).toEqual({ chip: 0.01, motors: 0, led: 0, sensors: 3 });
    });

    it('draws 1 mA in a light sleep, between idle and power-down', () => {
      // ldi r16, <SE, standby>; out SMCR, r16; sleep; back to the sleep
      const program = new Uint16Array(0x4000);
      program.set([0xe00d, 0xbf03, 0x9588, 0xcffe]);
      const simulation = new Simulation(program, night());
      simulation.runFor(0.01);
      expect(simulation.battery!.drawing.chip).toBe(1);
    });

    it('puts the voltage of its charge on A2', () => {
      const simulation = new Simulation(
        sketch('deep-sleep'),
        parseScenario({ seconds: 1, devices: ['battery'], power: { capacity: 1, charge: 0.5 } }),
      );
      expect(simulation.analog.volts.battery).toBeCloseTo(7.5 / 2, 3);
    });
  });

  it('takes lines from base at the baud rate, and loses those sent before serial is on', () => {
    const report = simulate(
      sketch('orders'),
      parseScenario({
        seconds: 1,
        messages: [
          { at: 0, text: 'LOST' },
          { at: 0.2, text: 'FORWARD 2' },
          { at: 0.5, text: 'STOP' },
        ],
      }),
    );
    expect(report.serial).toBe('got FORWARD 2\r\ngot STOP\r\n');
  });

  it('gives a sketch that reads too early only part of a line', () => {
    const report = simulate(
      sketch('hasty'),
      parseScenario({ seconds: 0.5, messages: [{ at: 0.1, text: 'FORWARD 2' }] }),
    );
    // 10 characters at 9600 baud take about 10 ms, one each 1.04 ms: 2 ms
    // after the first, only one more has come
    const counts = report.serial.trim().split('\r\n').map(Number);
    expect(counts[0]).toBe(2);
    expect(counts.reduce((a, b) => a + b)).toBe(10);
  });

  it('sends nothing a sketch prints without Serial.begin, and the sketch runs on', () => {
    const simulation = new Simulation(sketch('no-begin'), parseScenario({ seconds: 0.1 }));
    let heard = '';
    simulation.onSerial = (char) => (heard += char);
    simulation.runUntil(simulation.end);
    const report = simulation.report();
    expect(report.serial).toBe('');
    expect(report.serialTail).toBe('');
    expect(heard).toBe('');
    expect(simulation.board.level(PIN.LED)).toBe(1);
  });

  it('takes a line sent while it runs, as the serial monitor sends one', () => {
    const simulation = new Simulation(sketch('orders'), parseScenario({ seconds: 1 }));
    simulation.runFor(0.1);
    simulation.send('LEFT');
    simulation.runUntil(simulation.end);
    expect(simulation.report().serial).toBe('got LEFT\r\n');
  });

  it('loses what base sends while the sketch has serial off, and no more', () => {
    const simulation = new Simulation(sketch('orders'), parseScenario({ seconds: 1 }));
    const { cpu } = simulation.board;
    // UCSR0B, whose RXEN bit Serial.end() clears and Serial.begin() sets
    const UCSR0B = 0xc1;
    simulation.runFor(0.1);
    simulation.send('FORWARD 2');
    // Three characters in, at a little over a millisecond each
    simulation.runFor(0.0035);
    const on = cpu.data[UCSR0B];
    cpu.writeData(UCSR0B, on & ~0x10);
    simulation.runFor(0.05);
    cpu.writeData(UCSR0B, on);
    simulation.send('STOP');
    simulation.runUntil(simulation.end);
    // The rest of the first line never came, neither then nor ahead of the next
    expect(simulation.report().serial).toBe('got FORSTOP\r\n');
  });

  it('goes on with the world after the watchdog resets the chip', () => {
    // The watchdog set to reset the chip after 16 ms, then power-down, over and
    // over (the board test's program); r20 counts the starts
    const program = new Uint16Array(0x4000);
    program.set([
      0x9543, 0xe108, 0x9300, 0x0060, 0xe008, 0x9300, 0x0060, 0xe015, 0xbf13, 0x9588, 0xcfff,
    ]);
    const simulation = new Simulation(
      program,
      parseScenario({
        seconds: 0.5,
        events: [{ at: 0.4, pin: 8, level: 1 }],
        power: { capacity: 0.0001 },
      }),
    );
    simulation.runUntil(simulation.end);
    const report = simulation.report();
    expect(simulation.board.cpu.data[20]).toBeGreaterThan(20);
    // What the world had planned still happens, and the battery still drains:
    // half a second of deep sleep at 0.01 mA
    expect(pinEntries(report, 8)).toEqual([{ at: 0.4 * CLOCK_HZ, level: 1 }]);
    const drawn = simulation.battery!.used * 3600;
    expect(drawn).toBeGreaterThan(0.5 * 0.01 * 0.98);
    expect(drawn).toBeLessThan(0.5 * 0.01 * 1.2);
  });

  it('sleeps in power-down through the timer, until the watchdog wakes it', () => {
    const simulation = new Simulation(sketch('deep-sleep'), parseScenario({ seconds: 4.5 }));
    simulation.runUntil(simulation.end);
    const report = simulation.report();
    const lines = report.serial.trim().split('\r\n');
    expect(lines.map((line) => line.split(' ')[0])).toEqual(['1', '2', '3', '4']);
    // millis() counts only the moments awake, and a tick of its timer at each wake
    for (const line of lines) expect(Number(line.split(' ')[1])).toBeLessThan(40);
    const led = pinEntries(report, PIN.LED) as { at: number }[];
    // The watchdog's "1 s" is 128K ticks of its 128 kHz clock, as on the chip
    expect(led.map((e) => Math.round(seconds(e.at) * 100) / 100)).toEqual([1.02, 2.05, 3.07, 4.1]);
    // Nearly all of the run is spent in deep sleep
    expect(seconds(simulation.board.slept.deep)).toBeGreaterThan(4.4);
    expect(simulation.board.slept.idle).toBe(0);
  });
});
