import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Request, Response } from 'express';

const mockService = {
  listChecks: vi.fn(),
  setCheck: vi.fn(),
  listCompletions: vi.fn(),
  complete: vi.fn(),
  getCode: vi.fn(),
  saveCode: vi.fn(),
  workLangs: vi.fn(),
};
vi.mock('../services/projects.service.js', () => mockService);
const mockRunProjectTests = vi.fn();
vi.mock('../services/lesson-tests.service.js', () => ({
  runProjectTests: (...a: unknown[]) => mockRunProjectTests(...a),
}));

const { listChecks, setCheck, listCompletions, runTests, getCode, saveCode, workLangs, demoInput } =
  await import('./projects.controller.js');

function mockRes(): Response {
  return {
    json: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn().mockReturnThis(),
  } as unknown as Response;
}

beforeEach(() => vi.clearAllMocks());

describe('listChecks', () => {
  it('answers the student’s ticks', async () => {
    mockService.listChecks.mockResolvedValue([{ stepId: 'catalog' }]);
    const res = mockRes();
    await listChecks({ user: { id: 7 } } as unknown as Request, res, vi.fn());
    expect(mockService.listChecks).toHaveBeenCalledWith(7);
    expect(res.json).toHaveBeenCalledWith([{ stepId: 'catalog' }]);
  });

  it('hands a failure on', async () => {
    const err = new Error('db down');
    mockService.listChecks.mockRejectedValue(err);
    const next = vi.fn();
    await listChecks({ user: { id: 7 } } as unknown as Request, mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('setCheck', () => {
  const req = {
    user: { id: 7 },
    params: { language: 'python', slug: 'library-desk', stepId: 'list' },
    body: { checked: true },
  } as unknown as Request;

  it('ticks the step and answers with no body', async () => {
    const res = mockRes();
    await setCheck(req, res, vi.fn());
    expect(mockService.setCheck).toHaveBeenCalledWith(7, 'python', 'library-desk', 'list', true);
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.end).toHaveBeenCalled();
  });

  it('hands a refusal on', async () => {
    const err = new Error('Step not found');
    mockService.setCheck.mockRejectedValue(err);
    const next = vi.fn();
    await setCheck(req, mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('listCompletions', () => {
  it('answers the projects the student finished', async () => {
    mockService.listCompletions.mockResolvedValue([{ slug: 'library-desk' }]);
    const res = mockRes();
    await listCompletions({ user: { id: 7 } } as unknown as Request, res, vi.fn());
    expect(mockService.listCompletions).toHaveBeenCalledWith(7);
    expect(res.json).toHaveBeenCalledWith([{ slug: 'library-desk' }]);
  });
});

describe('runTests', () => {
  const req = (user?: { id: number }) =>
    ({
      user,
      cookies: user ? {} : { guestId: '3f2c8a4e-9b1d-4c7a-8e5f-0a6b2d9c1e74' },
      ip: '127.0.0.1',
      get: () => undefined,
      params: { language: 'python', slug: 'library-desk' },
      body: { code: 'print(1)', lang: 'ro' },
    }) as unknown as Request;

  it('judges the program, and a signed-in student’s pass finishes the project', async () => {
    mockRunProjectTests.mockResolvedValue({ status: 'passed' });
    const res = mockRes();
    await runTests(req({ id: 7 }), res, vi.fn());
    expect(mockRunProjectTests).toHaveBeenCalledWith(
      'user:7',
      'python',
      'library-desk',
      'print(1)',
      undefined,
      null,
      'ro',
    );
    expect(mockService.complete).toHaveBeenCalledWith(7, 'python', 'library-desk');
    expect(res.json).toHaveBeenCalledWith({ status: 'passed' });
  });

  it('finishes nothing on a failing run, nor for a guest', async () => {
    mockRunProjectTests.mockResolvedValueOnce({ status: 'failed' });
    await runTests(req({ id: 7 }), mockRes(), vi.fn());
    mockRunProjectTests.mockResolvedValueOnce({ status: 'passed' });
    await runTests(req(), mockRes(), vi.fn());
    expect(mockService.complete).not.toHaveBeenCalled();
  });

  it('keeps the verdict when saving the completion fails', async () => {
    mockRunProjectTests.mockResolvedValue({ status: 'passed' });
    mockService.complete.mockRejectedValueOnce(new Error('db down'));
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = mockRes();
    const next = vi.fn();
    await runTests(req({ id: 7 }), res, next);
    expect(res.json).toHaveBeenCalledWith({ status: 'passed' });
    expect(next).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});

describe('workLangs', () => {
  const req = {
    user: { id: 7 },
    params: { language: 'python', slug: 'library-desk' },
  } as unknown as Request;

  it('answers the languages the student has work kept in', async () => {
    mockService.workLangs.mockResolvedValue(['en']);
    const res = mockRes();
    await workLangs(req, res, vi.fn());
    expect(mockService.workLangs).toHaveBeenCalledWith(7, 'python', 'library-desk');
    expect(res.json).toHaveBeenCalledWith({ langs: ['en'] });
  });

  it('hands a failure on', async () => {
    const err = new Error('db down');
    mockService.workLangs.mockRejectedValue(err);
    const next = vi.fn();
    await workLangs(req, mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('getCode', () => {
  const req = {
    user: { id: 7 },
    params: { language: 'python', slug: 'library-desk' },
    query: { lang: 'ro' },
  } as unknown as Request;

  it('answers the student’s code in the page’s language, null before the first save', async () => {
    mockService.getCode.mockResolvedValue(null);
    const res = mockRes();
    await getCode(req, res, vi.fn());
    expect(mockService.getCode).toHaveBeenCalledWith(7, 'python', 'library-desk', 'ro');
    expect(res.json).toHaveBeenCalledWith({ code: null, updatedAt: null });
  });

  it('answers when the code was saved', async () => {
    mockService.getCode.mockResolvedValue({
      code: 'print(1)',
      updatedAt: new Date('2026-11-30T10:00:00Z'),
    });
    const res = mockRes();
    await getCode(req, res, vi.fn());
    expect(res.json).toHaveBeenCalledWith({
      code: 'print(1)',
      updatedAt: '2026-11-30T10:00:00.000Z',
    });
  });

  it('hands a failure on', async () => {
    const err = new Error('db down');
    mockService.getCode.mockRejectedValue(err);
    const next = vi.fn();
    await getCode(req, mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('saveCode', () => {
  const req = {
    user: { id: 7 },
    params: { language: 'python', slug: 'library-desk' },
    body: { code: 'print(1)', writer: 'tab', seq: 2, lang: 'ro' },
  } as unknown as Request;

  it('saves the code and answers when the account’s code was saved', async () => {
    mockService.saveCode.mockResolvedValue(new Date('2026-11-30T10:00:00Z'));
    const res = mockRes();
    await saveCode(req, res, vi.fn());
    expect(mockService.saveCode).toHaveBeenCalledWith(
      7,
      'python',
      'library-desk',
      'ro',
      'print(1)',
      { writer: 'tab', seq: 2 },
    );
    expect(res.json).toHaveBeenCalledWith({ updatedAt: '2026-11-30T10:00:00.000Z' });
  });

  it('hands a failure on', async () => {
    const err = new Error('db down');
    mockService.saveCode.mockRejectedValue(err);
    const next = vi.fn();
    await saveCode(req, mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('demoInput', () => {
  const ask = (language: string, slug: string, lang?: string) => {
    const res = mockRes();
    demoInput({ params: { language, slug }, query: { lang } } as unknown as Request, res);
    return res;
  };

  it('answers the example the demo pastes, in the language the page shows', () => {
    const en = ask('python', 'league-table', 'en');
    const ro = ask('python', 'league-table', 'ro');
    const input = (res: Response) => vi.mocked(res.json).mock.calls[0][0].input as string;
    expect(input(en)).toContain('Lions');
    expect(input(ro)).not.toBe(input(en));
  });

  it.each([
    ['a Linux project', 'linux', 'downloads-cleanup'],
    ['a project not in the catalog', 'python', 'no-such-project'],
  ])('answers 404 for %s', (_name, language, slug) => {
    const res = ask(language, slug);
    expect(res.status).toHaveBeenCalledWith(404);
  });
});
