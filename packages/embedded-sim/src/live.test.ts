import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { FRAME_MAX_MS, LiveRun, type Frame } from './live.js';
import { parseScenario } from './scenario.js';
import { PIN } from './wiring.js';

const sketch = (name: string) =>
  readFileSync(new URL(`../test/sketches/${name}.hex`, import.meta.url), 'utf8');

/** A clock that never moves, so every frame gets all the time it asks for */
const still = () => 0;

/** Frames of 16 ms of wall time until `seconds` of the run have played */
function playFor(run: LiveRun, seconds: number): Frame[] {
  const frames: Frame[] = [];
  while (!run.done && (frames.at(-1)?.seconds ?? 0) < seconds) {
    frames.push(run.play(16, 1000, still));
  }
  return frames;
}

describe('LiveRun', () => {
  it('plays the run in frames of real time, with each pin as the sketch drives it', () => {
    const run = new LiveRun(
      sketch('drive'),
      parseScenario({ seconds: 5, devices: ['motors', 'led'] }),
    );
    const frames = playFor(run, 1);
    const last = frames.at(-1)!;
    expect(frames[0].seconds).toBeCloseTo(0.016, 6);
    expect(last.pace).toBe(1);
    // analogWrite(5, 200): timer 0's PWM is high 200 of every 256 counts, and
    // a frame of 16 ms holds 15.6 of its periods
    expect(last.duty[PIN.MOTOR_SPEED_LEFT]).toBeCloseTo(200 / 256, 1);
    expect(last.levels[PIN.MOTOR_DIR_LEFT]).toBe(1);
    expect(last.outputs[PIN.LED]).toBe(true);
    expect(last.outputs[PIN.BUTTON]).toBe(false);
    // The LED is on for 250 ms, then off for 250 ms
    const ledAt = (s: number) => frames.find((f) => f.seconds >= s)!.levels[PIN.LED];
    expect([0.1, 0.35, 0.6, 0.85].map(ledAt)).toEqual([1, 0, 1, 0]);
    expect(last.rover.z).toBeGreaterThan(0.2);
    expect(last.rover.crashed).toBe(false);
  });

  it("says each side's speed, and which rock the rover hit", () => {
    const turning = new LiveRun(sketch('turn'), parseScenario({ seconds: 5, devices: ['motors'] }));
    const rover = playFor(turning, 1).at(-1)!.rover;
    // A second is over five times the motors' lag, so each side is near its target
    expect(rover.left).toBeCloseTo((80 / 255) * 0.9, 1);
    expect(rover.right).toBeCloseTo((200 / 255) * 0.9, 1);
    expect(rover.crashedInto).toBeNull();

    const crashing = new LiveRun(
      sketch('drive'),
      parseScenario({
        seconds: 5,
        devices: ['motors'],
        rocks: [
          { x: 30, z: 30, r: 1 },
          { x: 0, z: 1.6, r: 0.4 },
        ],
      }),
    );
    const last = playFor(crashing, 3).at(-1)!.rover;
    expect(last).toMatchObject({ crashed: true, crashedInto: 1, left: 0, right: 0 });
  });

  it('hands over what was printed once, in the frame it was printed in', () => {
    const run = new LiveRun(sketch('sleep'), parseScenario({ seconds: 2.2 }));
    const frames = playFor(run, 3);
    expect(frames.map((f) => f.serial).join('')).toBe('1\r\n2\r\n3\r\n4\r\n');
    expect(frames.filter((f) => f.serial).length).toBe(4);
    expect(frames.at(-1)!.done).toBe(true);
  });

  it('goes slower than real time when its budget runs out, never ahead', () => {
    const run = new LiveRun(sketch('drive'), parseScenario({ seconds: 5, devices: ['motors'] }));
    // Every look at the clock costs a millisecond: a budget of 4 runs a few chunks
    let ms = 0;
    const frame = run.play(40, 4, () => ms++);
    expect(frame.seconds).toBeGreaterThan(0);
    expect(frame.seconds).toBeLessThan(0.04);
    expect(frame.pace).toBeCloseTo(frame.seconds / 0.04, 6);
  });

  it('plays at most a frame’s worth after a long wait', () => {
    const run = new LiveRun(sketch('drive'), parseScenario({ seconds: 5 }));
    expect(run.play(5000, 1000, still).seconds).toBeCloseTo(FRAME_MAX_MS / 1000, 6);
  });

  it('shows the parts: a floating pin, the sensors’ voltages, the button, the last ping, the bumper', () => {
    const run = new LiveRun(
      sketch('ping'),
      parseScenario({
        seconds: 2,
        devices: ['distanceSensor', 'button', 'lightSensor', 'battery'],
        rocks: [{ x: 0, z: 2, r: 0.4 }],
        bounce: false,
      }),
    );
    let last = playFor(run, 0.2).at(-1)!;
    expect(last.floating[PIN.BUTTON]).toBe(true);
    expect(last.floating[PIN.DISTANCE_ECHO]).toBe(false);
    expect(last.analog).toEqual({ light: 3, battery: 4.1 });
    expect(last.ping!.seconds).toBeGreaterThan(0.05);
    expect(last.ping!.hit!.z).toBeCloseTo(1.6, 2);
    expect(last.pressed).toBe(false);
    expect(last.rover.bumping).toBe(false);
    run.press(true);
    last = playFor(run, 0.25).at(-1)!;
    expect(last.pressed).toBe(true);
    expect(last.levels[PIN.BUTTON]).toBe(0);
    expect(last.floating[PIN.BUTTON]).toBe(false);
    run.press(false);
    last = playFor(run, 0.3).at(-1)!;
    expect(last.pressed).toBe(false);
    expect(last.floating[PIN.BUTTON]).toBe(true);
  });

  it('shows the gyroscope, the line sensor, the battery, the tilt and a deep sleep', () => {
    const run = new LiveRun(
      sketch('line-follow'),
      parseScenario({
        seconds: 5,
        devices: ['motors', 'gyro', 'lineSensor'],
        hills: [{ x: 20, z: 0, r: 40, height: 6.8 }],
        line: { parts: [{ straight: 3 }] },
        power: { capacity: 1 },
      }),
    );
    const last = playFor(run, 0.5).at(-1)!;
    expect(last.line).toBeGreaterThanOrEqual(0.4);
    expect(last.line).toBeLessThanOrEqual(4.6);
    expect(last.gyro!.roll).toBeCloseTo(last.rover.roll, 9);
    expect(last.rover.roll).toBeLessThan(-10);
    expect(last.rover.y).toBeGreaterThan(0);
    expect(last.rover.tipped).toBe(false);
    expect(last.battery!.charge).toBeLessThan(1);
    expect(last.battery!.drawing.motors).toBeGreaterThan(200);
    expect(last.asleep).toBeNull();

    const sleeper = new LiveRun(sketch('deep-sleep'), parseScenario({ seconds: 5 }));
    const frame = playFor(sleeper, 0.5).at(-1)!;
    expect(frame.asleep).toBe('deep');
    expect([frame.line, frame.gyro, frame.battery]).toEqual([null, null, null]);
  });

  it('sends a line typed in the serial monitor to the sketch', () => {
    const run = new LiveRun(sketch('orders'), parseScenario({ seconds: 5 }));
    playFor(run, 0.1);
    run.send('LEFT');
    const serial = playFor(run, 0.3)
      .map((frame) => frame.serial)
      .join('');
    expect(serial).toBe('got LEFT\r\n');
  });
});
