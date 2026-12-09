import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { SESSION_COOKIE } from '../testing/sessions.js';
import type { Request, Response } from 'express';

process.env.DB_USER = 'test';
process.env.DB_HOST = 'localhost';
process.env.DB_NAME = 'test';
process.env.DB_PASSWORD = 'test';

function makePrismaProxy() {
  return new Proxy(
    {},
    {
      get() {
        return new Proxy(() => {}, {
          get() {
            return () => Promise.resolve([]);
          },
          apply() {
            return Promise.resolve([]);
          },
        });
      },
    },
  );
}

vi.mock('@prisma/client', () => ({
  PrismaClient: class {
    constructor() {
      return makePrismaProxy();
    }
  },
}));
vi.mock('../config/db.js', () => ({ prisma: makePrismaProxy() }));

// Tests go through every limiter; one that has to count turns this off while it's built
const testing = vi.hoisted(() => ({ on: true }));
vi.mock('../config/index.js', async (importOriginal) => {
  const { config } = await importOriginal<typeof import('../config/index.js')>();
  return {
    config: {
      ...config,
      get isTest() {
        return testing.on;
      },
    },
  };
});
vi.mock('../repositories/user.repository.js', async (importOriginal) => ({
  ...(await importOriginal<object>()),
}));

const mockSessionService = vi.hoisted(() => ({
  createSession: vi.fn(),
  createProjectSession: vi.fn(),
  execCommand: vi.fn(),
  destroySession: vi.fn(),
  loadSetup: vi.fn(),
}));
vi.mock('../services/terminal-session.service.js', () => mockSessionService);

const { app } = await import('../app.js');
// A guest id shaped like the ones the server hands out
const GUEST = '3f2c8a4e-9b1d-4c7a-8e5f-0a6b2d9c1e74';
const { execRateLimitHandler, guestIpLimiter } = await import('./terminal.routes.js');

vi.mock('../repositories/session.repository.js', async () =>
  (await import('../testing/sessions.js')).fakeSessionRepo(42),
);

beforeEach(() => vi.clearAllMocks());

describe('terminal routes: owner resolution (requireOwner)', () => {
  it('rejects a request with no user and no guestId cookie with 401', async () => {
    const res = await request(app)
      .post('/api/terminal/session')
      .send({ courseKey: 'linux', lessonSlug: 'ls-basics' });

    expect(res.status).toBe(401);
    expect(mockSessionService.createSession).not.toHaveBeenCalled();
  });

  it('lets an authenticated user through to create a session', async () => {
    mockSessionService.createSession.mockResolvedValue({ sessionId: 'sid', cwd: '/home/student' });

    const res = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', SESSION_COOKIE)
      .send({ courseKey: 'linux', lessonSlug: 'ls-basics' });

    expect(res.status).toBe(200);
    expect(mockSessionService.createSession).toHaveBeenCalledWith(
      'linux',
      'ls-basics',
      'user:42',
      undefined,
      undefined,
    );
  });

  it('lets a guest (guestId cookie) through, keyed as guest:<id>', async () => {
    mockSessionService.createSession.mockResolvedValue({ sessionId: 'sid', cwd: '/home/student' });

    const res = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', `guestId=${GUEST}`)
      .send({ courseKey: 'linux', lessonSlug: 'ls-basics' });

    expect(res.status).toBe(200);
    expect(mockSessionService.createSession).toHaveBeenCalledWith(
      'linux',
      'ls-basics',
      `guest:${GUEST}`,
      undefined,
      // The guest's network, which their sandboxes count against
      '127.0.0.1',
    );
  });

  // A guest who sets their cookie to a student's key must not land on that
  // student's sessions: a fourth session would close the student's oldest one
  it('keeps a guestId shaped like a student key out of that student', async () => {
    mockSessionService.createSession.mockResolvedValue({ sessionId: 'sid', cwd: '/home/student' });
    mockSessionService.destroySession.mockResolvedValue(undefined);
    const sessionId = '11111111-1111-4111-8111-111111111111';

    const created = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', 'guestId=user:42')
      .send({ courseKey: 'linux', lessonSlug: 'ls-basics' });
    const closed = await request(app)
      .delete(`/api/terminal/session/${sessionId}`)
      .set('Cookie', 'guestId=user:42');

    expect(created.status).toBe(401);
    expect(closed.status).toBe(401);
    expect(mockSessionService.createSession).not.toHaveBeenCalled();
    expect(mockSessionService.destroySession).not.toHaveBeenCalled();
  });

  it("starts a Linux project's sandbox in the page's language when the body names a project", async () => {
    mockSessionService.createProjectSession.mockResolvedValue({
      sessionId: 'sid',
      cwd: '/home/student',
    });

    const res = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', SESSION_COOKIE)
      .send({ project: 'night-shift-logs', lang: 'ro' });

    expect(res.status).toBe(200);
    // The student's kept files in that language come back
    expect(mockSessionService.createProjectSession).toHaveBeenCalledWith(
      'night-shift-logs',
      'user:42',
      undefined,
      { userId: 42, fresh: undefined },
      'ro',
    );
    expect(mockSessionService.createSession).not.toHaveBeenCalled();
  });

  it('starts a project over from its own files on Reset (fresh)', async () => {
    mockSessionService.createProjectSession.mockResolvedValue({
      sessionId: 'sid',
      cwd: '/home/student',
    });

    const res = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', SESSION_COOKIE)
      .send({ project: 'night-shift-logs', fresh: true });

    expect(res.status).toBe(200);
    expect(mockSessionService.createProjectSession).toHaveBeenCalledWith(
      'night-shift-logs',
      'user:42',
      undefined,
      { userId: 42, fresh: true },
      undefined,
    );
  });

  it('keeps nothing of a guest’s project', async () => {
    mockSessionService.createProjectSession.mockResolvedValue({
      sessionId: 'sid',
      cwd: '/home/student',
    });

    const res = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', `guestId=${GUEST}`)
      .send({ project: 'night-shift-logs' });

    expect(res.status).toBe(200);
    expect(mockSessionService.createProjectSession).toHaveBeenCalledWith(
      'night-shift-logs',
      `guest:${GUEST}`,
      '127.0.0.1',
      undefined,
      undefined,
    );
  });

  it('refuses a body that names neither a lesson nor a project', async () => {
    const res = await request(app)
      .post('/api/terminal/session')
      .set('Cookie', SESSION_COOKIE)
      .send({ courseKey: 'linux' });

    expect(res.status).toBe(400);
    expect(mockSessionService.createSession).not.toHaveBeenCalled();
    expect(mockSessionService.createProjectSession).not.toHaveBeenCalled();
  });

  it('runs the rate-limited exec path for an owner (keyGenerator resolves the owner)', async () => {
    mockSessionService.execCommand.mockResolvedValue({ output: 'hi', cwd: '/home/student' });

    const res = await request(app)
      .post('/api/terminal/exec')
      .set('Cookie', `guestId=${GUEST}`)
      .send({ sessionId: '11111111-1111-4111-8111-111111111111', command: 'echo hi' });

    expect(res.status).toBe(200);
    expect(res.body.output).toBe('hi');
  });
});

describe('execRateLimitHandler', () => {
  function fakeRes() {
    const res = { statusCode: 0, body: undefined as unknown } as unknown as Response;
    res.status = ((code: number) => {
      (res as { statusCode: number }).statusCode = code;
      return res;
    }) as Response['status'];
    res.json = ((body: unknown) => {
      (res as unknown as { body: unknown }).body = body;
      return res;
    }) as Response['json'];
    return res;
  }

  it('reports the remaining seconds from rateLimit.resetTime', () => {
    const res = fakeRes();
    const req = { rateLimit: { resetTime: new Date(Date.now() + 5000) } } as unknown as Request;

    execRateLimitHandler(req, res);

    expect((res as { statusCode: number }).statusCode).toBe(429);
    expect((res as unknown as { body: { error: string } }).body.error).toMatch(/try again in \d+s/);
  });

  it('falls back to a 1s minimum when resetTime is missing', () => {
    const res = fakeRes();
    const req = { rateLimit: {} } as unknown as Request;

    execRateLimitHandler(req, res);

    expect((res as unknown as { body: { error: string } }).body.error).toContain('1s');
  });
});

describe('guestIpLimiter', () => {
  // A bare app with a limiter that counts, so the limit of 2 holds
  async function makeApp() {
    testing.on = false;
    const express = (await import('express')).default;
    const cookieParser = (await import('cookie-parser')).default;
    const { optionalAuth } = await import('../middleware/auth.js');
    const limited = express();
    limited.use(cookieParser());
    limited.post('/', optionalAuth, guestIpLimiter(2), (_req, res) => {
      res.sendStatus(204);
    });
    testing.on = true;
    return limited;
  }

  it('counts guests from one IP together, whatever guestId they send', async () => {
    const limited = await makeApp();
    for (const id of ['a', 'b']) {
      const ok = await request(limited).post('/').set('Cookie', `guestId=${id}`);
      expect(ok.status).toBe(204);
    }
    const res = await request(limited).post('/').set('Cookie', 'guestId=c');
    expect(res.status).toBe(429);
    expect(res.body.error).toMatch(/try again in \d+s/);
  });

  it('never counts logged-in users', async () => {
    const limited = await makeApp();
    for (let i = 0; i < 3; i++) {
      const res = await request(limited).post('/').set('Cookie', SESSION_COOKIE);
      expect(res.status).toBe(204);
    }
  });
});
