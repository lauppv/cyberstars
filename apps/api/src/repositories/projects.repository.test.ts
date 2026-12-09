import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockPrisma = {
  projectStepCheck: { findMany: vi.fn(), upsert: vi.fn(), deleteMany: vi.fn() },
  projectCode: { findUnique: vi.fn(), findUniqueOrThrow: vi.fn(), findMany: vi.fn() },
  projectTerminal: { findMany: vi.fn() },
  $queryRaw: vi.fn(),
};
vi.mock('../config/db.js', () => ({ prisma: mockPrisma }));

const repo = await import('./projects.repository.js');

beforeEach(() => vi.clearAllMocks());

describe('projects.repository', () => {
  it('lists the student’s ticks, oldest first', async () => {
    mockPrisma.projectStepCheck.findMany.mockResolvedValue([
      { language: 'python', projectSlug: 'library-desk', stepId: 'catalog' },
    ]);
    expect(await repo.listChecks(7)).toEqual([
      { language: 'python', projectSlug: 'library-desk', stepId: 'catalog' },
    ]);
    expect(mockPrisma.projectStepCheck.findMany).toHaveBeenCalledWith({
      where: { userId: 7 },
      select: { language: true, projectSlug: true, stepId: true },
      orderBy: { checkedAt: 'asc' },
    });
  });

  it('ticks a step once, keeping the first tick', async () => {
    await repo.check(7, 'python', 'library-desk', 'list');
    expect(mockPrisma.projectStepCheck.upsert).toHaveBeenCalledWith({
      where: {
        userId_language_projectSlug_stepId: {
          userId: 7,
          language: 'python',
          projectSlug: 'library-desk',
          stepId: 'list',
        },
      },
      create: { userId: 7, language: 'python', projectSlug: 'library-desk', stepId: 'list' },
      update: {},
    });
  });

  it('unticks a step, ticked or not', async () => {
    await repo.uncheck(7, 'python', 'library-desk', 'list');
    expect(mockPrisma.projectStepCheck.deleteMany).toHaveBeenCalledWith({
      where: { userId: 7, language: 'python', projectSlug: 'library-desk', stepId: 'list' },
    });
  });

  it('reads the student’s code for a project and when it was saved', async () => {
    const row = { code: 'print(1)', updatedAt: new Date('2026-11-30T10:00:00Z') };
    mockPrisma.projectCode.findUnique.mockResolvedValue(row);
    expect(await repo.findCode(7, 'python', 'library-desk', 'ro')).toEqual(row);
    expect(mockPrisma.projectCode.findUnique).toHaveBeenCalledWith({
      where: {
        userId_language_projectSlug_lang: {
          userId: 7,
          language: 'python',
          projectSlug: 'library-desk',
          lang: 'ro',
        },
      },
      select: { code: true, updatedAt: true },
    });
  });

  it('answers null before the first save', async () => {
    mockPrisma.projectCode.findUnique.mockResolvedValue(null);
    expect(await repo.findCode(7, 'python', 'library-desk', 'en')).toBeNull();
  });

  it('replaces the project’s code on a save, unless its tab saved a newer one', async () => {
    const at = new Date('2026-11-30T10:00:00Z');
    mockPrisma.$queryRaw.mockResolvedValue([{ updated_at: at }]);
    expect(
      await repo.saveCode(7, 'python', 'library-desk', 'ro', 'print(2)', { writer: 'tab', seq: 3 }),
    ).toBe(at);
    const [sql, ...values] = mockPrisma.$queryRaw.mock.calls[0];
    expect(values).toEqual([7, 'python', 'library-desk', 'ro', 'print(2)', 'tab', 3]);
    expect(sql.join('?')).toContain('ON CONFLICT (user_id, language, project_slug, lang)');
    expect(sql.join('?')).toContain('project_codes.seq < EXCLUDED.seq');
  });

  it('answers when the newer save the account holds was made, for a dropped one', async () => {
    const at = new Date('2026-11-30T10:00:00Z');
    mockPrisma.$queryRaw.mockResolvedValue([]);
    mockPrisma.projectCode.findUniqueOrThrow.mockResolvedValue({ updatedAt: at });
    expect(
      await repo.saveCode(7, 'python', 'library-desk', 'en', 'print(1)', { writer: 'tab', seq: 1 }),
    ).toBe(at);
  });

  it('names the languages the student wrote code in, an empty editor not counted', async () => {
    mockPrisma.projectCode.findMany.mockResolvedValue([{ lang: 'en' }]);
    expect(await repo.findCodeLangs(7, 'python', 'library-desk')).toEqual(['en']);
    expect(mockPrisma.projectCode.findMany).toHaveBeenCalledWith({
      where: { userId: 7, language: 'python', projectSlug: 'library-desk', NOT: { code: '' } },
      select: { lang: true },
    });
  });

  it('names the languages a Linux project’s terminal kept files in', async () => {
    mockPrisma.projectTerminal.findMany.mockResolvedValue([{ lang: 'ro' }]);
    expect(await repo.findTerminalLangs(7, 'downloads-cleanup')).toEqual(['ro']);
    expect(mockPrisma.projectTerminal.findMany).toHaveBeenCalledWith({
      where: { userId: 7, projectSlug: 'downloads-cleanup' },
      select: { lang: true },
    });
  });
});
