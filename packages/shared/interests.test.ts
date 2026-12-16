import { describe, it, expect, vi } from 'vitest';

const closed = vi.hoisted(() => ({ keys: new Set<string>() }));
vi.mock('./constants.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./constants.js')>()),
  isClosedCourse: (courseKey: string) => closed.keys.has(courseKey),
}));

import { INTERESTS, INTEREST_COURSES, isOpenInterest } from './interests.js';

describe('isOpenInterest', () => {
  it('offers every interest while its courses are open', () => {
    closed.keys = new Set();
    expect(INTERESTS.filter(isOpenInterest)).toEqual(INTERESTS);
  });

  it('holds back Git while the Git course is closed', () => {
    closed.keys = new Set(['git']);
    expect(INTERESTS.filter(isOpenInterest)).not.toContain('git');
    expect(INTERESTS.filter(isOpenInterest)).toContain('web-dev');
  });

  it('holds back Embedded Programming while its course is closed', () => {
    closed.keys = new Set(['embedded']);
    expect(INTERESTS.filter(isOpenInterest)).toEqual(INTERESTS.filter((i) => i !== 'embedded'));
  });

  it('keeps an interest while one of its courses is open', () => {
    closed.keys = new Set(['algo-c']);
    expect(isOpenInterest('algorithms')).toBe(true);
    closed.keys = new Set(INTEREST_COURSES.algorithms);
    expect(isOpenInterest('algorithms')).toBe(false);
  });
});
