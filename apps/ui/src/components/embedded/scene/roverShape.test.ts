import { describe, it, expect } from 'vitest';
import { HALF_LENGTH, HALF_WIDTH, TRACK } from '@cyberstars/embedded-sim/rover';
import {
  WHEEL_RADIUS,
  WHEEL_WIDTH,
  beamOf,
  cameraHome,
  hillArea,
  lineStrip,
  partsFor,
  toScene,
  treadCorners,
  wheelPlaces,
  yawOf,
} from './roverShape';

describe('partsFor', () => {
  it('draws the rover always, and the LED only when the setup wires it', () => {
    expect(partsFor(['motors'])).toEqual(['body', 'wheels', 'mast']);
    expect(partsFor([])).toEqual(['body', 'wheels', 'mast']);
    expect(partsFor(['motors', 'led'])).toEqual(['body', 'wheels', 'mast', 'led']);
  });

  it('draws each part of #758 the setup wires, and nothing for the motors', () => {
    expect(partsFor(['wheelCounters', 'motors', 'distanceSensor', 'bumper'])).toEqual([
      'body',
      'wheels',
      'mast',
      'bumper',
      'distanceSensor',
      'wheelCounters',
    ]);
    expect(partsFor(['button', 'lightSensor', 'temperatureSensor', 'battery'])).toEqual([
      'body',
      'wheels',
      'mast',
      'button',
      'lightSensor',
      'temperatureSensor',
      'battery',
    ]);
  });
});

describe('beamOf', () => {
  const ping = {
    seconds: 1,
    from: { x: 1, z: 2 },
    heading: 90,
    hit: { x: 2.5, z: 2 },
    distance: 1.5,
  };

  it('starts the beam at the sensor, facing as the rover did, as long as the way to the rock', () => {
    expect(beamOf(ping)).toEqual({ from: toScene(1, 2), yaw: yawOf(90), length: 1.5 });
  });

  it('reaches as far as the sensor hears when it met nothing', () => {
    expect(beamOf({ ...ping, hit: null, distance: null }).length).toBe(4);
  });
});

describe('wheelPlaces', () => {
  it('puts three wheels on each side, inside the box the simulation crashes', () => {
    const wheels = wheelPlaces();
    expect(wheels.filter((w) => w.side === 'left')).toHaveLength(3);
    expect(wheels.filter((w) => w.side === 'right').every((w) => w.x > 0)).toBe(true);
    for (const wheel of wheels) {
      expect(Math.abs(wheel.x) + WHEEL_WIDTH / 2).toBeLessThanOrEqual(HALF_WIDTH + 1e-9);
      expect(Math.abs(wheel.z) + WHEEL_RADIUS).toBeLessThanOrEqual(HALF_LENGTH + 1e-9);
    }
  });
});

describe('the scene and the map', () => {
  it('turn north up and east right the same way', () => {
    // Seen from above with -z of the scene up: the map's north
    expect(toScene(2, 5)).toEqual([2, 0, -5]);
    // A heading of 90° faces east: the rover's front, -z of its own, turns to +x
    const yaw = yawOf(90);
    expect(-Math.sin(yaw)).toBeCloseTo(1, 9);
    expect(-Math.cos(yaw)).toBeCloseTo(0, 9);
  });
});

describe('cameraHome', () => {
  it('stands behind the rover and above it, looking at it', () => {
    const north = cameraHome({ x: 0, z: 0, heading: 0 });
    // Facing north (-z of the scene), behind it is +z
    expect(north.position[0]).toBeCloseTo(0, 9);
    expect(north.position[2]).toBeGreaterThan(2);
    expect(north.position[1]).toBeGreaterThan(1);
    expect(north.target).toEqual([0, 0.5, -0]);

    const east = cameraHome({ x: 10, z: 4, heading: 90 });
    expect(east.position[0]).toBeLessThan(10 - 2);
    expect(east.position[2]).toBeCloseTo(-4, 9);
    expect(east.target).toEqual([10, 0.5, -4]);
  });
});

describe('treadCorners', () => {
  it('lays a strip under each side, across the way the rover went', () => {
    const path = [
      { x: 0, z: 0 },
      { x: 0, z: 1 },
      { x: 0, z: 2 },
    ];
    const out = new Float32Array(64);
    expect(treadCorners(path, out)).toBe(3);
    // The left side, its first point: both edges near x = -TRACK/2, at z 0
    expect((out[0] + out[2]) / 2).toBeCloseTo(-TRACK / 2, 5);
    expect(out[1]).toBeCloseTo(0, 5);
    // The right side starts after the left side's three points
    expect((out[12] + out[14]) / 2).toBeCloseTo(TRACK / 2, 5);
    // Its last point, 2 m north: -2 in the scene
    expect(out[12 + 8 + 1]).toBeCloseTo(-2, 5);
  });

  it('draws nothing for a path of one point, and no more than fits', () => {
    expect(treadCorners([{ x: 0, z: 0 }], new Float32Array(64))).toBe(0);
    const long = Array.from({ length: 50 }, (_, i) => ({ x: i, z: 0 }));
    expect(treadCorners(long, new Float32Array(8 * 10))).toBe(10);
  });
});

describe('the devices of #759', () => {
  it('draws the gyroscope and the line sensor when the setup wires them', () => {
    expect(partsFor(['motors', 'lineSensor', 'gyro'])).toEqual([
      'body',
      'wheels',
      'mast',
      'gyro',
      'lineSensor',
    ]);
  });
});

describe('hillArea', () => {
  it('holds every hill with a metre to spare, in squares of at least 25 cm', () => {
    expect(hillArea([])).toBeNull();
    expect(
      hillArea([
        { x: 0, z: 0, r: 2, height: 1 },
        { x: 6, z: 1, r: 1, height: -1 },
      ]),
    ).toEqual({ x: 2.5, z: 0, size: 11, squares: 44 });
    // A wide hill gets coarser squares, never more than 256 a side
    expect(hillArea([{ x: 0, z: 0, r: 200, height: 9 }])).toMatchObject({ squares: 256 });
  });
});

describe('lineStrip', () => {
  it('lays the line on the ground as wide as it is, at the ground’s height', () => {
    const { positions, index } = lineStrip(
      [
        { x: 0, z: 0 },
        { x: 0, z: 1 },
        { x: 0, z: 2 },
      ],
      0.1,
      (x, z) => z / 10,
    );
    // Going north, its left edge is west and its right edge east; the scene's z is -north
    [-0.05, 0, 0, 0.05, 0, 0].forEach((value, i) => expect(positions[i]).toBeCloseTo(value, 6));
    expect(positions[13]).toBeCloseTo(0.2, 6);
    expect(positions[14]).toBe(-2);
    expect(index).toEqual([0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4]);
  });
});
