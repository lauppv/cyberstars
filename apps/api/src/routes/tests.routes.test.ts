import { describe, it, expect, vi, afterEach } from 'vitest';
import express from 'express';
import request from 'supertest';
import { PREVIEW_FEATURES } from '@cyberstars/shared/features';

const runTests = vi.fn((_req: express.Request, res: express.Response) => {
  res.json({ status: 'passed' });
});
vi.mock('../controllers/tests.controller.js', () => ({
  runTests,
  listSubmissions: vi.fn(),
  getSubmission: vi.fn(),
  resolveOwnerKey: () => 'guest:1',
}));
vi.mock('../middleware/auth.js', () => ({
  optionalAuth: (_req: unknown, _res: unknown, next: () => void) => next(),
  authenticateToken: (_req: unknown, _res: unknown, next: () => void) => next(),
}));

const { default: router } = await import('./tests.routes.js');
const { config } = await import('../config/index.js');

const app = express().use(express.json()).use('/api/tests', router);
const body = { code: 'void setup() {}\nvoid loop() {}' };

describe('POST /api/tests/:courseKey/:lessonSlug/run', () => {
  const wasProduction = config.isProduction;
  const wasClosed = PREVIEW_FEATURES.embeddedCourse;
  afterEach(() => {
    Object.assign(config, { isProduction: wasProduction });
    PREVIEW_FEATURES.embeddedCourse = wasClosed;
    runTests.mockClear();
  });

  it('is closed on production for an embedded lesson while its course is in preview', async () => {
    PREVIEW_FEATURES.embeddedCourse = true;
    Object.assign(config, { isProduction: true });
    const res = await request(app).post('/api/tests/embedded/blink/run').send(body);
    expect(res.status).toBe(404);
    expect(runTests).not.toHaveBeenCalled();
  });

  it('runs an embedded lesson on dev, and any other course on production', async () => {
    PREVIEW_FEATURES.embeddedCourse = true;
    Object.assign(config, { isProduction: false });
    expect((await request(app).post('/api/tests/embedded/blink/run').send(body)).status).toBe(200);
    Object.assign(config, { isProduction: true });
    expect((await request(app).post('/api/tests/python/print/run').send(body)).status).toBe(200);
    expect(runTests).toHaveBeenCalledTimes(2);
  });

  it('runs an embedded lesson on production once its course is launched', async () => {
    PREVIEW_FEATURES.embeddedCourse = false;
    Object.assign(config, { isProduction: true });
    const res = await request(app).post('/api/tests/embedded/blink/run').send(body);
    expect(res.status).toBe(200);
    expect(runTests).toHaveBeenCalledOnce();
  });
});
