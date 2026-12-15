import { describe, it, expect } from 'vitest';
import { percentLeft } from './battery.js';

describe('percentLeft', () => {
  it('rounds a charge down to a whole percent', () => {
    expect(percentLeft(1)).toBe(100);
    expect(percentLeft(0.999)).toBe(99);
    expect(percentLeft(0.4996)).toBe(49);
    expect(percentLeft(0.004)).toBe(0);
    expect(percentLeft(0)).toBe(0);
  });

  it('keeps a whole percent whole, whatever the multiplying does to it', () => {
    // 0.57 * 100 is 56.99999999999999 and 0.29 * 100 is 28.999999999999996
    expect(percentLeft(0.57)).toBe(57);
    expect(percentLeft(0.29)).toBe(29);
  });
});
