import { describe, it, expect } from 'vitest';
import { UPDATES, recentUpdates } from './updates';

// A local time on a given day
const at = (date: string, hour = 12) => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d, hour);
};

describe('recentUpdates', () => {
  it('shows an update from its day for 7 days, newest first', () => {
    const update = UPDATES[0];
    expect(recentUpdates(at(update.date, 0))).toContain(update);
    expect(recentUpdates(at(update.date, 0)).map((u) => u.date)).toEqual(
      [...recentUpdates(at(update.date, 0))]
        .map((u) => u.date)
        .sort()
        .reverse(),
    );
    const [y, m, d] = update.date.split('-').map(Number);
    const lastDay = new Date(y, m - 1, d + 6, 23, 59);
    const gone = new Date(y, m - 1, d + 7, 0, 0);
    expect(recentUpdates(lastDay)).toContain(update);
    expect(recentUpdates(gone)).not.toContain(update);
  });

  it('shows nothing before an update goes up', () => {
    const update = UPDATES[0];
    const [y, m, d] = update.date.split('-').map(Number);
    expect(recentUpdates(new Date(y, m - 1, d - 1, 23, 59))).not.toContain(update);
  });

  it('writes every update in both languages, its day a real date', () => {
    for (const u of UPDATES) {
      expect(u.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(at(u.date).getTime())).toBe(false);
      for (const lang of ['en', 'ro'] as const) {
        expect(u.title[lang].trim()).not.toBe('');
        expect(u.text[lang].trim()).not.toBe('');
      }
    }
  });
});
