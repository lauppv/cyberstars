import { describe, it, expect } from 'vitest';
import { agent, createAuthenticatedAgent, userIdFor } from './helpers.js';
import { prisma } from '../../src/config/db.js';
import * as repo from '../../src/repositories/run-times.repository.js';

const DAY = 24 * 60 * 60 * 1000;

async function admin() {
  const { agent: a, email } = await createAuthenticatedAgent();
  await prisma.user.update({ where: { id: await userIdFor(email) }, data: { role: 'ADMIN' } });
  return a;
}

const run = (over: Partial<repo.CodeRunRow> = {}): repo.CodeRunRow => ({
  kind: 'run',
  language: 'python',
  waitMs: 10,
  compileMs: null,
  runMs: 100,
  ...over,
});

describe('GET /api/admin/runs', () => {
  it('turns away a guest (401) and a student (403)', async () => {
    await agent().get('/api/admin/runs').expect(401);
    const { agent: student } = await createAuthenticatedAgent();
    await student.get('/api/admin/runs').expect(403);
  });

  it('answers empty lists before anything ran', async () => {
    const res = await (await admin()).get('/api/admin/runs').expect(200);
    expect(res.body).toEqual({ range: 24, runs: [], tests: [] });
  });

  it('gives the average and the 95% of each language, all of them first', async () => {
    for (let i = 1; i <= 21; i++) await repo.save(run({ runMs: i * 100 }));
    // Counted, but with no run time: it read input
    await repo.save(run({ language: 'java', waitMs: 32, compileMs: 900, runMs: null }));
    await repo.save(run({ kind: 'tests', language: 'c', runMs: 3000 }));

    const res = await (await admin()).get('/api/admin/runs?range=168').expect(200);
    const python = { avg: 1100, p95: 2000 };
    const java = { avg: 900, p95: 900 };
    expect(res.body).toEqual({
      range: 168,
      runs: [
        { language: null, count: 22, wait: { avg: 11, p95: 10 }, compile: java, run: python },
        { language: 'python', count: 21, wait: { avg: 10, p95: 10 }, compile: null, run: python },
        { language: 'java', count: 1, wait: { avg: 32, p95: 32 }, compile: java, run: null },
      ],
      tests: [null, 'c'].map((language) => ({
        language,
        count: 1,
        wait: { avg: 10, p95: 10 },
        compile: null,
        run: { avg: 3000, p95: 3000 },
      })),
    });
  });

  it('looks only as far back as the range, and old rows can be deleted', async () => {
    const at = (days: number) => new Date(Date.now() - days * DAY);
    await prisma.codeRun.createMany({
      data: [2, 10, 31].map((days) => ({ ...run(), createdAt: at(days) })),
    });
    const a = await admin();
    const count = async (range: number) =>
      (await a.get(`/api/admin/runs?range=${range}`).expect(200)).body.runs[0]?.count ?? 0;
    expect(await count(24)).toBe(0);
    expect(await count(168)).toBe(1);
    expect(await count(720)).toBe(2);

    await repo.deleteBefore(at(30));
    expect(await prisma.codeRun.count()).toBe(2);
  });
});
