import { describe, it, expect } from 'vitest';
import { HALF_LENGTH, HALF_WIDTH, TRACK } from '@cyberstars/embedded-sim/rover';
import { Ground } from '@cyberstars/embedded-sim/terrain';
import {
  WHEEL_RADIUS,
  WHEEL_WIDTH,
  beamOf,
  cameraHome,
  daylightOf,
  OVER,
  drawnHeight,
  gridMesh,
  groundHole,
  hillGrids,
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

describe('hillGrids', () => {
  const flat = () => 0;

  it('holds hills that stand together with a metre to spare, in squares of 10 cm', () => {
    expect(hillGrids([], flat)).toEqual([]);
    const [grid, ...more] = hillGrids(
      [
        { x: 0, z: 0, r: 2, height: 1 },
        { x: 4.5, z: 1, r: 1, height: -1 },
      ],
      flat,
    );
    expect(more).toEqual([]);
    expect(grid).toMatchObject({
      west: -3,
      south: -3,
      width: 9.5,
      depth: 6,
      columns: 95,
      rows: 60,
    });
    expect(grid.heights).toHaveLength(96 * 61);
  });

  it('gives hills far apart a grid each, so neither coarsens the other', () => {
    const grids = hillGrids(
      [
        { x: 0, z: 0, r: 2, height: 1 },
        { x: 300, z: 0, r: 2, height: 1 },
      ],
      flat,
    );
    expect(grids).toHaveLength(2);
    for (const grid of grids) expect(grid).toMatchObject({ width: 6, columns: 60, rows: 60 });
    expect(grids[1].west).toBe(297);
  });

  it('joins a hill to two grids it stands between', () => {
    const grids = hillGrids(
      [
        { x: 0, z: 0, r: 2, height: 1 },
        { x: 12, z: 0, r: 2, height: 1 },
        { x: 6, z: 0, r: 2.5, height: 1 },
      ],
      flat,
    );
    expect(grids).toHaveLength(1);
    expect(grids[0]).toMatchObject({ west: -3, width: 18 });
  });

  it('gives a wide hill coarser squares, never more than 256 a side', () => {
    const [grid] = hillGrids([{ x: 0, z: 0, r: 200, height: 9 }], flat);
    expect(grid).toMatchObject({ columns: 256, rows: 256 });
  });

  it('takes each corner’s height from the ground, flat along its edge', () => {
    const hill = { x: 1, z: 2, r: 2, height: 3 };
    const ground = new Ground([hill]);
    const [grid] = hillGrids([hill], (x, z) => ground.height(x, z));
    const across = grid.columns + 1;
    // The corner at the hill's middle: 30 squares east and north of the grid's corner
    expect(grid.heights[30 * across + 30]).toBe(3);
    for (let i = 0; i <= grid.columns; i++) {
      expect(grid.heights[i]).toBe(0);
      expect(grid.heights[grid.rows * across + i]).toBe(0);
    }
  });
});

describe('groundHole', () => {
  it('opens the flat ground over a grid’s hills, half a metre inside its edge', () => {
    const hill = { x: 1, z: 2, r: 2, height: -3 };
    const ground = new Ground([hill]);
    const [grid] = hillGrids([hill], (x, z) => ground.height(x, z));
    const hole = groundHole(grid);
    expect(hole).toEqual({ west: -1.5, east: 3.5, south: -0.5, north: 4.5 });
    // Nothing of the hollow lies under the flat ground left round it
    const across = grid.columns + 1;
    grid.heights.forEach((height, corner) => {
      const x = grid.west + ((corner % across) / grid.columns) * grid.width;
      const z = grid.south + (Math.floor(corner / across) / grid.rows) * grid.depth;
      const inside = x > hole.west && x < hole.east && z > hole.south && z < hole.north;
      if (!inside) expect(height).toBe(0);
    });
    expect(Math.min(...grid.heights)).toBe(-3);
  });
});

describe('gridMesh', () => {
  it('puts each corner in the scene and lays the sand by the ground’s metres', () => {
    const grid = {
      west: 10,
      south: 20,
      width: 1,
      depth: 0.5,
      columns: 2,
      rows: 1,
      heights: Float32Array.from([0, 1, 0, 0, 2, 0]),
    };
    const { positions, uv, index } = gridMesh(grid);
    // South row, west to east, then the north row; the scene's z is -north
    expect([...positions]).toEqual([
      10, 0, -20, 10.5, 1, -20, 11, 0, -20, 10, 0, -20.5, 10.5, 2, -20.5, 11, 0, -20.5,
    ]);
    expect([...uv]).toEqual([10, 20, 10.5, 20, 11, 20, 10, 20.5, 10.5, 20.5, 11, 20.5]);
    expect([...index]).toEqual([0, 1, 4, 0, 4, 3, 1, 2, 5, 1, 5, 4]);
  });

  it('turns every triangle to face up', () => {
    const { positions, index } = gridMesh({
      west: 0,
      south: 0,
      width: 2,
      depth: 2,
      columns: 2,
      rows: 2,
      heights: new Float32Array(9),
    });
    const at = (corner: number) => [positions[corner * 3], positions[corner * 3 + 2]];
    for (let t = 0; t < index.length; t += 3) {
      const [ax, az] = at(index[t]);
      const [bx, bz] = at(index[t + 1]);
      const [cx, cz] = at(index[t + 2]);
      // The y of (b - a) x (c - a)
      expect((bz - az) * (cx - ax) - (bx - ax) * (cz - az)).toBeGreaterThan(0);
    }
  });
});

describe('drawnHeight', () => {
  const grid = {
    west: 10,
    south: 20,
    width: 2,
    depth: 1,
    columns: 2,
    rows: 1,
    // South row 0, 4, 0; north row 0, 2, 8
    heights: Float32Array.from([0, 4, 0, 0, 2, 8]),
  };
  const at = (x: number, z: number) => drawnHeight([grid], x, z);

  it('is each corner’s height at the corner, and flat off the grids', () => {
    expect(at(10, 20)).toBe(0);
    expect(at(11, 20)).toBe(4);
    expect(at(11, 21)).toBe(2);
    expect(at(12, 21)).toBe(8);
    expect(at(9.99, 20.5)).toBe(0);
    expect(at(11, 21.01)).toBe(0);
    expect(drawnHeight([], 11, 20.5)).toBe(0);
  });

  it('is on the square’s triangle between corners, split south-west to north-east', () => {
    // The first square's diagonal runs from 0 to 2: its middle is 1, not the four corners' 1.5
    expect(at(10.5, 20.5)).toBeCloseTo(1, 9);
    // South-east of it, the triangle with the corner at 4; north-west, the one at 0
    expect(at(10.75, 20.25)).toBeCloseTo(2.5, 9);
    expect(at(10.25, 20.75)).toBeCloseTo(0.5, 9);
    expect(at(11.5, 20)).toBeCloseTo(2, 9);
  });

  it('keeps a line and a track over the ground on the tightest hill the rover can climb', () => {
    // A metre wide and 30 degrees at its steepest, off the grid's corners
    const hill = { x: 0.07, z: 0.03, r: 1, height: (2 * Math.tan(Math.PI / 6)) / Math.PI };
    const ground = new Ground([hill]);
    const grids = hillGrids([hill], (x, z) => ground.height(x, z));
    let sunk = 0;
    // The line's strip and a track's, across the hill every 15 degrees
    for (const [step, width] of [
      [0.05, 0.1],
      [0.1, 0.08],
    ]) {
      for (let turn = 0; turn < Math.PI; turn += Math.PI / 12) {
        const points = [];
        for (let d = -1.5; d <= 1.5; d += step) {
          points.push({
            x: hill.x + Math.sin(turn) * d + Math.cos(turn) * 0.11,
            z: hill.z + Math.cos(turn) * d - Math.sin(turn) * 0.11,
          });
        }
        const { positions, index } = lineStrip(points, width, (x, z) => drawnHeight(grids, x, z));
        // Each triangle of the strip against the ground under it, at 45 places
        for (let t = 0; t < index.length; t += 3) {
          const [a, b, c] = [0, 1, 2].map((k) => index[t + k] * 3);
          for (let i = 0; i <= 8; i++) {
            for (let j = 0; i + j <= 8; j++) {
              const [wa, wb, wc] = [i / 8, j / 8, 1 - (i + j) / 8];
              const mix = (axis: number) =>
                wa * positions[a + axis] + wb * positions[b + axis] + wc * positions[c + axis];
              sunk = Math.max(sunk, drawnHeight(grids, mix(0), -mix(2)) - mix(1));
            }
          }
        }
      }
    }
    expect(sunk).toBeGreaterThan(0.004);
    expect(sunk).toBeLessThan(OVER * 0.75);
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

describe('daylightOf', () => {
  it('is a clear day without a light sensor, and at its light or brighter', () => {
    expect(daylightOf(undefined)).toBe(1);
    expect(daylightOf(3)).toBe(1);
    expect(daylightOf(5)).toBe(1);
  });

  it('darkens with the light, in steps, down to a floor', () => {
    expect(daylightOf(1.5)).toBe(0.5);
    expect(daylightOf(1.52)).toBe(0.5);
    expect(daylightOf(0.25)).toBe(0.25);
    expect(daylightOf(0)).toBe(0.25);
  });
});
