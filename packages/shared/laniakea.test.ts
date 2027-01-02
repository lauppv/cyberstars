import { describe, it, expect } from 'vitest';
import {
  DAY_MS,
  FOREVER_LEVEL,
  QUIZ_LENGTH,
  QUIZ_OUT,
  QUIZ_PASS,
  RECAP_DAYS,
  borrowedId,
  nextRecapAt,
  planetChapters,
  planetLessons,
  questionOwner,
  quizOut,
  quizPass,
  quizSources,
  rankOf,
} from './laniakea.js';

describe('the rules', () => {
  it('asks six questions: four right pass the test, three wrong end it', () => {
    expect([QUIZ_LENGTH, QUIZ_PASS, QUIZ_OUT]).toEqual([6, 4, 3]);
  });

  it("takes a test's rule from its own length: three fifths pass it, rounded up", () => {
    expect([quizPass(6), quizOut(6)]).toEqual([4, 3]);
    expect([quizPass(10), quizOut(10)]).toEqual([6, 5]);
    // Whatever the length, a test that isn't out by its last question has passed
    for (let length = 1; length <= 40; length++) {
      expect(length - (quizOut(length) - 1)).toBe(quizPass(length));
      expect(quizPass(length)).toBeGreaterThanOrEqual((length * 3) / 5);
      expect(quizPass(length) - 1).toBeLessThan((length * 3) / 5);
    }
  });

  it('keeps a planet for good after seven recaps, 127 days at the least', () => {
    expect(FOREVER_LEVEL).toBe(8);
    expect(RECAP_DAYS.reduce((a, b) => a + b, 0)).toBe(127);
  });
});

describe('nextRecapAt', () => {
  const passedAt = new Date('2026-10-24T10:00:00Z');

  it('waits a day after the conquest, then twice as long each step', () => {
    expect(nextRecapAt(1, passedAt)?.toISOString()).toBe('2026-10-25T10:00:00.000Z');
    expect(nextRecapAt(2, passedAt)?.toISOString()).toBe('2026-10-26T10:00:00.000Z');
    expect(nextRecapAt(7, passedAt)!.getTime() - passedAt.getTime()).toBe(64 * DAY_MS);
  });

  it('has none before the conquest or once the planet is kept for good', () => {
    expect(nextRecapAt(0, null)).toBeNull();
    expect(nextRecapAt(0, passedAt)).toBeNull();
    expect(nextRecapAt(FOREVER_LEVEL, passedAt)).toBeNull();
    expect(nextRecapAt(3, null)).toBeNull();
  });

  it('takes a shorter day for trying it out', () => {
    expect(nextRecapAt(3, passedAt, 1000)?.getTime()).toBe(passedAt.getTime() + 4000);
  });
});

describe('planetLessons', () => {
  const slugs = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  it('makes the first six lessons one planet under the first slug, then one each', () => {
    expect(planetLessons(slugs)).toEqual([
      { slug: 'a', lessons: ['a', 'b', 'c', 'd', 'e', 'f'] },
      { slug: 'g', lessons: ['g'] },
      { slug: 'h', lessons: ['h'] },
    ]);
  });

  it('keeps a shorter course as one planet, and none without lessons', () => {
    expect(planetLessons(['a', 'b'])).toEqual([{ slug: 'a', lessons: ['a', 'b'] }]);
    expect(planetLessons([])).toEqual([]);
  });
});

describe('planetChapters', () => {
  it('closes a chapter with each recap, which names it', () => {
    expect(planetChapters(['print', 'if', 'recap-if', 'for', 'while', 'recap-loops'])).toEqual([
      { slug: 'recap-if', planets: ['print', 'if', 'recap-if'] },
      { slug: 'recap-loops', planets: ['for', 'while', 'recap-loops'] },
    ]);
  });

  it('leaves the planets after the last recap in no chapter', () => {
    expect(planetChapters(['print', 'recap-if', 'project-a', 'project-b'])).toEqual([
      { slug: 'recap-if', planets: ['print', 'recap-if'] },
    ]);
    expect(planetChapters(['print', 'if'])).toEqual([]);
  });
});

describe('quizSources', () => {
  const course = [
    'print',
    'if',
    'recap-if',
    'for',
    'while',
    'recap-loops',
    'project-a',
    'project-b',
  ];

  it("gives a recap its chapter's other planets", () => {
    expect(quizSources(course, 'recap-loops')).toEqual({
      from: 'chapter',
      planets: ['for', 'while'],
    });
    expect(quizSources(course, 'recap-if')).toEqual({ from: 'chapter', planets: ['print', 'if'] });
  });

  it('gives a project every planet before it', () => {
    expect(quizSources(course, 'project-a')).toEqual({
      from: 'before',
      planets: ['print', 'if', 'recap-if', 'for', 'while', 'recap-loops'],
    });
    expect(quizSources(course, 'project-b')?.planets).toHaveLength(7);
  });

  it('gives none to a planet that teaches a lesson, nor to a slug that is no planet', () => {
    expect(quizSources(course, 'while')).toBeNull();
    expect(quizSources(course, 'recap-variables')).toBeNull();
    expect(quizSources(course, 'project-c')).toBeNull();
  });

  it('gives a recap alone in its chapter, or a project that comes first, nothing to ask', () => {
    expect(quizSources(['recap-if', 'print'], 'recap-if')).toEqual({
      from: 'chapter',
      planets: [],
    });
    expect(quizSources(['project-a', 'print'], 'project-a')).toEqual({
      from: 'before',
      planets: [],
    });
  });
});

describe('a borrowed question', () => {
  it('is named by the planet that owns it and its id there', () => {
    expect(borrowedId('strings', 'q3')).toBe('strings/q3');
    expect(questionOwner('recap-strings', 'strings/q3')).toEqual({ planet: 'strings', id: 'q3' });
    expect(questionOwner('recap-strings', borrowedId('split-join', 'sj-parts-0c7d7'))).toEqual({
      planet: 'split-join',
      id: 'sj-parts-0c7d7',
    });
  });

  it("belongs to the planet it is asked on when the pool is the planet's own", () => {
    expect(questionOwner('strings', 'q3')).toEqual({ planet: 'strings', id: 'q3' });
  });
});

describe('rankOf', () => {
  it('starts a student as a cadet, one planet from pilot', () => {
    expect(rankOf(0)).toEqual({ rank: 'cadet', next: { rank: 'pilot', left: 1 } });
  });

  it('gives a rank from its first planet on, and counts the planets to the next', () => {
    expect(rankOf(1)).toEqual({ rank: 'pilot', next: { rank: 'captain', left: 4 } });
    expect(rankOf(5).rank).toBe('captain');
    expect(rankOf(14)).toEqual({ rank: 'captain', next: { rank: 'commander', left: 1 } });
    expect(rankOf(15).rank).toBe('commander');
  });

  it('has nothing past admiral', () => {
    expect(rankOf(30)).toEqual({ rank: 'admiral', next: null });
    expect(rankOf(107)).toEqual({ rank: 'admiral', next: null });
  });
});
