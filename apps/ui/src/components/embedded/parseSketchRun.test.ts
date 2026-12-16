import { describe, it, expect } from 'vitest';
import { isSketchRun, parseSketchRun } from './parseSketchRun';

const read = (line: string) => parseSketchRun(line.split(' '));

describe('parseSketchRun', () => {
  it('wires the parts it names, for ten seconds unless it says', () => {
    expect(read('run led')).toMatchObject({ scenario: { seconds: 10, devices: ['led'] } });
    expect(read('run led button 20s')).toMatchObject({
      scenario: { seconds: 20, devices: ['led', 'button'] },
    });
    expect(read('run')).toMatchObject({ scenario: { devices: [] } });
  });

  it('puts a rock ahead and sets what the sensors meet', () => {
    expect(read('run motors distanceSensor rock=1.5')).toMatchObject({
      scenario: { rocks: [{ x: 0, z: 1.5, r: 0.4 }] },
    });
    expect(read('run temperatureSensor temperature=-12.5')).toMatchObject({
      scenario: { temperature: [{ value: -12.5 }] },
    });
  });

  it.each([
    ['run lamp', '"lamp" isn\'t a part, a length or a setting it knows'],
    ['run wind=3', '"wind=3" isn\'t a part, a length or a setting it knows'],
    ['run led led', 'devices names one twice'],
    ['run led 90s', 'seconds must be a number from 0.001 to 60'],
    ['run motors rock=0.5', 'rocks[0] is on the rover at its start'],
  ])('names what is wrong with %j', (line, problem) => {
    expect(read(line)).toEqual({ problem });
  });
});

describe('isSketchRun', () => {
  it('is a fence whose first word is run', () => {
    expect(isSketchRun(['run', 'led'])).toBe(true);
    expect(isSketchRun([])).toBe(false);
    expect(isSketchRun(['preview'])).toBe(false);
  });
});
