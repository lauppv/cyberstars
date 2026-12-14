import { describe, it, expect } from 'vitest';
import { parseSignal, type Signal } from './parseSignal';

function signal(source: string): Signal {
  const read = parseSignal(source);
  if (!('signal' in read)) throw new Error(read.problem);
  return read.signal;
}

describe('parseSignal', () => {
  it('lays two signals out in time, filling the open level to the longest line', () => {
    const read = signal(
      'caption: The sensor answers.\nTRIG: LOW 100us, HIGH [10us], LOW\nECHO: LOW 460us, HIGH [1.2ms], LOW 340us\n',
    );
    expect(read.caption).toBe('The sensor answers.');
    expect(read.length).toBe(2000);
    const [trig, echo] = read.frames[0].lines;
    expect(trig).toEqual({
      name: 'TRIG',
      words: 'LOW 100 µs, HIGH 10 µs, LOW',
      segments: [
        { level: 0, start: 0, end: 100 },
        { level: 1, start: 100, end: 110, label: '10 µs' },
        { level: 0, start: 110, end: 2000 },
      ],
    });
    expect(echo.segments.map((s) => [s.start, s.end])).toEqual([
      [0, 460],
      [460, 1660],
      [1660, 2000],
    ]);
  });

  it('ends every closed line exactly where the frame does, whatever floating point adds', () => {
    const read = signal('A: HIGH 0.1us, LOW 0.2us\nB: HIGH 0.3us');
    const ends = read.frames[0].lines.map((l) => l.segments[l.segments.length - 1].end);
    expect(ends).toEqual([read.length, read.length]);
  });

  it('plays a group its times, writing its lengths on the first time only', () => {
    const [line] = signal('SPEED: (HIGH [0.5ms], LOW 1.5ms) x3').frames[0].lines;
    expect(line.words).toBe('(HIGH 0.5 ms, LOW 1.5 ms) × 3');
    expect(line.segments).toHaveLength(6);
    expect(line.segments.filter((s) => s.label).map((s) => s.start)).toEqual([0]);
    expect(line.segments[5]).toEqual({ level: 0, start: 4500, end: 6000 });
  });

  it('reads steps, each with its caption and the same signals, the longest setting the length', () => {
    const read = signal(
      'step: A quarter.\nSPEED: (HIGH 0.5ms, LOW 1.5ms) x2\nstep: All the time.\nSPEED: HIGH 1s',
    );
    expect(read.caption).toBeUndefined();
    expect(read.frames.map((f) => [f.caption, f.length])).toEqual([
      ['A quarter.', 4000],
      ['All the time.', 1_000_000],
    ]);
    expect(read.length).toBe(1_000_000);
  });

  it('takes a pin by its number as a name', () => {
    expect(signal('13: HIGH 1s, LOW 1s').frames[0].lines[0].name).toBe('13');
    expect(signal('A0: LOW 2ms').frames[0].lines[0].name).toBe('A0');
  });

  it.each([
    ['', 'it has no signal'],
    ['caption: Only words.', 'it has no signal'],
    ['TRIG HIGH 10us', '"TRIG HIGH 10us" must start with a name and a colon'],
    ['trig: HIGH 1ms', 'trig must be a name in capitals of at most 8, as TRIG or A0'],
    ['20: HIGH 1ms', "there's no pin 20 on the board"],
    ['A7: HIGH 1ms', "there's no pin A7 on the board"],
    ['TRIG: HIGH 10', 'TRIG: "HIGH 10" must read as "HIGH 10us", "LOW [2ms]" or a last "LOW"'],
    [
      'TRIG: HIGH [10us',
      'TRIG: "HIGH [10us" must read as "HIGH 10us", "LOW [2ms]" or a last "LOW"',
    ],
    ['TRIG: HIGH 0us', 'TRIG: "HIGH 0us" lasts no time'],
    ['TRIG: LOW, HIGH 1ms', 'TRIG: only the last level of a line may go without a length'],
    ['TRIG: (HIGH 1ms, LOW 1ms) x1', 'TRIG: a group plays 2 to 50 times'],
    ['TRIG: (HIGH 1ms, LOW) x2', 'TRIG: every level of a group needs a length'],
    ['TRIG: (HIGH 1ms x2', 'TRIG: "(HIGH 1ms x2" must read as "(HIGH 1ms, LOW 1ms) x4"'],
    [
      'TRIG: (HIGH 1us, LOW 1us) x50, (HIGH 1us, LOW 1us) x50, LOW 1us',
      'TRIG: a line has more than 200 levels',
    ],
    ['TRIG: HIGH 1ms\nTRIG: LOW 1ms', 'TRIG is there twice'],
    ['A: LOW 1ms\nB: LOW 1ms\nC: LOW 1ms\nD: LOW 1ms\nE: LOW 1ms', 'it has more than 4 signals'],
    ['TRIG: HIGH 1ms, LOW', "TRIG's last level has no time left to last"],
    [
      'TRIG: HIGH 2ms\nECHO: LOW 3ms',
      "TRIG lasts 2 ms but ECHO 3 ms: make them as long, or leave TRIG's last level without a length",
    ],
    ['TRIG: HIGH 1ms\ncaption: Late.', 'its caption comes once, on the first line'],
    ['caption:\nTRIG: HIGH 1ms', 'its caption has no words'],
    [`caption: ${'a'.repeat(281)}\nTRIG: HIGH 1ms`, 'its caption is longer than 280 characters'],
    ['TRIG: HIGH 1ms\nstep: Late.\nTRIG: LOW 1ms', 'with steps, every step starts with step:'],
    ['step:\nTRIG: HIGH 1ms', 'step 1 has no caption'],
    [`step: ${'a'.repeat(141)}\nTRIG: HIGH 1ms`, "step 1's caption is longer than 140 characters"],
    ['step: One.\nTRIG: HIGH 1ms', 'it needs 2 to 12 steps'],
    ['step: One.\nTRIG: HIGH 1ms\nstep: Two.', 'step 2 has no signal'],
    [
      'step: One.\nTRIG: HIGH 1ms\nstep: Two.\nECHO: HIGH 1ms',
      'step 2 must draw the same signals as step 1: TRIG',
    ],
    [
      'step: One.\nTRIG: HIGH 1ms\nstep: Two.\nTRIG: HIGH 1ms\nTRIG: LOW 1ms',
      'step 2: TRIG is there twice',
    ],
    [
      'step: One.\nTRIG: HIGH 1ms\nstep: Two.\nTRIG: HIGH 1',
      'step 2: TRIG: "HIGH 1" must read as "HIGH 10us", "LOW [2ms]" or a last "LOW"',
    ],
    [
      'step: One.\nTRIG: HIGH 1ms\nstep: Two.\nTRIG: HIGH 2s, LOW',
      "step 2: TRIG's last level has no time left to last",
    ],
  ])('names what is wrong with %j', (source, problem) => {
    expect(parseSignal(source)).toEqual({ problem });
  });

  it('writes a problem’s lengths in seconds and microseconds too', () => {
    expect(parseSignal('A: HIGH 2s\nB: HIGH 500us')).toEqual({
      problem:
        "B lasts 500 µs but A 2 s: make them as long, or leave B's last level without a length",
    });
  });
});
