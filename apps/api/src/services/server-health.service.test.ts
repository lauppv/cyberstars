import { describe, it, expect } from 'vitest';
import { minutesToWrite } from './server-health.service.js';

const t = (minute: number) => Date.UTC(2026, 11, 17, 10, minute);

describe('minutesToWrite', () => {
  it('writes the minute that just ended when the tick came on time', () => {
    expect(minutesToWrite(t(34), t(35))).toEqual([t(35)]);
  });

  it('writes the minutes a late tick skipped too, oldest first', () => {
    // due at 10:36:01 for 10:35, it came at 10:37:10
    expect(minutesToWrite(t(34), t(36))).toEqual([t(35), t(36)]);
  });

  it('writes back at most 10 minutes, a longer gap being the machine asleep', () => {
    const minutes = minutesToWrite(t(0), t(50));
    expect(minutes).toHaveLength(11);
    expect(minutes[0]).toBe(t(40));
    expect(minutes.at(-1)).toBe(t(50));
  });

  it('writes only the minute that ended when the clock went back', () => {
    expect(minutesToWrite(t(40), t(35))).toEqual([t(35)]);
    expect(minutesToWrite(t(35), t(35))).toEqual([t(35)]);
  });
});
