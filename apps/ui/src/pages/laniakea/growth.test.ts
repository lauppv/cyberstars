import { describe, it, expect } from 'vitest';
import { FOREVER_LEVEL } from '@cyberstars/shared/laniakea';
import { MAX_STATIONS, growthOf } from './growth';

describe('growthOf', () => {
  it("shows nothing on a planet that is not the student's yet", () => {
    expect(growthOf(0)).toEqual({ stations: 0, grown: 0 });
  });

  it('starts a conquered planet with no station', () => {
    expect(growthOf(1)).toEqual({ stations: 0, grown: 0 });
  });

  it('adds a station for each recap passed', () => {
    expect(growthOf(2).stations).toBe(1);
    expect(growthOf(4).stations).toBe(3);
    expect(growthOf(FOREVER_LEVEL - 1).stations).toBe(MAX_STATIONS);
    expect(growthOf(4).grown).toBeCloseTo(3 / 7);
  });

  it('adds none with the last recap, which brings the gold ring', () => {
    expect(growthOf(FOREVER_LEVEL)).toEqual({ stations: MAX_STATIONS, grown: 1 });
    expect(growthOf(FOREVER_LEVEL + 3)).toEqual({ stations: MAX_STATIONS, grown: 1 });
  });
});
