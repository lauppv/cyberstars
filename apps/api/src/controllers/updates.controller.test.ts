import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Request, Response } from 'express';

const mockService = {
  listLive: vi.fn(),
  listForAdmin: vi.fn(),
  create: vi.fn(),
  change: vi.fn(),
  remove: vi.fn(),
};
vi.mock('../services/updates.service.js', () => mockService);

const controller = await import('./updates.controller.js');

const body = { day: '2026-12-16' };
const req = (id = '4') => ({ params: { id }, body }) as unknown as Request;
function mockRes(): Response {
  return {
    json: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn().mockReturnThis(),
  } as unknown as Response;
}

beforeEach(() => vi.resetAllMocks());

describe('the lists', () => {
  it.each([
    ['getUpdates', 'listLive'],
    ['getAdminUpdates', 'listForAdmin'],
  ] as const)('%s answers with %s, and passes a failure on', async (handler, source) => {
    mockService[source].mockResolvedValue([{ id: 1 }]);
    const res = mockRes();
    await controller[handler](req(), res, vi.fn());
    expect(res.json).toHaveBeenCalledWith([{ id: 1 }]);

    const err = new Error('db down');
    mockService[source].mockRejectedValue(err);
    const next = vi.fn();
    await controller[handler](req(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });
});

describe('writing', () => {
  it.each([
    ['createUpdate', 'create', [body]],
    ['changeUpdate', 'change', [4, body]],
    ['deleteUpdate', 'remove', [4]],
  ] as const)('%s answers with no body, and passes a failure on', async (handler, call, args) => {
    const res = mockRes();
    await controller[handler](req(), res, vi.fn());
    expect(mockService[call]).toHaveBeenCalledWith(...args);
    expect(res.status).toHaveBeenCalledWith(204);

    const err = new Error('db down');
    mockService[call].mockRejectedValue(err);
    const next = vi.fn();
    await controller[handler](req(), mockRes(), next);
    expect(next).toHaveBeenCalledWith(err);
  });

  it.each(['abc', '0', '-3', '1.5'])('refuses the id %s with a 400', async (id) => {
    for (const handler of ['changeUpdate', 'deleteUpdate'] as const) {
      const next = vi.fn();
      await controller[handler](req(id), mockRes(), next);
      expect(next).toHaveBeenCalledWith(
        expect.objectContaining({ statusCode: 400, message: 'Invalid update ID' }),
      );
    }
    expect(mockService.change).not.toHaveBeenCalled();
    expect(mockService.remove).not.toHaveBeenCalled();
  });
});
