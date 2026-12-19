import { AREF } from '@cyberstars/embedded-sim/analog';
import { SENSOR_RANGE } from '@cyberstars/embedded-sim/distance';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { HALF_LENGTH, HALF_WIDTH, TRACK, WHEEL_RADIUS } from '@cyberstars/embedded-sim/rover';
import type { Device } from '@cyberstars/embedded-sim/scenario';
import type { Hill } from '@cyberstars/embedded-sim/terrain';

// What the 3D view of the rover (#754) draws and where, worked out without
// three.js, so it can be tested without a GPU. The simulation's ground is
// x to the east and z to the north; the scene's is three.js's, y up, so a
// point of the ground goes to (x, 0, -z): seen from above with north up, east
// is on the right in both the scene and the map (RoverMap).

export { WHEEL_RADIUS };
/** A wheel's width, in metres */
export const WHEEL_WIDTH = 0.1;

/** The devices the scene draws on the rover, each its own part; the motors are in its wheels */
const DEVICE_PARTS = [
  'led',
  'button',
  'bumper',
  'distanceSensor',
  'lightSensor',
  'temperatureSensor',
  'battery',
  'wheelCounters',
  'gyro',
  'lineSensor',
] as const satisfies readonly Device[];

/** A part of the rover the scene can draw */
export type RoverPart = 'body' | 'wheels' | 'mast' | (typeof DEVICE_PARTS)[number];

/**
 * The parts a lesson's setup draws: the rover itself always, and a part
 * wired to the board only when the setup wires it
 */
export function partsFor(devices: readonly Device[]): RoverPart[] {
  return ['body', 'wheels', 'mast', ...DEVICE_PARTS.filter((part) => devices.includes(part))];
}

/**
 * The distance sensor's beam for a ping, in the scene: where it starts, the
 * way it points (as yawOf gives it) and how long it is, to the rock it met
 * or, meeting none, as far as the sensor hears
 */
export function beamOf(ping: NonNullable<Frame['ping']>): {
  from: [number, number, number];
  yaw: number;
  length: number;
} {
  return {
    from: toScene(ping.from.x, ping.from.z),
    yaw: yawOf(ping.heading),
    length: ping.distance ?? SENSOR_RANGE,
  };
}

/**
 * Where the six wheels sit on the rover, in its own frame (x to its right,
 * z backwards, three.js's way, so it faces -z): three on each side, inside
 * the box the simulation crashes, so a rover that looks clear of a rock is
 */
export function wheelPlaces(): { side: 'left' | 'right'; x: number; z: number }[] {
  const x = HALF_WIDTH - WHEEL_WIDTH / 2;
  const z = HALF_LENGTH - WHEEL_RADIUS;
  return (['left', 'right'] as const).flatMap((side) =>
    [-z, 0, z].map((along) => ({ side, x: side === 'left' ? -x : x, z: along })),
  );
}

/** A point of the simulation's ground in the scene */
export function toScene(x: number, z: number): [number, number, number] {
  return [x, 0, -z];
}

/** The rover's turn about the scene's y axis for a heading in degrees */
export function yawOf(heading: number): number {
  return (-heading * Math.PI) / 180;
}

/** How far behind and above the rover the camera starts, in metres */
const HOME_BACK = 3.4;
const HOME_UP = 1.5;
/** The point it looks at, this high over the rover's middle */
const LOOK_UP = 0.5;

/** Where the camera stands and looks at the start of a run: behind the rover, a little above it */
export function cameraHome(rover: { x: number; z: number; heading: number }): {
  position: [number, number, number];
  target: [number, number, number];
} {
  const h = (rover.heading * Math.PI) / 180;
  // The rover faces (sin h, cos h) on the ground: the camera stands the other way
  const [x, , z] = toScene(rover.x - Math.sin(h) * HOME_BACK, rover.z - Math.cos(h) * HOME_BACK);
  const target = toScene(rover.x, rover.z);
  return { position: [x, HOME_UP, z], target: [target[0], LOOK_UP, target[2]] };
}

/** Half a tread's width on the ground, in metres */
const TREAD_HALF = 0.04;

/**
 * The two tracks the wheels leave along the path (each side's wheels share
 * one): for each point a pair of corners, its left and its right edge, as
 * x, z of the scene, written into `out` from its start (two sides, four
 * corners a point, two numbers a corner). Answers how many points it wrote.
 */
export function treadCorners(path: readonly { x: number; z: number }[], out: Float32Array): number {
  const n = Math.min(path.length, Math.floor(out.length / 8));
  if (n < 2) return 0;
  for (let i = 0; i < n; i++) {
    // The way the path goes here, from the points on each side of it
    const a = path[Math.max(0, i - 1)];
    const b = path[Math.min(n - 1, i + 1)];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const length = Math.hypot(dx, dz) || 1;
    // Across the path, to its right: (dz, -dx) on the ground
    const ax = dz / length;
    const az = -dx / length;
    const { x, z } = path[i];
    for (let side = 0; side < 2; side++) {
      const centre = (side === 0 ? -1 : 1) * (TRACK / 2);
      const base = side * n * 4 + i * 4;
      for (let edge = 0; edge < 2; edge++) {
        const off = centre + (edge === 0 ? -TREAD_HALF : TREAD_HALF);
        out[base + edge * 2] = x + ax * off;
        out[base + edge * 2 + 1] = -(z + az * off);
      }
    }
  }
  return n;
}

/**
 * How far the line and the tracks lie over the drawn ground, in metres. They
 * are flat strips a few centimetres wide, and over a hill's top the ground
 * folds under them from one square to the next, so they need this much room:
 * on the tightest hill the rover can climb, a metre wide and 30 degrees
 * steep, a strip dips 6 mm under where it was laid.
 */
export const OVER = 0.012;

/** The grids of ground the hills are drawn on: no finer than this many metres a square */
const HILL_STEP = 0.1;
/** And no more than this many squares a side */
const HILL_SQUARES_MAX = 256;
/** The flat ground a grid keeps round its hills, in metres */
const HILL_MARGIN = 1;

/**
 * A stretch of ground the scene raises as a grid over the flat ground: its
 * west and south edges on the simulation's ground, how far it goes east
 * (`width`) and north (`depth`), in metres, how many squares each way, and
 * its corners' heights, row by row from the south-west corner eastwards.
 */
export interface HillGrid {
  west: number;
  south: number;
  width: number;
  depth: number;
  columns: number;
  rows: number;
  heights: Float32Array;
}

/**
 * The grids that hold the hills, `height` giving the ground's height at a
 * place. Hills that touch or stand within two margins of each other share a
 * grid; hills far apart get one each, so a far hill never coarsens the
 * squares of the one the rover is on. Each hill falls to nothing at its edge
 * and no grid reaches another's hills, so a grid's own edge lies flat.
 */
export function hillGrids(
  hills: readonly Hill[],
  height: (x: number, z: number) => number,
): HillGrid[] {
  type Box = { west: number; east: number; south: number; north: number };
  const meet = (a: Box, b: Box) =>
    a.west < b.east && b.west < a.east && a.south < b.north && b.south < a.north;
  const boxes: Box[] = [];
  for (const hill of hills) {
    let box: Box = {
      west: hill.x - hill.r - HILL_MARGIN,
      east: hill.x + hill.r + HILL_MARGIN,
      south: hill.z - hill.r - HILL_MARGIN,
      north: hill.z + hill.r + HILL_MARGIN,
    };
    // A box grown over one neighbour may now reach another: again until none
    for (let i = 0; i < boxes.length; ) {
      if (!meet(box, boxes[i])) {
        i++;
        continue;
      }
      const [other] = boxes.splice(i, 1);
      box = {
        west: Math.min(box.west, other.west),
        east: Math.max(box.east, other.east),
        south: Math.min(box.south, other.south),
        north: Math.max(box.north, other.north),
      };
      i = 0;
    }
    boxes.push(box);
  }
  return boxes.map(({ west, east, south, north }) => {
    const width = east - west;
    const depth = north - south;
    const step = Math.max(HILL_STEP, Math.max(width, depth) / HILL_SQUARES_MAX);
    const columns = Math.ceil(width / step - 1e-9);
    const rows = Math.ceil(depth / step - 1e-9);
    const heights = new Float32Array((columns + 1) * (rows + 1));
    for (let j = 0; j <= rows; j++) {
      for (let i = 0; i <= columns; i++) {
        heights[j * (columns + 1) + i] = height(
          west + (i / columns) * width,
          south + (j / rows) * depth,
        );
      }
    }
    return { west, south, width, depth, columns, rows, heights };
  });
}

/**
 * The part of a grid the flat ground is left open over, so a hollow shows
 * and isn't covered by flat sand: all of it but half its margin. Round that
 * edge the two overlap, both flat, so no gap opens between them.
 */
export function groundHole(grid: HillGrid): {
  west: number;
  east: number;
  south: number;
  north: number;
} {
  const inset = HILL_MARGIN / 2;
  return {
    west: grid.west + inset,
    east: grid.west + grid.width - inset,
    south: grid.south + inset,
    north: grid.south + grid.depth - inset,
  };
}

/**
 * A grid as the scene draws it: each corner's place in the scene (x, y up,
 * z), where the sand's picture falls on it (the ground's x and z in metres,
 * so the sand runs on from one grid to the next) and its squares as two
 * triangles each, split from the south-west corner to the north-east, facing up
 */
export function gridMesh(grid: HillGrid): {
  positions: Float32Array;
  uv: Float32Array;
  index: Uint32Array;
} {
  const { west, south, width, depth, columns, rows, heights } = grid;
  const across = columns + 1;
  const positions = new Float32Array(heights.length * 3);
  const uv = new Float32Array(heights.length * 2);
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) {
      const corner = j * across + i;
      const x = west + (i / columns) * width;
      const z = south + (j / rows) * depth;
      positions.set([x, heights[corner], -z], corner * 3);
      uv.set([x, z], corner * 2);
    }
  }
  const index = new Uint32Array(columns * rows * 6);
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < columns; i++) {
      const sw = j * across + i;
      const ne = sw + across + 1;
      index.set([sw, sw + 1, ne, sw, ne, sw + across], (j * columns + i) * 6);
    }
  }
  return { positions, uv, index };
}

/**
 * The ground's height at a place as the scene draws it: on a grid, where its
 * square's triangle is there, which between the corners is not quite the
 * ground's own height; off every grid, flat. What is painted on the ground,
 * the line and the tracks, lies on this one, or the drawn ground would cover
 * it where a hill's foot curves up.
 */
export function drawnHeight(grids: readonly HillGrid[], x: number, z: number): number {
  for (const grid of grids) {
    const { columns, rows, heights } = grid;
    const u = ((x - grid.west) / grid.width) * columns;
    const v = ((z - grid.south) / grid.depth) * rows;
    if (u < 0 || v < 0 || u > columns || v > rows) continue;
    const i = Math.min(Math.floor(u), columns - 1);
    const j = Math.min(Math.floor(v), rows - 1);
    const sw = j * (columns + 1) + i;
    const nw = sw + columns + 1;
    const east = u - i;
    const north = v - j;
    // The square's two triangles, as gridMesh splits it
    return east >= north
      ? heights[sw] +
          east * (heights[sw + 1] - heights[sw]) +
          north * (heights[nw + 1] - heights[sw + 1])
      : heights[sw] + north * (heights[nw] - heights[sw]) + east * (heights[nw + 1] - heights[nw]);
  }
  return 0;
}

/**
 * A line on the ground as a strip `width` wide along its points: for each
 * point its left and its right edge in the scene, x, y, z each, `height`
 * giving the ground's height there, and the triangles between two points
 */
export function lineStrip(
  points: readonly { x: number; z: number }[],
  width: number,
  height: (x: number, z: number) => number,
): { positions: Float32Array; index: number[] } {
  const n = points.length;
  const positions = new Float32Array(n * 6);
  const index: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(n - 1, i + 1)];
    const length = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    // Across the line, to its right
    const ax = (b.z - a.z) / length;
    const az = -(b.x - a.x) / length;
    for (let edge = 0; edge < 2; edge++) {
      const off = ((edge === 0 ? -1 : 1) * width) / 2;
      const x = points[i].x + ax * off;
      const z = points[i].z + az * off;
      positions.set([x, height(x, z), -z], i * 6 + edge * 3);
    }
    if (i + 1 < n) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  return { positions, index };
}

/** Light in percent of full sun from which the scene is as bright as it gets: the simulation's clear day */
const DAY_LIGHT = 60;
/** The darkest the scene gets, as a share of a clear day's light, so the rover stays in sight */
const NIGHT_FLOOR = 0.25;

/**
 * How bright the scene is, 0.25 to 1 in steps of 0.05, for the voltage on the
 * light sensor's pin (undefined without one): a storm or a night the sensor
 * reads darkens the sky the student sees too
 */
export function daylightOf(volts: number | undefined): number {
  if (volts === undefined) return 1;
  const share = (volts / AREF) * (100 / DAY_LIGHT);
  return Math.round(Math.min(1, Math.max(NIGHT_FLOOR, share)) * 20) / 20;
}
