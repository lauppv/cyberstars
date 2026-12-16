import { describe, it, expect, vi, afterEach } from 'vitest';
import type { CourseProgress } from '@cyberstars/shared/progress';

// The courses closed in production, while they wait for their launch
const closed = vi.hoisted(() => ({ keys: new Set(['git', 'embedded']) }));
vi.mock('@cyberstars/shared/constants', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@cyberstars/shared/constants')>()),
  isClosedCourse: (courseKey: string) => closed.keys.has(courseKey),
}));

import { pickStarters, type StudentState } from './tutorStarters';

const NOW = Date.parse('2026-10-20T12:00:00Z');
const daysAgo = (n: number) => new Date(NOW - n * 24 * 60 * 60 * 1000).toISOString();

function course(courseKey: string, lessons: Partial<CourseProgress['lessons'][number]>[]) {
  return {
    courseKey,
    completed: 0,
    total: lessons.length,
    earnedXp: 0,
    totalXp: 0,
    lessons: lessons.map((l, i) => ({
      slug: `${courseKey}-${i + 1}`,
      title: `${courseKey} ${i + 1}`,
      completed: false,
      completedAt: null,
      lastAccessedAt: null,
      ...l,
    })),
  };
}

function student(overrides: Partial<StudentState>): StudentState {
  return { level: null, interests: null, progress: {}, now: NOW, ...overrides };
}

const keys = (pathname: string, s: StudentState) =>
  pickStarters(pathname, s).map((st) => (st.values ? `${st.key}:${st.values.lesson}` : st.key));

afterEach(() => {
  vi.restoreAllMocks();
  closed.keys = new Set(['git', 'embedded']);
});

describe('pickStarters', () => {
  it('offers three at random, the page one first, when nothing is known about the student', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(keys('/courses', student({}))).toEqual([
      'tutor.start.course',
      'tutor.start.idea',
      'tutor.start.help',
    ]);
  });

  it('starts a new account on the first lesson of what it picked, with questions about it', () => {
    const progress = { python: course('python', [{}, {}]), linux: course('linux', [{}, {}]) };
    const s = student({ interests: ['linux'], progress });
    expect(keys('/', s)).toEqual([
      'tutor.start.next:linux 1',
      'tutor.start.linux',
      'tutor.start.course',
    ]);
    // The same state always gets the same questions.
    expect(keys('/', s)).toEqual(keys('/', s));
  });

  it('offers the lesson left unfinished this week, then a quiz on the one finished last and its use', () => {
    const progress = {
      python: course('python', [
        { completed: true, completedAt: daysAgo(5), lastAccessedAt: daysAgo(5) },
        { completed: true, completedAt: daysAgo(3), lastAccessedAt: daysAgo(3) },
        { lastAccessedAt: daysAgo(2) },
        { lastAccessedAt: daysAgo(1) },
        {},
      ]),
    };
    expect(keys('/', student({ interests: ['python'], progress }))).toEqual([
      'tutor.start.finish:python 4',
      'tutor.start.quiz:python 2',
      'tutor.start.use:python 2',
    ]);
  });

  it('leaves out the lessons opened more than a week ago, in any course', () => {
    const progress = {
      python: course('python', [
        { completed: true, completedAt: daysAgo(20), lastAccessedAt: daysAgo(20) },
      ]),
      java: course('java', [{ lastAccessedAt: daysAgo(8) }]),
      c: course('c', [{ completed: true, completedAt: daysAgo(2), lastAccessedAt: daysAgo(2) }]),
    };
    expect(keys('/', student({ progress }))).toEqual([
      'tutor.start.quiz:c 1',
      'tutor.start.use:c 1',
    ]);
  });

  it('counts a lesson finished long ago and opened again this week', () => {
    const progress = {
      python: course('python', [
        { completed: true, completedAt: daysAgo(30), lastAccessedAt: daysAgo(1) },
      ]),
    };
    expect(keys('/', student({ progress }))).toEqual([
      'tutor.start.quiz:python 1',
      'tutor.start.use:python 1',
    ]);
  });

  it('offers where they left off to a student away for more than a week', () => {
    const progress = {
      python: course('python', [
        { completed: true, completedAt: daysAgo(9), lastAccessedAt: daysAgo(9) },
        { lastAccessedAt: daysAgo(8) },
      ]),
    };
    expect(keys('/', student({ level: 'beginner', interests: ['python'], progress }))).toEqual([
      'tutor.start.resume',
    ]);
  });

  it("puts the page question after the student's own, when there is room", () => {
    const opened = { c: course('c', [{ lastAccessedAt: daysAgo(0) }, {}]) };
    const s = student({ level: 'advanced', interests: ['c'], progress: opened });
    expect(keys('/algorithms', s)).toEqual(['tutor.start.finish:c 1', 'tutor.start.challenge']);

    const done = { completed: true, completedAt: daysAgo(1), lastAccessedAt: daysAgo(1) };
    const progress = { c: course('c', [done, { lastAccessedAt: daysAgo(0) }]) };
    expect(keys('/algorithms', { ...s, progress })).toEqual([
      'tutor.start.finish:c 2',
      'tutor.start.quiz:c 1',
      'tutor.start.use:c 1',
    ]);
  });

  it('keeps the page question first for a new account and fills for its level and picks', () => {
    const progress = { c: course('c', [{}, {}]) };
    expect(keys('/algorithms', student({ level: 'advanced', interests: ['c'], progress }))).toEqual(
      ['tutor.start.challenge', 'tutor.start.next:c 1', 'tutor.start.pointers'],
    );
  });

  it('offers the Git question first to a student who picked Git, once its course is open', () => {
    const s = student({ interests: ['git'] });
    expect(keys('/', s)).toEqual(['tutor.start.course', 'tutor.start.idea', 'tutor.start.help']);

    closed.keys = new Set();
    expect(keys('/', s)).toEqual(['tutor.start.git', 'tutor.start.course', 'tutor.start.idea']);
    expect(keys('/', student({ level: 'advanced', interests: ['git'] }))[0]).toBe(
      'tutor.start.git',
    );
  });

  it('offers the embedded question first to a student who picked it, once its course is open', () => {
    const s = student({ interests: ['embedded'] });
    expect(keys('/', s)).toEqual(['tutor.start.course', 'tutor.start.idea', 'tutor.start.help']);

    closed.keys = new Set(['git']);
    for (const level of [null, 'beginner', 'intermediate', 'advanced'] as const) {
      expect(keys('/', { ...s, level })[0]).toBe('tutor.start.motor');
    }
    // After the course's first lesson, as for any other pick
    const progress = { embedded: course('embedded', [{}, {}]) };
    expect(keys('/', { ...s, progress }).slice(0, 2)).toEqual([
      'tutor.start.next:embedded 1',
      'tutor.start.motor',
    ]);
  });

  it("never offers a closed course's question at random", () => {
    for (let i = 0; i < 20; i++) {
      vi.spyOn(Math, 'random').mockReturnValue(i / 20);
      for (const level of [null, 'beginner', 'intermediate', 'advanced'] as const) {
        const offered = keys('/', student({ level }));
        expect(offered).not.toContain('tutor.start.git');
        expect(offered).not.toContain('tutor.start.motor');
      }
    }
  });
});
