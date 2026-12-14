import { describe, it, expect } from 'vitest';
import { parseSignal, type Signal } from './parseSignal';
import { edges, timeScale } from './signalLayout';

function signal(source: string): Signal {
  const read = parseSignal(source);
  if (!('signal' in read)) throw new Error(read.problem);
  return read.signal;
}

describe('timeScale', () => {
  it('runs time to scale when every stretch is wide enough', () => {
    const read = signal('LED: HIGH 1s, LOW 1s');
    const x = timeScale(read.frames[0], read.length, 200, 6);
    expect([0, 500_000, 1_000_000, 2_000_000].map(x)).toEqual([0, 50, 100, 200]);
  });

  it('gives a stretch too short to see its least width, the same on every line', () => {
    const read = signal('TRIG: LOW 100us, HIGH 10us, LOW\nECHO: LOW 110us, HIGH 890us');
    const x = timeScale(read.frames[0], read.length, 300, 6);
    // 30 + 6 (instead of 3) + 267 pixels, fitted back into 300
    expect(x(110) - x(100)).toBeCloseTo(6 * (300 / 303), 5);
    expect(x(1000)).toBeCloseTo(300, 5);
    expect(x(100)).toBeLessThan(x(110));
  });

  it('keeps the scale of the longest frame, so a shorter one ends early', () => {
    const read = signal('step: Short.\nA: HIGH 1ms\nstep: Long.\nA: HIGH 2ms');
    expect(timeScale(read.frames[0], read.length, 100, 6)(1000)).toBeCloseTo(50, 5);
  });
});

describe('edges', () => {
  it('lists the moments any line changes level, once each', () => {
    const read = signal('A: LOW 1ms, HIGH 1ms, HIGH 1ms, LOW\nB: LOW 1ms, HIGH 3ms, LOW 1ms');
    expect(edges(read.frames[0])).toEqual([1000, 3000, 4000]);
  });
});
