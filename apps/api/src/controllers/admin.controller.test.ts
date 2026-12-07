import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Request, Response } from 'express';
import { AppError } from '@cyberstars-framework/server-kit/errors';

const mockService = { getStats: vi.fn() };
vi.mock('../services/admin.service.js', () => mockService);
const mockNotifications = { announce: vi.fn(), listAnnouncements: vi.fn() };
vi.mock('../services/notifications.service.js', () => mockNotifications);
const mockPolls = { send: vi.fn(), list: vi.fn() };
vi.mock('../services/polls.service.js', () => mockPolls);
const mockUserRepo = { getRole: vi.fn(), updateRole: vi.fn() };
vi.mock('../repositories/user.repository.js', () => mockUserRepo);

const { getStats, sendAnnouncement, getAnnouncements, sendPoll, getPolls, updateUserRole } =
  await import('./admin.controller.js');

function mockReq(query: Record<string, unknown> = {}): Request {
  return { query } as unknown as Request;
}
function mockRes(): Response {
  return {
    json: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
  } as unknown as Response;
}

beforeEach(() => vi.clearAllMocks());

describe('getStats', () => {
  it('returns cached stats by default', async () => {
    mockService.getStats.mockResolvedValue({ users: 1 });
    const res = mockRes();
    await getStats(mockReq(), res, vi.fn());
    expect(mockService.getStats).toHaveBeenCalledWith(false);
    expect(res.json).toHaveBeenCalledWith({ users: 1 });
  });

  it('forces a fresh recompute when ?fresh=1', async () => {
    mockService.getStats.mockResolvedValue({ users: 2 });
    await getStats(mockReq({ fresh: '1' }), mockRes(), vi.fn());
    expect(mockService.getStats).toHaveBeenCalledWith(true);
  });

  it('forwards errors to next', async () => {
    mockService.getStats.mockRejectedValue(new Error('boom'));
    const next = vi.fn();
    await getStats(mockReq(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

describe('sendAnnouncement', () => {
  const req = () => ({ user: { id: 2 }, body: { text: 'Hi' } }) as unknown as Request;

  it('sends it from the admin and says how many got it', async () => {
    mockNotifications.announce.mockResolvedValue(5);
    const res = mockRes();
    await sendAnnouncement(req(), res, vi.fn());
    expect(mockNotifications.announce).toHaveBeenCalledWith(2, 'Hi');
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ sent: 5 });
  });

  it('forwards errors to next', async () => {
    mockNotifications.announce.mockRejectedValue(new Error('boom'));
    const next = vi.fn();
    await sendAnnouncement(req(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

describe('getAnnouncements', () => {
  it('returns the announcements sent so far', async () => {
    mockNotifications.listAnnouncements.mockResolvedValue([{ id: 1 }]);
    const res = mockRes();
    await getAnnouncements(mockReq(), res, vi.fn());
    expect(res.json).toHaveBeenCalledWith([{ id: 1 }]);
  });

  it('forwards errors to next', async () => {
    mockNotifications.listAnnouncements.mockRejectedValue(new Error('boom'));
    const next = vi.fn();
    await getAnnouncements(mockReq(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

describe('sendPoll', () => {
  const req = () =>
    ({
      user: { id: 2 },
      body: { question: 'Next?', options: ['Rust', 'Go'], other: true },
    }) as unknown as Request;

  it('sends it from the admin and says how many got it', async () => {
    mockPolls.send.mockResolvedValue(5);
    const res = mockRes();
    await sendPoll(req(), res, vi.fn());
    expect(mockPolls.send).toHaveBeenCalledWith(2, 'Next?', ['Rust', 'Go'], true);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ sent: 5 });
  });

  it('forwards errors to next', async () => {
    mockPolls.send.mockRejectedValue(new Error('boom'));
    const next = vi.fn();
    await sendPoll(req(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

describe('getPolls', () => {
  it('returns the polls sent so far with their counts', async () => {
    mockPolls.list.mockResolvedValue([{ id: 1 }]);
    const res = mockRes();
    await getPolls(mockReq(), res, vi.fn());
    expect(res.json).toHaveBeenCalledWith([{ id: 1 }]);
  });

  it('forwards errors to next', async () => {
    mockPolls.list.mockRejectedValue(new Error('boom'));
    const next = vi.fn();
    await getPolls(mockReq(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(expect.any(Error));
  });
});

// A role change request: who asks, about whom, and the role they ask for
function roleReq(overrides: Partial<Request>): Request {
  return { params: {}, body: {}, ...overrides } as unknown as Request;
}

describe('updateUserRole', () => {
  it('returns 403 for non-admin', async () => {
    mockUserRepo.getRole.mockResolvedValue('MODERATOR');
    const next = vi.fn();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'MODERATOR' },
      }),
      mockRes(),
      next,
    );
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(403);
  });

  it('returns 400 for a non-numeric user ID', async () => {
    mockUserRepo.getRole.mockResolvedValue('ADMIN');
    const next = vi.fn();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: 'abc' } as Record<string, string>,
        body: { role: 'MODERATOR' },
      }),
      mockRes(),
      next,
    );
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(400);
  });

  it('returns 400 when admin tries to change own role', async () => {
    mockUserRepo.getRole.mockResolvedValue('ADMIN');
    const next = vi.fn();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '1' } as Record<string, string>,
        body: { role: 'USER' },
      }),
      mockRes(),
      next,
    );
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(400);
  });

  it('updates role successfully', async () => {
    mockUserRepo.getRole.mockResolvedValueOnce('ADMIN').mockResolvedValueOnce('USER');
    mockUserRepo.updateRole.mockResolvedValue(undefined);
    const res = mockRes();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'MODERATOR' },
      }),
      res,
      vi.fn(),
    );
    expect(mockUserRepo.updateRole).toHaveBeenCalledWith(2, 'MODERATOR');
    expect(res.json).toHaveBeenCalledWith({ ok: true });
  });

  it('blocks a plain admin from promoting to admin', async () => {
    mockUserRepo.getRole.mockResolvedValueOnce('ADMIN').mockResolvedValueOnce('USER');
    const next = vi.fn();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'ADMIN' },
      }),
      mockRes(),
      next,
    );
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(403);
    expect(mockUserRepo.updateRole).not.toHaveBeenCalled();
  });

  it('blocks a plain admin from demoting another admin', async () => {
    mockUserRepo.getRole.mockResolvedValueOnce('ADMIN').mockResolvedValueOnce('ADMIN');
    const next = vi.fn();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'USER' },
      }),
      mockRes(),
      next,
    );
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(403);
    expect(mockUserRepo.updateRole).not.toHaveBeenCalled();
  });

  it('blocks anyone from modifying the founder', async () => {
    mockUserRepo.getRole.mockResolvedValueOnce('ADMIN').mockResolvedValueOnce('FOUNDER');
    const next = vi.fn();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'USER' },
      }),
      mockRes(),
      next,
    );
    expect((next.mock.calls[0][0] as AppError).statusCode).toBe(403);
    expect(mockUserRepo.updateRole).not.toHaveBeenCalled();
  });

  it('lets the founder promote a user to admin', async () => {
    mockUserRepo.getRole.mockResolvedValueOnce('FOUNDER').mockResolvedValueOnce('USER');
    mockUserRepo.updateRole.mockResolvedValue(undefined);
    const res = mockRes();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'ADMIN' },
      }),
      res,
      vi.fn(),
    );
    expect(mockUserRepo.updateRole).toHaveBeenCalledWith(2, 'ADMIN');
    expect(res.json).toHaveBeenCalledWith({ ok: true });
  });

  it('lets the founder demote an admin', async () => {
    mockUserRepo.getRole.mockResolvedValueOnce('FOUNDER').mockResolvedValueOnce('ADMIN');
    mockUserRepo.updateRole.mockResolvedValue(undefined);
    const res = mockRes();
    await updateUserRole(
      roleReq({
        user: { id: 1 } as Request['user'],
        params: { userId: '2' } as Record<string, string>,
        body: { role: 'USER' },
      }),
      res,
      vi.fn(),
    );
    expect(mockUserRepo.updateRole).toHaveBeenCalledWith(2, 'USER');
    expect(res.json).toHaveBeenCalledWith({ ok: true });
  });
});
