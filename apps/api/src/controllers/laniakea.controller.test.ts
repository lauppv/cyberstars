import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { Request, Response } from 'express';

const mockService = {
  getState: vi.fn(),
  startQuiz: vi.fn(),
  answerQuiz: vi.fn(),
};
const mockRecaps = { markSeen: vi.fn() };
const mockRecapTest = { startRecap: vi.fn(), answerRecap: vi.fn() };
vi.mock('../services/laniakea.service.js', () => mockService);
vi.mock('../services/laniakea-recaps.service.js', () => mockRecaps);
vi.mock('../services/laniakea-recap-test.service.js', () => mockRecapTest);

const { answerQuiz, answerRecap, getState, markSeen, startQuiz, startRecap } =
  await import('./laniakea.controller.js');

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

  it('opens the recap from the board, or for the planet landed on', async () => {
    mockRecapTest.startRecap.mockResolvedValue({ key: 'k1' });
    const r = res();
    await startRecap(req({}, { lang: 'ro' }), r, vi.fn());
    await startRecap(req({}, { slug: 'lists' }), res(), vi.fn());
    expect(mockRecapTest.startRecap.mock.calls.map((call) => call.slice(0, 3))).toEqual([
      [7, 'ro', null],
      [7, 'en', 'lists'],
    ]);
    expect(r.json).toHaveBeenCalledWith({ key: 'k1' });
  });

  it('asks the recap only in the ways the page names too', async () => {
    mockRecapTest.startRecap.mockResolvedValue({ key: 'k1' });
    await startRecap(req({}, { forms: ['choose', 'order'] }), res(), vi.fn());
    await startRecap(req({}, {}), res(), vi.fn());
    expect(mockRecapTest.startRecap.mock.calls.map((call) => call[4])).toEqual([
      ['choose', 'order'],
      ['choose', 'type', 'click-line'],
    ]);
  });

  it('answers a question of the recap the answer names', async () => {
    mockRecapTest.answerRecap.mockResolvedValue({ correct: true });
    const r = res();
    await answerRecap(req({}, { key: 'k1', index: 2, reply: 'Hi' }), r, vi.fn());
    expect(mockRecapTest.answerRecap).toHaveBeenCalledWith(7, 'k1', 2, 'Hi');
    expect(r.json).toHaveBeenCalledWith({ correct: true });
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
    mockRecapTest.startRecap.mockRejectedValue(boom);
    mockRecapTest.answerRecap.mockRejectedValue(boom);
    const next = vi.fn();
    await getState(req(), res(), next);
    await startQuiz(req({ slug: 'print' }), res(), next);
    await answerQuiz(req({ slug: 'print' }, { index: 0, reply: 0 }), res(), next);
    await markSeen(req(), res(), next);
    await startRecap(req(), res(), next);
    await answerRecap(req({}, { key: 'k1', index: 0, reply: 0 }), res(), next);
    expect(next.mock.calls).toEqual([[boom], [boom], [boom], [boom], [boom], [boom]]);
  });
});
