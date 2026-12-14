import { describe, it, expect, vi, afterEach } from 'vitest';
import express from 'express';
import request from 'supertest';

const build = vi.fn((_req: express.Request, res: express.Response) => {
  res.json({ hex: ':00000001FF' });
});
vi.mock('../controllers/embedded.controller.js', () => ({ build }));
vi.mock('../controllers/tests.controller.js', () => ({ resolveOwnerKey: () => 'guest:1' }));
vi.mock('../middleware/auth.js', () => ({
  optionalAuth: (_req: unknown, _res: unknown, next: () => void) => next(),
}));

const { default: router } = await import('./embedded.routes.js');
const { config } = await import('../config/index.js');

const app = express().use(express.json()).use('/api/embedded', router);
const sketch = { code: 'void setup() {}\nvoid loop() {}' };

describe('POST /api/embedded/build', () => {
  const wasProduction = config.isProduction;
  afterEach(() => {
    Object.assign(config, { isProduction: wasProduction });
    build.mockClear();
  });

  it('is closed on production while the course is in preview', async () => {
    Object.assign(config, { isProduction: true });
    const res = await request(app).post('/api/embedded/build').send(sketch);
    expect(res.status).toBe(404);
    expect(build).not.toHaveBeenCalled();
  });

  it('builds on dev', async () => {
    Object.assign(config, { isProduction: false });
    const res = await request(app).post('/api/embedded/build').send(sketch);
    expect(res.status).toBe(200);
    expect(build).toHaveBeenCalledOnce();
  });
});
