import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockPrisma = {
  projectStepCheck: { findMany: vi.fn(), upsert: vi.fn(), deleteMany: vi.fn() },
  projectCode: { findUnique: vi.fn(), upsert: vi.fn() },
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

  it('reads the student’s code for a project', async () => {
    mockPrisma.projectCode.findUnique.mockResolvedValue({ code: 'print(1)' });
    expect(await repo.findCode(7, 'python', 'library-desk')).toBe('print(1)');
    expect(mockPrisma.projectCode.findUnique).toHaveBeenCalledWith({
      where: {
        userId_language_projectSlug: { userId: 7, language: 'python', projectSlug: 'library-desk' },
      },
      select: { code: true },
    });
  });

  it('answers null before the first save', async () => {
    mockPrisma.projectCode.findUnique.mockResolvedValue(null);
    expect(await repo.findCode(7, 'python', 'library-desk')).toBeNull();
  });

  it('replaces the project’s code on a save', async () => {
    await repo.saveCode(7, 'python', 'library-desk', 'print(2)');
    expect(mockPrisma.projectCode.upsert).toHaveBeenCalledWith({
      where: {
        userId_language_projectSlug: { userId: 7, language: 'python', projectSlug: 'library-desk' },
      },
      create: { userId: 7, language: 'python', projectSlug: 'library-desk', code: 'print(2)' },
      update: { code: 'print(2)' },
    });
  });
});
