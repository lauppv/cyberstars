import { describe, it, expect } from 'vitest';
import type { Board } from './board.js';
import {
  LineSensor,
  LineShape,
  SENSOR_AHEAD,
  SPOT,
  coverage,
  linePoints,
  type Line,
} from './line.js';
import { Rover } from './rover.js';

const line: Line = {
  from: { x: 0, z: 0, heading: 0 },
  width: 0.1,
  parts: [{ straight: 2 }, { turn: 90, radius: 1 }, { straight: 1 }],
};

describe('linePoints', () => {
  it('draws straight parts and turns from the start, right for a positive turn', () => {
    const points = linePoints(line);
    const end = points[points.length - 1];
    // North 2 m, a quarter circle of 1 m to the east, then 1 m east
    expect(end.x).toBeCloseTo(2, 9);
    expect(end.z).toBeCloseTo(3, 9);
    expect(end.along).toBeCloseTo(3 + Math.PI / 2, 9);
    for (let i = 1; i < points.length; i++) {
      const step = Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
      expect(step).toBeLessThanOrEqual(0.05 + 1e-9);
    }
  });
});

describe('LineShape', () => {
  const shape = new LineShape(line);

  it('finds how far a place is from the line and how far along its nearest point is', () => {
    expect(shape.nearest(0.03, 1)).toEqual({ distance: expect.closeTo(0.03, 9), along: 1 });
    // Beside the middle of the turn, inside its arc
    const inside = shape.nearest(1 - Math.SQRT1_2 * 0.5, 2 + Math.SQRT1_2 * 0.5);
    expect(inside.distance).toBeCloseTo(0.5, 2);
    // The arc is drawn as chords, so a place well inside it reads a little short
    expect(inside.along).toBeCloseTo(2 + Math.PI / 4, 1);
  });

  it('knows no part of the line far from it', () => {
    expect(shape.nearest(10, -10).distance).toBe(Infinity);
  });
});

describe('coverage', () => {
  it('is whole over the line, none beside it and a share on its edge', () => {
    expect(coverage(0, 0.1)).toBe(1);
    expect(coverage(0.05 + SPOT / 2, 0.1)).toBe(0);
    expect(coverage(0.05, 0.1)).toBeCloseTo(0.5, 9);
    // A line narrower than the spot never covers it all
    expect(coverage(0, SPOT / 2)).toBeCloseTo(0.5, 9);
  });
});

describe('LineSensor', () => {
  // A loop back to 5 cm beside its own start: north 2 m, round to the south,
  // back down and round to the west
  const loop: Line = {
    from: { x: 0, z: 0, heading: 0 },
    width: 0.1,
    parts: [
      { straight: 2 },
      { turn: 180, radius: 0.5 },
      { straight: 1.5 },
      { turn: 90, radius: 0.5 },
      { straight: 0.45 },
    ],
  };
  const sensorOver = (line: Line) => {
    const rover = new Rover({ x: 0, z: 0, heading: 0 }, []);
    /** The level driven on A3 each time it changed */
    const levels: number[] = [];
    const board = {
      adc: { channelValues: [] },
      drive(_: number, level: number) {
        if (levels.at(-1) !== level) levels.push(level);
      },
    } as unknown as Board;
    const sensor = new LineSensor(board, rover, line, () => 0.5);
    /** Puts the sensor's spot over a place, at `cycle` */
    const look = (x: number, z: number, cycle: number) => {
      rover.x = x;
      rover.z = z - SENSOR_AHEAD;
      sensor.update(cycle);
    };
    return { sensor, look, levels };
  };

  it('keeps A3’s level while the spot wobbles on the line’s edge', () => {
    const { sensor, look, levels } = sensorOver(loop);
    // Half over the line reads 2.5 V; a millimetre either way is 2.43 and 2.57 V
    for (let i = 0; i < 50; i++) look(0.05 + (i % 2 ? 0.001 : -0.001), 1, i + 1);
    expect(sensor.volts).toBeCloseTo(2.43, 2);
    // It started over the line, and half off it is not yet off
    expect(levels).toEqual([1]);
    // All the way off, back to the edge, then all the way on: two edges
    look(0.2, 1, 60);
    look(0.05, 1, 61);
    expect(levels).toEqual([1, 0]);
    look(0, 1, 62);
    expect(levels).toEqual([1, 0, 1]);
  });

  it('follows the line from its start to its end', () => {
    const { sensor, look } = sensorOver(loop);
    const points = linePoints(loop);
    points.forEach((point, i) => look(point.x, point.z, i + 1));
    const progress = sensor.report();
    // The end counts from a line's width before it
    expect(progress.reached).toBeCloseTo(progress.length - loop.width, 1);
    expect(progress.end).toBeGreaterThan(points.length - 5);
    expect(progress.wander).toBe(0);
  });

  it('doesn’t take the end passing beside the start for the line followed', () => {
    const { sensor, look } = sensorOver(loop);
    // Between the start and the end, nearer the end
    look(0.03, 0, 1);
    // It has seen only where it started, ahead of the rover's middle
    expect(sensor.report()).toMatchObject({ touched: 0, end: null, reached: SENSOR_AHEAD });
    // Straight up the first part and no further
    for (let i = 0; i <= 40; i++) look(0, i * 0.05, i + 2);
    expect(sensor.report().end).toBeNull();
    expect(sensor.report().reached).toBeCloseTo(2, 1);
  });
});
