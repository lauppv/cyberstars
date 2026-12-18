import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { Request, Response } from 'express';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { PREVIEW_FEATURES } from '@cyberstars/shared/features';

process.env.DB_USER = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'test';
process.env.DB_PASSWORD = 'test';

const mockCreateSession = vi.fn();
const mockExecCommand = vi.fn();
const mockDestroySession = vi.fn();
const mockTouchSession = vi.fn();

vi.mock('../services/terminal-session.service.js', () => ({
  createSession: (...args: unknown[]) => mockCreateSession(...args),
  execCommand: (...args: unknown[]) => mockExecCommand(...args),
  destroySession: (...args: unknown[]) => mockDestroySession(...args),
  touchSession: (...args: unknown[]) => mockTouchSession(...args),
}));

const mockRunTerminalTests = vi.fn();
const mockMarkComplete = vi.fn();
vi.mock('../services/terminal-tests.service.js', () => ({
  runTerminalTests: (...args: unknown[]) => mockRunTerminalTests(...args),
}));
vi.mock('../services/progress.service.js', () => ({
  markComplete: (...args: unknown[]) => mockMarkComplete(...args),
}));

vi.mock('@prisma/client', () => ({
  PrismaClient: class {
    constructor() {
      return {};
    }
  },
}));

const mockGetRole = vi.fn();
vi.mock('../repositories/user.repository.js', () => ({
  getRole: (...args: unknown[]) => mockGetRole(...args),
}));

const ctrl = await import('./terminal.controller.js');
const { config } = await import('../config/index.js');

function mockReq(overrides: Partial<Request> = {}): Request {
  return {
    params: {},
    body: {},
    user: { id: 1 } as Request['user'],
    get: () => undefined,
    ...overrides,
  } as unknown as Request;
}

function mockRes(): Response {
  const res = {
    json: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn().mockReturnThis(),
  };
  return res as unknown as Response;
}

beforeEach(() => vi.clearAllMocks());

describe('createSession', () => {
  it('creates session and returns it', async () => {
    const session = { sessionId: 'abc-123', cwd: '/home/student' };
    mockCreateSession.mockResolvedValue(session);
    const req = mockReq({ body: { courseKey: 'linux', lessonSlug: 'intro' } });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.createSession(req, res, next);
    expect(res.json).toHaveBeenCalledWith(session);
    expect(next).not.toHaveBeenCalled();
  });
});

// Git stands in for any course still closed (its gate is the same for each)
describe('createSession of a closed course', () => {
  const wasProduction = config.isProduction;
  const wasClosed = PREVIEW_FEATURES.gitCourse;
  beforeEach(() => {
    PREVIEW_FEATURES.gitCourse = true;
  });
  const open = async (user: Request['user']) => {
    mockCreateSession.mockResolvedValue({ sessionId: 'abc', cwd: '/home/student' });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.createSession(
      mockReq({ user, body: { courseKey: 'git', lessonSlug: 'meet-git' } }),
      res,
      next,
    );
    return { res, next };
  };

  afterEach(() => {
    Object.assign(config, { isProduction: wasProduction });
    PREVIEW_FEATURES.gitCourse = wasClosed;
  });

  it('starts no sandbox on production for a student or a guest, as if the lesson were not there', async () => {
    Object.assign(config, { isProduction: true });
    mockGetRole.mockResolvedValue('USER');
    for (const user of [{ id: 1 } as Request['user'], undefined]) {
      const { res, next } = await open(user);
      expect(res.json).not.toHaveBeenCalled();
      expect(next.mock.calls[0][0]).toMatchObject({ statusCode: 404 });
    }
    expect(mockCreateSession).not.toHaveBeenCalled();
  });

  it('starts one on production for an admin, and in development for anyone', async () => {
    Object.assign(config, { isProduction: true });
    mockGetRole.mockResolvedValue('ADMIN');
    expect((await open({ id: 1 } as Request['user'])).res.json).toHaveBeenCalled();
    Object.assign(config, { isProduction: false });
    mockGetRole.mockClear();
    expect((await open(undefined)).res.json).toHaveBeenCalled();
    expect(mockGetRole).not.toHaveBeenCalled();
  });
});

describe('exec', () => {
  it('executes command and returns result', async () => {
    const result = { output: 'hello', cwd: '/home/student' };
    mockExecCommand.mockResolvedValue(result);
    const req = mockReq({
      body: { sessionId: '550e8400-e29b-41d4-a716-446655440000', command: 'ls' },
    });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.exec(req, res, next);
    expect(res.json).toHaveBeenCalledWith(result);
  });

  it('lets the command count as waiting under the id the page sent', async () => {
    mockExecCommand.mockResolvedValue({ output: '', cwd: '/home/student' });
    const req = mockReq({
      body: { sessionId: '550e8400-e29b-41d4-a716-446655440000', command: 'ls' },
      get: ((name: string) => (name === 'X-Run-Id' ? 'run-1' : undefined)) as Request['get'],
    });
    await ctrl.exec(req, mockRes(), vi.fn());
    expect(mockExecCommand).toHaveBeenCalledWith(
      '550e8400-e29b-41d4-a716-446655440000',
      'ls',
      'user:1',
      'user:1|run-1',
    );
  });

  it('returns 404 AppError when session not found', async () => {
    mockExecCommand.mockRejectedValue(new Error('Session not found'));
    const req = mockReq({
      body: { sessionId: '550e8400-e29b-41d4-a716-446655440000', command: 'ls' },
    });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.exec(req, res, next);
    expect(next).toHaveBeenCalledWith(expect.any(AppError));
    const err = next.mock.calls[0][0] as AppError;
    expect(err.statusCode).toBe(404);
  });

  it('passes other errors to next', async () => {
    mockExecCommand.mockRejectedValue(new Error('Docker failed'));
    const req = mockReq({
      body: { sessionId: '550e8400-e29b-41d4-a716-446655440000', command: 'ls' },
    });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.exec(req, res, next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

describe('checkTests', () => {
  const body = { sessionId: 'sid', courseKey: 'linux', lessonSlug: 'cd', lang: 'en' };

  it('marks the lesson complete for a logged-in user on a passing verdict', async () => {
    const result = { status: 'passed', checks: [] };
    mockRunTerminalTests.mockResolvedValue(result);
    mockMarkComplete.mockResolvedValue(undefined);
    const req = mockReq({ body, user: { id: 7 } as Request['user'] });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.checkTests(req, res, next);
    expect(mockMarkComplete).toHaveBeenCalledWith(7, 'linux', 'cd');
    expect(res.json).toHaveBeenCalledWith(result);
  });

  it('does not mark complete for a guest (no user id)', async () => {
    mockRunTerminalTests.mockResolvedValue({ status: 'passed', checks: [] });
    const req = mockReq({ body, user: undefined });
    const res = mockRes();
    await ctrl.checkTests(req, res, vi.fn());
    expect(mockMarkComplete).not.toHaveBeenCalled();
  });

  it('does not mark complete when the verdict is a failure', async () => {
    mockRunTerminalTests.mockResolvedValue({ status: 'failed', checks: [] });
    const req = mockReq({ body, user: { id: 7 } as Request['user'] });
    const res = mockRes();
    await ctrl.checkTests(req, res, vi.fn());
    expect(mockMarkComplete).not.toHaveBeenCalled();
  });

  it('swallows a completion-persistence failure and still returns the result', async () => {
    const result = { status: 'passed', checks: [] };
    mockRunTerminalTests.mockResolvedValue(result);
    mockMarkComplete.mockRejectedValue(new Error('db down'));
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const req = mockReq({ body, user: { id: 7 } as Request['user'] });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.checkTests(req, res, next);
    expect(res.json).toHaveBeenCalledWith(result);
    expect(next).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it('passes an error from the judge to next', async () => {
    mockRunTerminalTests.mockRejectedValue(new AppError(404, 'no tests'));
    const req = mockReq({ body });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.checkTests(req, res, next);
    expect(next).toHaveBeenCalledWith(expect.any(AppError));
  });
});

describe('destroy', () => {
  it('destroys session and returns ok', async () => {
    mockDestroySession.mockResolvedValue(undefined);
    const req = mockReq({ params: { sessionId: '550e8400-e29b-41d4-a716-446655440000' } });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.destroy(req, res, next);
    expect(res.json).toHaveBeenCalledWith({ ok: true });
  });

  it('calls next on validation error (invalid UUID)', async () => {
    const req = mockReq({ params: { sessionId: 'not-a-uuid' } });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.destroy(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  it('passes non-validation errors straight to next', async () => {
    mockDestroySession.mockRejectedValue(new Error('Docker failed'));
    const req = mockReq({ params: { sessionId: '550e8400-e29b-41d4-a716-446655440000' } });
    const res = mockRes();
    const next = vi.fn();
    await ctrl.destroy(req, res, next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
    expect((next.mock.calls[0][0] as Error).message).toBe('Docker failed');
  });
});

describe('touch', () => {
  const id = '550e8400-e29b-41d4-a716-446655440000';

  it('touches the owner’s session and answers 204', () => {
    const res = mockRes();
    const next = vi.fn();
    ctrl.touch(mockReq({ params: { sessionId: id } }), res, next);
    expect(mockTouchSession).toHaveBeenCalledWith(id, 'user:1');
    expect(res.status).toHaveBeenCalledWith(204);
    expect(next).not.toHaveBeenCalled();
  });

  it('is a 400 for an id that is no UUID, and passes the service’s 404 on', () => {
    const next = vi.fn();
    ctrl.touch(mockReq({ params: { sessionId: 'nope' } }), mockRes(), next);
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(400);

    mockTouchSession.mockImplementationOnce(() => {
      throw new AppError(404, 'Session not found');
    });
    const gone = vi.fn();
    ctrl.touch(mockReq({ params: { sessionId: id } }), mockRes(), gone);
    expect((gone.mock.calls[0][0] as AppError).statusCode).toBe(404);
  });
});

describe('execRateLimitHandler', () => {
  it('responds 429 with the remaining seconds until the window resets', async () => {
    const { execRateLimitHandler } = await import('../routes/terminal.routes.js');
    const res = mockRes();
    const req = { rateLimit: { resetTime: new Date(Date.now() + 34_000) } } as unknown as Request;
    execRateLimitHandler(req, res);
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledWith({
      error: expect.stringMatching(/^Too many attempts, try again in \d+s\.$/),
    });
  });

  it('defaults to 1s when no reset time is available', async () => {
    const { execRateLimitHandler } = await import('../routes/terminal.routes.js');
    const res = mockRes();
    execRateLimitHandler({ rateLimit: {} } as unknown as Request, res);
    expect(res.json).toHaveBeenCalledWith({ error: 'Too many attempts, try again in 1s.' });
  });
});
