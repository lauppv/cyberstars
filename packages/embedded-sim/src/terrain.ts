// The ground's shape: flat, with the scenario's hills on it. A hill is a
// smooth bump, highest in its middle and flat again at its edge, so the
// ground never has a step; a negative height makes a hollow. Hills add up
// where they overlap.

/** A hill: its middle and radius on the ground, and its height there, in metres */
export interface Hill {
  x: number;
  z: number;
  r: number;
  height: number;
}

/** The ground's rise for each metre east (x) and north (z) */
export interface Slope {
  x: number;
  z: number;
}

export class Ground {
  constructor(readonly hills: readonly Hill[]) {}

  /** The ground's height at a place, in metres */
  height(x: number, z: number): number {
    let sum = 0;
    for (const hill of this.hills) {
      const d = Math.hypot(x - hill.x, z - hill.z);
      if (d < hill.r) sum += (hill.height * (1 + Math.cos((Math.PI * d) / hill.r))) / 2;
    }
    return sum;
  }

  /** How steep the ground is at a place, and which way it rises */
  slope(x: number, z: number): Slope {
    const slope = { x: 0, z: 0 };
    for (const hill of this.hills) {
      const dx = x - hill.x;
      const dz = z - hill.z;
      const d = Math.hypot(dx, dz);
      if (d >= hill.r || d === 0) continue;
      // The bump's rise over its distance from the middle, pointed away from it
      const rise = (-hill.height * Math.PI * Math.sin((Math.PI * d) / hill.r)) / (2 * hill.r);
      slope.x += (rise * dx) / d;
      slope.z += (rise * dz) / d;
    }
    return slope;
  }
}
