import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Request, Response, NextFunction } from 'express';

process.env.DB_USER = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'test';
process.env.DB_PASSWORD = 'test';

const mockRunLessonTests = vi.fn();
const mockMarkComplete = vi.fn();
const mockRecord = vi.fn();
const mockListForLesson = vi.fn();
const mockGetForUser = vi.fn();

vi.mock('../services/lesson-tests.service.js', () => ({
  runLessonTests: (...args: unknown[]) => mockRunLessonTests(...args),
}));
const mockNoteRun = vi.fn();
vi.mock('../services/run-times.service.js', () => ({
  noteRun: (...args: unknown[]) => mockNoteRun(...args),
}));
vi.mock('../services/progress.service.js', () => ({
  markComplete: (...args: unknown[]) => mockMarkComplete(...args),
}));
vi.mock('../services/submissions.service.js', () => ({
  record: (...args: unknown[]) => mockRecord(...args),
  listForLesson: (...args: unknown[]) => mockListForLesson(...args),
  getForUser: (...args: unknown[]) => mockGetForUser(...args),
}));
vi.mock('@prisma/client', () => ({
  PrismaClient: class {
    constructor() {
      return {};
    }
  },
}));

const ctrl = await import('./tests.controller.js');
// A guest id shaped like the ones the server hands out
const GUEST = '3f2c8a4e-9b1d-4c7a-8e5f-0a6b2d9c1e74';

function mockReq(overrides: Partial<Request> = {}): Request {
  return {
    params: { courseKey: 'python', lessonSlug: 'booleans' },
    body: { code: 'print(1)', lang: 'en' },
    cookies: {},
    get: () => undefined,
    ...overrides,
  } as unknown as Request;
}

function mockRes(): Response {
  return { json: vi.fn().mockReturnThis(), on: vi.fn() } as unknown as Response;
}

const next: NextFunction = vi.fn();

beforeEach(() => vi.clearAllMocks());

describe('resolveOwnerKey', () => {
  it('keys a logged-in user by id', () => {
    expect(ctrl.resolveOwnerKey(mockReq({ user: { id: 7 } as Request['user'] }))).toBe('user:7');
  });

  it('keys a guest by the guestId cookie', () => {
    expect(ctrl.resolveOwnerKey(mockReq({ cookies: { guestId: GUEST } }))).toBe(`guest:${GUEST}`);
  });

  it('gives no key for a guestId the server never handed out', () => {
    expect(ctrl.resolveOwnerKey(mockReq({ cookies: { guestId: 'user:5' } }))).toBeNull();
  });

  it('returns null when neither is present', () => {
    expect(ctrl.resolveOwnerKey(mockReq())).toBeNull();
  });
});

describe('runTests', () => {
  it('marks the lesson complete server-side when a logged-in user passes', async () => {
    mockRunLessonTests.mockResolvedValue({ status: 'passed' });
    const req = mockReq({ user: { id: 7 } as Request['user'] });
    const res = mockRes();

    await ctrl.runTests(req, res, next);

    expect(mockMarkComplete).toHaveBeenCalledWith(7, 'python', 'booleans');
    expect(res.json).toHaveBeenCalledWith({ status: 'passed' });
  });

  it('does not mark complete for a guest who passes (no account, no progress)', async () => {
    mockRunLessonTests.mockResolvedValue({ status: 'passed' });
    const req = mockReq({ cookies: { guestId: GUEST } });
    const res = mockRes();

    await ctrl.runTests(req, res, next);

    expect(mockMarkComplete).not.toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ status: 'passed' });
  });

  it('notes how long the verdict took, in the language the code ran in', async () => {
    mockRunLessonTests.mockResolvedValue({ status: 'failed' });
    const params = { courseKey: 'algo-trees-graphs', lessonSlug: 'max-depth' };
    const body = { code: 'x', lang: 'en', language: 'java' };
    await ctrl.runTests(mockReq({ params, body, cookies: { guestId: GUEST } }), mockRes(), next);
    expect(mockNoteRun).toHaveBeenCalledWith(
      { userId: null, lesson: params },
      {
        kind: 'tests',
        language: 'java',
        waitMs: 0,
        compileMs: null,
        runMs: expect.any(Number),
      },
    );
  });

  it('notes nothing for a run with no verdict', async () => {
    mockRunLessonTests.mockRejectedValue(new Error('busy'));
    await ctrl.runTests(mockReq(), mockRes(), next);
    expect(mockNoteRun).not.toHaveBeenCalled();
  });

  it('ends the run and answers nothing once the page is gone', async () => {
    const res = mockRes();
    mockRunLessonTests.mockImplementation(async (...args: unknown[]) => {
      const close = vi.mocked(res.on).mock.calls.find(([event]) => event === 'close')![1];
      close();
      (args.at(-1) as AbortSignal).throwIfAborted();
    });
    await ctrl.runTests(mockReq({ user: { id: 7 } as Request['user'] }), res, next);
    expect(mockRunLessonTests).toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it('does not mark complete when the verdict is not passed', async () => {
    mockRunLessonTests.mockResolvedValue({ status: 'failed' });
    const req = mockReq({ user: { id: 7 } as Request['user'] });
    const res = mockRes();

    await ctrl.runTests(req, res, next);

    expect(mockMarkComplete).not.toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ status: 'failed' });
  });

  it('still returns the passing verdict when persisting completion fails', async () => {
    mockRunLessonTests.mockResolvedValue({ status: 'passed' });
    mockMarkComplete.mockRejectedValue(new Error('db down'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const req = mockReq({ user: { id: 7 } as Request['user'] });
    const res = mockRes();

    await ctrl.runTests(req, res, next);

    expect(res.json).toHaveBeenCalledWith({ status: 'passed' });
    expect(next).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('forwards errors to next', async () => {
    const err = new Error('judge exploded');
    mockRunLessonTests.mockRejectedValue(err);
    const req = mockReq({ user: { id: 7 } as Request['user'] });

    await ctrl.runTests(req, mockRes(), next);

    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('runTests submission history', () => {
  const verdict = { status: 'failed', structureFailures: [], cases: [], total: 2, passedCount: 0 };
  const summary = { id: 4, status: 'failed', passedCount: 0, total: 2 };

  it("records a logged-in student's verdict and returns it as the submission", async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict });
    mockRecord.mockResolvedValue(summary);
    const req = mockReq({
      user: { id: 7 } as Request['user'],
      body: { code: 'print(2)', lang: 'ro' },
    });
    const res = mockRes();

    await ctrl.runTests(req, res, next);

    expect(mockRecord).toHaveBeenCalledWith(7, 'python', 'booleans', 'ro', 'python', 'print(2)', {
      ...verdict,
      submission: summary,
    });
    expect(res.json).toHaveBeenCalledWith({ ...verdict, submission: summary });
  });

  it('records a passing verdict too, after marking the lesson complete', async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict, status: 'passed' });
    mockRecord.mockResolvedValue({ ...summary, status: 'passed' });
    const req = mockReq({ user: { id: 7 } as Request['user'], body: { code: 'x' } });

    await ctrl.runTests(req, mockRes(), next);

    expect(mockMarkComplete).toHaveBeenCalled();
    expect(mockRecord).toHaveBeenCalledWith(
      7,
      'python',
      'booleans',
      'en',
      'python',
      'x',
      expect.anything(),
    );
  });

  it('runs and records a multi-language lesson in the language picked, and ticks it as one', async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict, status: 'passed' });
    mockRecord.mockResolvedValue({ ...summary, status: 'passed' });
    const req = mockReq({
      user: { id: 7 } as Request['user'],
      params: { courseKey: 'trees-graphs', lessonSlug: 'trees' },
      body: { code: 'int x;', lang: 'en', language: 'c' },
    });

    await ctrl.runTests(req, mockRes(), next);

    expect(mockRunLessonTests).toHaveBeenCalledWith(
      'user:7',
      'trees-graphs',
      'trees',
      'int x;',
      'en',
      'c',
      undefined,
      null,
      expect.any(AbortSignal),
    );
    expect(mockMarkComplete).toHaveBeenCalledWith(7, 'trees-graphs', 'trees');
    expect(mockRecord).toHaveBeenCalledWith(
      7,
      'trees-graphs',
      'trees',
      'en',
      'c',
      'int x;',
      expect.anything(),
    );
  });

  it('records a multi-language attempt as Python when no language came', async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict });
    mockRecord.mockResolvedValue(summary);
    const req = mockReq({
      user: { id: 7 } as Request['user'],
      params: { courseKey: 'trees-graphs', lessonSlug: 'trees' },
    });

    await ctrl.runTests(req, mockRes(), next);

    expect(mockRecord.mock.calls[0][4]).toBe('python');
  });

  it('records an algorithm challenge in the language its key names', async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict });
    mockRecord.mockResolvedValue(summary);
    const req = mockReq({
      user: { id: 7 } as Request['user'],
      params: { courseKey: 'algo-java', lessonSlug: 'bubble-sort' },
    });

    await ctrl.runTests(req, mockRes(), next);

    expect(mockRecord.mock.calls[0][4]).toBe('java');
  });

  it('keeps no history for a guest', async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict });
    const res = mockRes();

    await ctrl.runTests(mockReq({ cookies: { guestId: GUEST } }), res, next);

    expect(mockRecord).not.toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(verdict);
  });

  it('still returns the verdict, without a submission, when recording fails', async () => {
    mockRunLessonTests.mockResolvedValue({ ...verdict });
    mockRecord.mockRejectedValue(new Error('db down'));
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = mockRes();

    await ctrl.runTests(mockReq({ user: { id: 7 } as Request['user'] }), res, next);

    expect(res.json).toHaveBeenCalledWith(verdict);
    expect(vi.mocked(res.json).mock.calls[0][0]).not.toHaveProperty('submission');
    expect(next).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});

describe('listSubmissions', () => {
  it("returns the student's attempts on the lesson", async () => {
    mockListForLesson.mockResolvedValue([{ id: 2 }, { id: 1 }]);
    const res = mockRes();

    await ctrl.listSubmissions(mockReq({ user: { id: 7 } as Request['user'] }), res, next);

    expect(mockListForLesson).toHaveBeenCalledWith(7, 'python', 'booleans');
    expect(res.json).toHaveBeenCalledWith([{ id: 2 }, { id: 1 }]);
  });

  it('forwards errors to next', async () => {
    const err = new Error('bad course');
    mockListForLesson.mockRejectedValue(err);

    await ctrl.listSubmissions(mockReq({ user: { id: 7 } as Request['user'] }), mockRes(), next);

    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('getSubmission', () => {
  function reqFor(id: string): Request {
    return mockReq({ user: { id: 7 } as Request['user'], params: { id } });
  }

  it('returns the attempt for its owner', async () => {
    mockGetForUser.mockResolvedValue({ id: 5, code: 'x' });
    const res = mockRes();

    await ctrl.getSubmission(reqFor('5'), res, next);

    expect(mockGetForUser).toHaveBeenCalledWith(7, 5);
    expect(res.json).toHaveBeenCalledWith({ id: 5, code: 'x' });
  });

  it.each(['abc', '0', '-3', '1.5', '2147483648'])('400s the id %s', async (id) => {
    await ctrl.getSubmission(reqFor(id), mockRes(), next);

    expect(mockGetForUser).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 400 }));
  });

  it('forwards a not-found to next', async () => {
    const err = new Error('not found');
    mockGetForUser.mockRejectedValue(err);

    await ctrl.getSubmission(reqFor('5'), mockRes(), next);

    expect(next).toHaveBeenCalledWith(err);
  });
});
