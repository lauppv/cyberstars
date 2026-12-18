import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockPrisma = {
  user: { count: vi.fn() },
  userLessonProgress: {
    count: vi.fn(),
    groupBy: vi.fn(),
  },
  tutorPrompt: { count: vi.fn() },
};

vi.mock('../config/db.js', () => ({ prisma: mockPrisma }));

const repo = await import('./admin.repository.js');
const { PEOPLE } = await import('./user.repository.js');

beforeEach(() => vi.clearAllMocks());

describe('userStats', () => {
  it('counts every account in total, per role and verified, students only in the new ones', async () => {
    vi.useFakeTimers({ now: new Date('2026-11-15T12:00:00Z') });
    mockPrisma.user.count
      .mockResolvedValueOnce(17) // total
      .mockResolvedValueOnce(10) // students
      .mockResolvedValueOnce(3) // newLast7Days
      .mockResolvedValueOnce(6) // newLast30Days
      .mockResolvedValueOnce(1) // founders
      .mockResolvedValueOnce(2) // admins
      .mockResolvedValueOnce(4) // bots
      .mockResolvedValueOnce(9); // emailVerified

    const result = await repo.userStats();
    vi.useRealTimers();

    expect(result).toEqual({
      total: 17,
      byRole: { FOUNDER: 1, ADMIN: 2, USER: 10, BOT: 4 },
      emailVerified: 9,
      newLast7Days: 3,
      newLast30Days: 6,
    });
    expect(mockPrisma.user.count.mock.calls).toEqual([
      [],
      [{ where: PEOPLE }],
      [{ where: { ...PEOPLE, createdAt: { gte: new Date('2026-11-08T12:00:00Z') } } }],
      [{ where: { ...PEOPLE, createdAt: { gte: new Date('2026-10-16T12:00:00Z') } } }],
      [{ where: { role: 'FOUNDER' } }],
      [{ where: { role: 'ADMIN' } }],
      [
        {
          where: {
            role: 'USER',
            OR: [
              { email: { endsWith: '@fake.com' } },
              { email: { endsWith: '.fake.com' } },
              { email: { endsWith: '@bots.cyberstars.app' } },
            ],
          },
        },
      ],
      [{ where: { emailConfirmedAt: { not: null } } }],
    ]);
  });

  it('leaves out the admins, the founder and the test accounts', () => {
    expect(PEOPLE).toEqual({
      role: 'USER',
      NOT: {
        OR: [
          { email: { endsWith: '@fake.com' } },
          { email: { endsWith: '.fake.com' } },
          { email: { endsWith: '@bots.cyberstars.app' } },
        ],
      },
    });
  });
});

describe('progressStats', () => {
  const groupBy = mockPrisma.userLessonProgress.groupBy;
  // The order progressStats asks in: openers, finishers, completions per
  // course, top lessons
  function answer(
    openers: object[],
    finishers: object[] = [],
    perCourse: object[] = [],
    top: object[] = [],
  ) {
    groupBy
      .mockResolvedValueOnce(openers)
      .mockResolvedValueOnce(finishers)
      .mockResolvedValueOnce(perCourse)
      .mockResolvedValueOnce(top);
  }

  it('counts per course who opened it, who completed a lesson and how many lessons', async () => {
    mockPrisma.userLessonProgress.count.mockResolvedValueOnce(5);
    answer(
      [
        { courseKey: 'python', userId: 1 },
        { courseKey: 'python', userId: 2 },
        { courseKey: 'python', userId: 3 },
        { courseKey: 'c', userId: 1 },
        { courseKey: 'git', userId: 4 },
      ],
      [
        { courseKey: 'python', userId: 1 },
        { courseKey: 'python', userId: 2 },
        { courseKey: 'c', userId: 1 },
      ],
      [
        { courseKey: 'python', _count: { _all: 4 } },
        { courseKey: 'c', _count: { _all: 1 } },
      ],
      [{ courseKey: 'python', lessonSlug: 'intro', _count: { _all: 4 } }],
    );

    const result = await repo.progressStats();

    expect(result.totalCompletions).toBe(5);
    expect(result.byCourse.slice(0, 3)).toEqual([
      { courseKey: 'python', opened: 3, learners: 2, completions: 4 },
      { courseKey: 'c', opened: 1, learners: 1, completions: 1 },
      { courseKey: 'git', opened: 1, learners: 0, completions: 0 },
    ]);
    // The courses nobody opened follow with their zeros
    for (const course of result.byCourse.slice(3)) {
      expect(course).toMatchObject({ opened: 0, learners: 0, completions: 0 });
    }
    expect(result.topLessons).toEqual([
      { courseKey: 'python', lessonSlug: 'intro', completions: 4 },
    ]);
  });

  it("counts students' lessons only, never the tour lesson", async () => {
    mockPrisma.userLessonProgress.count.mockResolvedValueOnce(0);
    groupBy.mockResolvedValue([]);

    await repo.progressStats();

    const opened = { user: PEOPLE, NOT: { courseKey: 'python', lessonSlug: 'print' } };
    const completed = { ...opened, completed: true };
    expect(mockPrisma.userLessonProgress.count).toHaveBeenCalledWith({ where: completed });
    expect(groupBy.mock.calls.map(([arg]) => arg.where)).toEqual([
      opened,
      completed,
      completed,
      completed,
    ]);
  });

  it('puts the course opened by the most students first, completions breaking a tie', async () => {
    mockPrisma.userLessonProgress.count.mockResolvedValueOnce(0);
    answer(
      [
        { courseKey: 'a', userId: 1 },
        { courseKey: 'b', userId: 1 },
        { courseKey: 'c', userId: 1 },
        { courseKey: 'c', userId: 2 },
      ],
      [],
      [
        { courseKey: 'a', _count: { _all: 1 } },
        { courseKey: 'b', _count: { _all: 9 } },
      ],
    );

    const result = await repo.progressStats();

    expect(result.byCourse.slice(0, 3).map((c) => c.courseKey)).toEqual(['c', 'b', 'a']);
  });
});

describe('tutorStats', () => {
  it('counts the messages sent to the tutor in the last 7 and 30 days', async () => {
    vi.useFakeTimers({ now: new Date('2026-11-15T12:00:00Z') });
    mockPrisma.tutorPrompt.count.mockResolvedValueOnce(42).mockResolvedValueOnce(120);

    const result = await repo.tutorStats();
    vi.useRealTimers();

    expect(result).toEqual({ promptsLast7Days: 42, promptsLast30Days: 120 });
    expect(mockPrisma.tutorPrompt.count).toHaveBeenCalledWith({
      where: { createdAt: { gte: new Date('2026-11-08T12:00:00Z') } },
    });
    expect(mockPrisma.tutorPrompt.count).toHaveBeenCalledWith({
      where: { createdAt: { gte: new Date('2026-10-16T12:00:00Z') } },
    });
  });
});

describe('countPeople', () => {
  it('counts the students among the given accounts', async () => {
    mockPrisma.user.count.mockResolvedValueOnce(2);

    expect(await repo.countPeople([1, 2, 3])).toBe(2);
    expect(mockPrisma.user.count).toHaveBeenCalledWith({
      where: { id: { in: [1, 2, 3] }, ...PEOPLE },
    });
  });
});
