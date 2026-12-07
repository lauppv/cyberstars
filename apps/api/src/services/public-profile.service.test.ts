import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockUserRepo = { findById: vi.fn() };
const mockProgressRepo = {
  getCompletedByCourse: vi.fn(),
  getActivityDates: vi.fn(),
};

// Fabricate `n` completed lesson slugs for a course, matching the repo shape.
function slugs(courseKey: string, n: number): string[] {
  return Array.from({ length: n }, (_, i) => `${courseKey}-${i + 1}`);
}
const mockLeaderboardService = { getMyRank: vi.fn() };
const mockLaniakeaRepo = { listPasses: vi.fn() };
const mockProjectsRepo = { listCompletions: vi.fn() };
const mockActivityService = { computeStreak: vi.fn() };
const mockConnectionsService = { relationTo: vi.fn(), publicConnections: vi.fn() };
const mockBlocksService = { isBlockedBy: vi.fn(async () => false) };

vi.mock('../repositories/user.repository.js', () => mockUserRepo);
vi.mock('../repositories/progress.repository.js', () => mockProgressRepo);
vi.mock('./leaderboard.service.js', () => mockLeaderboardService);
vi.mock('../repositories/laniakea.repository.js', () => mockLaniakeaRepo);
vi.mock('../repositories/projects.repository.js', () => mockProjectsRepo);
vi.mock('./activity.service.js', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./activity.service.js')>()),
  ...mockActivityService,
}));
vi.mock('./connections.service.js', () => mockConnectionsService);
vi.mock('./blocks.service.js', () => mockBlocksService);
// No web course exists yet, so web-js plays a closed course here
vi.mock('@cyberstars/shared/constants', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@cyberstars/shared/constants')>()),
  isClosedCourse: (courseKey: string) => courseKey === 'web-js',
}));

const { getPublicProfile } = await import('./public-profile.service.js');
const { courseParts } = await import('@cyberstars/content/curriculum');

function makeUser(overrides: Record<string, unknown> = {}) {
  return {
    id: 7,
    name: 'Nova',
    avatarUrl: '/uploads/avatars/nova.png',
    bio: 'Exploring the cosmos',
    status: 'coding',
    statusExpiresAt: new Date('2999-01-01T00:00:00Z'),
    createdAt: new Date('2025-01-01T00:00:00Z'),
    emailConfirmedAt: new Date('2025-01-02T00:00:00Z'),
    showBio: true,
    showStats: true,
    showProgress: true,
    showConnections: true,
    ...overrides,
  };
}

beforeEach(() => {
  vi.clearAllMocks();
  mockProgressRepo.getCompletedByCourse.mockResolvedValue([]);
  mockProgressRepo.getActivityDates.mockResolvedValue([]);
  mockLaniakeaRepo.listPasses.mockResolvedValue([]);
  mockProjectsRepo.listCompletions.mockResolvedValue([]);
  mockLeaderboardService.getMyRank.mockResolvedValue(null);
  mockActivityService.computeStreak.mockReturnValue(0);
  mockConnectionsService.relationTo.mockResolvedValue('none');
  mockConnectionsService.publicConnections.mockResolvedValue({ users: [], count: 0 });
});

describe('getPublicProfile', () => {
  it('throws 404 when the user does not exist', async () => {
    mockUserRepo.findById.mockResolvedValue(null);
    await expect(getPublicProfile(99, null)).rejects.toMatchObject({ statusCode: 404 });
  });

  it('always exposes name, avatar and member-since', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser());
    const p = await getPublicProfile(7, null);
    expect(p.userId).toBe(7);
    expect(p.name).toBe('Nova');
    expect(p.avatarUrl).toBe('/uploads/avatars/nova.png');
    expect(p.memberSince).toBe('2025-01-01T00:00:00.000Z');
    expect(p.emailConfirmed).toBe(true);
  });

  it('says the role, for an admin to change it', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ role: 'MODERATOR' }));
    const p = await getPublicProfile(7, 42);
    expect(p.role).toBe('MODERATOR');
    expect(p.staff).toBe(true);
  });

  it('says when the email is not confirmed yet', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ emailConfirmedAt: null }));
    const p = await getPublicProfile(7, null);
    expect(p.emailConfirmed).toBe(false);
  });

  it('hides every optional section for another viewer when all flags are off', async () => {
    mockUserRepo.findById.mockResolvedValue(
      makeUser({
        showBio: false,
        showStats: false,
        showProgress: false,
        showConnections: false,
      }),
    );
    const p = await getPublicProfile(7, 42);
    expect(p.isSelf).toBe(false);
    expect(p.bio).toBeNull();
    expect(p.status).toBeNull();
    expect(p.stats).toBeNull();
    expect(p.progress).toBeNull();
    expect(p.activity).toBeNull();
    expect(p.connections).toBeNull();
    // Nothing beyond the base lookup should be fetched.
    expect(mockLeaderboardService.getMyRank).not.toHaveBeenCalled();
    expect(mockProgressRepo.getCompletedByCourse).not.toHaveBeenCalled();
    expect(mockProgressRepo.getActivityDates).not.toHaveBeenCalled();
  });

  it('shows everything to the owner even with all flags off', async () => {
    mockUserRepo.findById.mockResolvedValue(
      makeUser({ showBio: false, showStats: false, showProgress: false }),
    );
    const p = await getPublicProfile(7, 7);
    expect(p.isSelf).toBe(true);
    expect(p.bio).toBe('Exploring the cosmos');
    expect(p.status).toBe('coding');
    expect(p.stats).not.toBeNull();
    expect(p.progress).not.toBeNull();
  });

  it('reveals bio and status to others when showBio is on', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false, showProgress: false }));
    const p = await getPublicProfile(7, 42);
    expect(p.bio).toBe('Exploring the cosmos');
    expect(p.status).toBe('coding');
  });

  it('nulls an expired status', async () => {
    mockUserRepo.findById.mockResolvedValue(
      makeUser({ statusExpiresAt: new Date('2000-01-01T00:00:00Z') }),
    );
    const p = await getPublicProfile(7, 7);
    expect(p.status).toBeNull();
    // Bio is unaffected by status expiry.
    expect(p.bio).toBe('Exploring the cosmos');
  });

  it('derives lessonsDone and activeCourses from live counts, not the cached rank', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showProgress: false }));
    mockProgressRepo.getCompletedByCourse.mockResolvedValue([
      { courseKey: 'python', slugs: slugs('python', 12) },
      { courseKey: 'linux', slugs: slugs('linux', 3) },
      { courseKey: 'algo-c', slugs: slugs('algo-c', 5) }, // not a MAIN/TERMINAL course
    ]);
    // Stale leaderboard lessonsDone must be ignored in favour of the counts sum.
    mockLeaderboardService.getMyRank.mockResolvedValue({
      rank: 5,
      totalXp: 150,
      lessonsDone: 999,
      level: 2,
      titleKey: 'level.title.2',
    });
    mockActivityService.computeStreak.mockReturnValue(4);

    const p = await getPublicProfile(7, 42);
    expect(p.stats).toEqual({
      lessonsDone: 20,
      activeCourses: 2,
      streak: 4,
      // Sorted most-completed first, each carrying its completed slug list.
      courses: [
        { courseKey: 'python', lessons: slugs('python', 12) },
        { courseKey: 'algo-c', lessons: slugs('algo-c', 5) },
        { courseKey: 'linux', lessons: slugs('linux', 3) },
      ],
    });
  });

  it('builds the progress section from the leaderboard rank', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false }));
    mockProgressRepo.getCompletedByCourse.mockResolvedValue([
      { courseKey: 'python', slugs: slugs('python', 12) },
      { courseKey: 'algo-c', slugs: slugs('algo-c', 3) },
    ]);
    mockLeaderboardService.getMyRank.mockResolvedValue({
      rank: 5,
      totalXp: 150,
      lessonsDone: 15,
      level: 2,
      titleKey: 'level.title.2',
    });

    const p = await getPublicProfile(7, 42);
    // python: First Steps + 1 tier = 2; algo-c: First Steps only = 1 → 3 badges.
    expect(p.progress).toEqual({
      level: 2,
      totalXp: 150,
      titleKey: 'level.title.2',
      rank: 5,
      badges: 3,
      badgeList: [
        { kind: 'course', key: 'python', level: 0 },
        { kind: 'course', key: 'python', level: 1 },
        { kind: 'course', key: 'algo-c', level: 0 },
      ],
    });
  });

  it('leaves a closed course out of the lessons, the courses and the badges', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser());
    mockProgressRepo.getCompletedByCourse.mockResolvedValue([
      { courseKey: 'python', slugs: slugs('python', 2) },
      { courseKey: 'web-js', slugs: slugs('web-js', 11) },
    ]);

    const p = await getPublicProfile(7, 42);
    expect(p.stats).toMatchObject({
      lessonsDone: 2,
      activeCourses: 1,
      courses: [{ courseKey: 'python', lessons: slugs('python', 2) }],
    });
    expect(p.progress?.badgeList).toEqual([{ kind: 'course', key: 'python', level: 0 }]);
  });

  it('skips the activity query and drops empty-slug courses from badges when only progress is shown', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false }));
    mockProgressRepo.getCompletedByCourse.mockResolvedValue([
      { courseKey: 'python', slugs: slugs('python', 2) },
      { courseKey: 'java', slugs: [] }, // no completions -> earns no badge
    ]);
    mockLeaderboardService.getMyRank.mockResolvedValue(null);

    const p = await getPublicProfile(7, 42);
    expect(p.activity).toBeNull();
    expect(mockProgressRepo.getActivityDates).not.toHaveBeenCalled();
    expect(mockLaniakeaRepo.listPasses).not.toHaveBeenCalled();
    expect(p.progress?.badgeList).toEqual([{ kind: 'course', key: 'python', level: 0 }]);
  });

  it('gives the web course its first tiers and a badge for each part finished', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false }));
    const [home] = courseParts['web-dev'];
    mockProgressRepo.getCompletedByCourse.mockResolvedValue([
      { courseKey: 'web-dev', slugs: home.lessons },
    ]);

    const p = await getPublicProfile(7, 42);
    expect(p.progress?.badgeList).toEqual([
      ...[0, 1, 2, 3, 4].map((level) => ({ kind: 'course', key: 'web-dev', level })),
      { kind: 'part', key: home.key, level: 3 },
    ]);
  });

  it("counts a language's finished projects, leaving out one no longer in the catalog", async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false }));
    mockProjectsRepo.listCompletions.mockResolvedValue(
      ['league-table', 'month-calendar', 'wordle-referee', 'gone'].map((projectSlug) => ({
        language: 'python',
        projectSlug,
        completedAt: new Date(),
      })),
    );

    const p = await getPublicProfile(7, 42);
    expect(p.progress?.badgeList).toEqual([
      { kind: 'project', key: 'python', level: 0 },
      { kind: 'project', key: 'python', level: 1 },
    ]);
  });

  it('returns the owner their recent activity by kind, filtered to the window', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false, showProgress: false }));
    const recent = new Date();
    const old = new Date(Date.now() - 400 * 86_400_000); // outside the ~380-day window
    mockProgressRepo.getActivityDates.mockResolvedValue([
      { courseKey: 'python', completedAt: recent, lastAccessedAt: recent },
      { courseKey: 'algo-c', completedAt: recent, lastAccessedAt: recent },
      { courseKey: 'python', completedAt: old, lastAccessedAt: old },
      { courseKey: 'java', completedAt: null, lastAccessedAt: recent }, // accessed but never completed
    ]);
    mockLaniakeaRepo.listPasses.mockResolvedValue([recent, old]);

    const p = await getPublicProfile(7, 7);
    expect(p.activity).toEqual([
      { at: recent.toISOString(), kind: 'recap' },
      { at: recent.toISOString(), kind: 'lesson' },
      { at: recent.toISOString(), kind: 'algo' },
    ]);
  });

  it('counts Laniakea passes in the streak shown to others', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showProgress: false }));
    const passed = new Date();
    mockLaniakeaRepo.listPasses.mockResolvedValue([passed]);

    await getPublicProfile(7, 42);
    expect(mockLaniakeaRepo.listPasses).toHaveBeenCalledWith(7);
    expect(mockActivityService.computeStreak).toHaveBeenCalledWith([{ at: passed, kind: 'recap' }]);
  });

  it('never shows the heatmap to another viewer or a visitor', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false, showProgress: false }));
    mockProgressRepo.getActivityDates.mockResolvedValue([
      { courseKey: 'python', completedAt: new Date(), lastAccessedAt: new Date() },
    ]);

    expect((await getPublicProfile(7, 42)).activity).toBeNull();
    expect((await getPublicProfile(7, null)).activity).toBeNull();
    expect(mockProgressRepo.getActivityDates).not.toHaveBeenCalled();
    expect(mockLaniakeaRepo.listPasses).not.toHaveBeenCalled();
  });

  it('reports rank as null and falls back to computed level for an unranked user', async () => {
    mockUserRepo.findById.mockResolvedValue(makeUser({ showStats: false }));
    mockProgressRepo.getCompletedByCourse.mockResolvedValue([]);
    mockLeaderboardService.getMyRank.mockResolvedValue(null);

    const p = await getPublicProfile(7, 42);
    expect(p.progress?.rank).toBeNull();
    expect(p.progress?.totalXp).toBe(0);
    expect(p.progress?.level).toBe(1); // levelFromXp(0)
    expect(p.progress?.badges).toBe(0);
  });
});
