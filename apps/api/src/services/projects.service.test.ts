import { describe, it, expect, vi, beforeEach } from 'vitest';

const mockRepo = {
  listChecks: vi.fn(),
  check: vi.fn(),
  uncheck: vi.fn(),
  listCompletions: vi.fn(),
  complete: vi.fn(),
  findCode: vi.fn(),
  saveCode: vi.fn(),
  findCodeLangs: vi.fn(),
  findTerminalLangs: vi.fn(),
};
vi.mock('../repositories/projects.repository.js', () => mockRepo);

const { listChecks, setCheck, listCompletions, complete, getCode, saveCode, workLangs } =
  await import('./projects.service.js');

beforeEach(() => vi.clearAllMocks());

describe('projects.service listChecks', () => {
  it('returns the ticks of steps still in the catalog', async () => {
    mockRepo.listChecks.mockResolvedValue([
      { language: 'python', projectSlug: 'library-desk', stepId: 'catalog' },
      // A step taken out of the project, and a project gone from the catalog
      { language: 'python', projectSlug: 'library-desk', stepId: 'gone' },
      { language: 'c', projectSlug: 'nothing', stepId: 'catalog' },
    ]);
    expect(await listChecks(7)).toEqual([
      { language: 'python', slug: 'library-desk', stepId: 'catalog' },
    ]);
    expect(mockRepo.listChecks).toHaveBeenCalledWith(7);
  });
});

describe('projects.service setCheck', () => {
  it('ticks a step of a project', async () => {
    await setCheck(7, 'python', 'library-desk', 'borrow', true);
    expect(mockRepo.check).toHaveBeenCalledWith(7, 'python', 'library-desk', 'borrow');
    expect(mockRepo.uncheck).not.toHaveBeenCalled();
  });

  it('unticks it', async () => {
    await setCheck(7, 'python', 'library-desk', 'borrow', false);
    expect(mockRepo.uncheck).toHaveBeenCalledWith(7, 'python', 'library-desk', 'borrow');
    expect(mockRepo.check).not.toHaveBeenCalled();
  });

  it.each([
    ['java', 'library-desk', 'borrow', 'Project not found'],
    ['python', 'nope', 'borrow', 'Project not found'],
    ['python', 'library-desk', 'nope', 'Step not found'],
  ])('refuses %s/%s step %s with a 404', async (language, slug, stepId, message) => {
    await expect(setCheck(7, language, slug, stepId, true)).rejects.toMatchObject({
      statusCode: 404,
      message,
    });
    expect(mockRepo.check).not.toHaveBeenCalled();
  });
});

describe('projects.service completions', () => {
  it('lists the finished projects still in the catalog', async () => {
    mockRepo.listCompletions.mockResolvedValue([
      {
        language: 'python',
        projectSlug: 'library-desk',
        completedAt: new Date('2026-11-08T10:00:00Z'),
      },
      { language: 'c', projectSlug: 'gone', completedAt: new Date('2026-11-08T11:00:00Z') },
    ]);
    expect(await listCompletions(7)).toEqual([
      { language: 'python', slug: 'library-desk', completedAt: '2026-11-08T10:00:00.000Z' },
    ]);
  });

  it('finishes a project of the catalog, and only one', async () => {
    await complete(7, 'python', 'library-desk');
    expect(mockRepo.complete).toHaveBeenCalledWith(7, 'python', 'library-desk');
    await expect(complete(7, 'python', 'nope')).rejects.toMatchObject({ statusCode: 404 });
    expect(mockRepo.complete).toHaveBeenCalledTimes(1);
  });
});

describe('projects.service code', () => {
  it('reads the student’s code for a project', async () => {
    const row = { code: 'print(1)', updatedAt: new Date() };
    mockRepo.findCode.mockResolvedValue(row);
    expect(await getCode(7, 'python', 'library-desk', undefined)).toBe(row);
    expect(mockRepo.findCode).toHaveBeenCalledWith(7, 'python', 'library-desk', 'en');
  });

  it('saves it', async () => {
    const writer = { writer: 'tab', seq: 1 };
    const at = new Date();
    mockRepo.saveCode.mockResolvedValue(at);
    expect(await saveCode(7, 'python', 'library-desk', 'en', 'print(2)', writer)).toBe(at);
    expect(mockRepo.saveCode).toHaveBeenCalledWith(
      7,
      'python',
      'library-desk',
      'en',
      'print(2)',
      writer,
    );
  });

  it('keeps a Romanian page’s code apart, in the language the project is shown in', async () => {
    await getCode(7, 'python', 'library-desk', 'ro');
    expect(mockRepo.findCode).toHaveBeenCalledWith(7, 'python', 'library-desk', 'ro');
    await saveCode(7, 'python', 'library-desk', 'ro', 'x', { writer: 'tab', seq: 1 });
    expect(mockRepo.saveCode).toHaveBeenCalledWith(7, 'python', 'library-desk', 'ro', 'x', {
      writer: 'tab',
      seq: 1,
    });
    // Anything else is the English page's
    await getCode(7, 'python', 'library-desk', 'de');
    expect(mockRepo.findCode).toHaveBeenLastCalledWith(7, 'python', 'library-desk', 'en');
  });

  it('refuses a project not in the catalog', async () => {
    await expect(getCode(7, 'python', 'nothing', 'en')).rejects.toMatchObject({
      statusCode: 404,
    });
    await expect(
      saveCode(7, 'python', 'nothing', 'en', 'x', { writer: 'tab', seq: 1 }),
    ).rejects.toMatchObject({ statusCode: 404 });
    expect(mockRepo.saveCode).not.toHaveBeenCalled();
  });

  it('refuses a Linux project, whose work lives in its terminal', async () => {
    await expect(
      saveCode(7, 'linux', 'downloads-cleanup', 'en', 'ls', { writer: 'tab', seq: 1 }),
    ).rejects.toMatchObject({
      statusCode: 400,
    });
    expect(mockRepo.saveCode).not.toHaveBeenCalled();
  });
});

describe('projects.service workLangs', () => {
  it('names the languages a code project’s code is kept in, English first', async () => {
    mockRepo.findCodeLangs.mockResolvedValue(['ro', 'en']);
    expect(await workLangs(7, 'python', 'library-desk')).toEqual(['en', 'ro']);
    expect(mockRepo.findCodeLangs).toHaveBeenCalledWith(7, 'python', 'library-desk');
  });

  it('names those a Linux project’s terminal kept files in', async () => {
    mockRepo.findTerminalLangs.mockResolvedValue(['en']);
    expect(await workLangs(7, 'linux', 'downloads-cleanup')).toEqual(['en']);
    expect(mockRepo.findTerminalLangs).toHaveBeenCalledWith(7, 'downloads-cleanup');
    expect(mockRepo.findCodeLangs).not.toHaveBeenCalled();
  });

  it('refuses a project not in the catalog', async () => {
    await expect(workLangs(7, 'python', 'nothing')).rejects.toMatchObject({ statusCode: 404 });
  });
});
