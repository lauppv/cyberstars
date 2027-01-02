import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Request, Response } from 'express';

const mockService = {
  getState: vi.fn(),
  startQuiz: vi.fn(),
  answerQuiz: vi.fn(),
};
const mockRecaps = { markSeen: vi.fn() };
vi.mock('../services/laniakea.service.js', () => mockService);
vi.mock('../services/laniakea-recaps.service.js', () => mockRecaps);

const { answerQuiz, getState, markSeen, startQuiz } = await import('./laniakea.controller.js');

function req(params: Record<string, string> = {}, body: object = {}, query = {}): Request {
  return { user: { id: 7 }, params, body, query } as unknown as Request;
}
function res(): Response {
  return {
    json: vi.fn().mockReturnThis(),
    status: vi.fn().mockReturnThis(),
    end: vi.fn(),
  } as unknown as Response;
}

beforeEach(() => vi.clearAllMocks());

describe('laniakea controller', () => {
  it("hands back the student's planets", async () => {
    mockService.getState.mockResolvedValue({ unlocked: true });
    const r = res();
    await getState(req(), r, vi.fn());
    expect(mockService.getState).toHaveBeenCalledWith(7);
    expect(r.json).toHaveBeenCalledWith({ unlocked: true });
  });

  it('opens a test in the page language, English unless it is Romanian', async () => {
    mockService.startQuiz.mockResolvedValue({ slug: 'print' });
    await startQuiz(req({ slug: 'print' }, { lang: 'ro' }), res(), vi.fn());
    await startQuiz(req({ slug: 'print' }, {}), res(), vi.fn());
    expect(mockService.startQuiz.mock.calls.map((call) => call.slice(0, 3))).toEqual([
      [7, 'print', 'ro'],
      [7, 'print', 'en'],
    ]);
  });

  it('asks only in the ways the page names, or those from before it named them', async () => {
    mockService.startQuiz.mockResolvedValue({ slug: 'print' });
    await startQuiz(req({ slug: 'print' }, { forms: ['choose', 'order'] }), res(), vi.fn());
    await startQuiz(req({ slug: 'print' }, {}), res(), vi.fn());
    expect(mockService.startQuiz.mock.calls.map((call) => call[4])).toEqual([
      ['choose', 'order'],
      ['choose', 'type', 'click-line'],
    ]);
  });

  it('answers a question with an option, a line or a text', async () => {
    mockService.answerQuiz.mockResolvedValue({ correct: true });
    const r = res();
    await answerQuiz(req({ slug: 'print' }, { index: 2, reply: 1 }), r, vi.fn());
    await answerQuiz(req({ slug: 'print' }, { index: 3, reply: 'Hi' }), res(), vi.fn());
    expect(mockService.answerQuiz.mock.calls).toEqual([
      [7, 'print', 2, 1],
      [7, 'print', 3, 'Hi'],
    ]);
    expect(r.json).toHaveBeenCalledWith({ correct: true });
  });

  it('takes the option a page from before sends as its choice', async () => {
    mockService.answerQuiz.mockResolvedValue({ correct: true });
    await answerQuiz(req({ slug: 'print' }, { index: 2, choice: 1 }), res(), vi.fn());
    expect(mockService.answerQuiz).toHaveBeenCalledWith(7, 'print', 2, 1);
  });

  it('marks the recaps seen with no body back', async () => {
    mockRecaps.markSeen.mockResolvedValue(undefined);
    const r = res();
    await markSeen(req(), r, vi.fn());
    expect(mockRecaps.markSeen).toHaveBeenCalledWith(7);
    expect(r.status).toHaveBeenCalledWith(204);
    expect(r.end).toHaveBeenCalled();
  });

  it('passes every failure on', async () => {
    const boom = new Error('boom');
    mockService.getState.mockRejectedValue(boom);
    mockService.startQuiz.mockRejectedValue(boom);
    mockService.answerQuiz.mockRejectedValue(boom);
    mockRecaps.markSeen.mockRejectedValue(boom);
    const next = vi.fn();
    await getState(req(), res(), next);
    await startQuiz(req({ slug: 'print' }), res(), next);
    await answerQuiz(req({ slug: 'print' }, { index: 0, reply: 0 }), res(), next);
    await markSeen(req(), res(), next);
    expect(next.mock.calls).toEqual([[boom], [boom], [boom], [boom]]);
  });
});
