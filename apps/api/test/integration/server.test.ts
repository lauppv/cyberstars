import { describe, it, expect, beforeEach } from 'vitest';
import { agent, createAuthenticatedAgent, userIdFor } from './helpers.js';
import { prisma } from '../../src/config/db.js';
import * as serverHealth from '../../src/services/server-health.service.js';
import * as serverRepo from '../../src/repositories/server.repository.js';
import type { Role } from '@prisma/client';

async function withRole(role: Role) {
  const { agent: a, email } = await createAuthenticatedAgent();
  const id = await userIdFor(email);
  await prisma.user.update({ where: { id }, data: { role } });
  return { agent: a, id };
}

const MIN = 60 * 1000;
// 12:00:30 UTC: minute 11:59 is written, the minutes up to 11:58 are settled
const NOW = Date.UTC(2026, 11, 17, 12, 0, 30);
const at = (h: number, m: number) => new Date(Date.UTC(2026, 11, 17, h, m));

function row(minute: Date, startedAt: Date, over: Partial<serverRepo.MinuteRow> = {}) {
  return {
    minute,
    cpu: 20,
    memory: 50,
    load: 0.4,
    disk: 30,
    lagP99Ms: 1,
    lagMaxMs: 5,
    busyPeak: 0,
    turnedAway: 0,
    startedAt,
    ...over,
  };
}

beforeEach(() => {
  serverHealth.clearCache();
});

describe('GET /api/admin/server: who may read it', () => {
  it('turns away a guest (401) and a student (403)', async () => {
    await agent().get('/api/admin/server').expect(401);
    const { agent: student } = await createAuthenticatedAgent();
    await student.get('/api/admin/server').expect(403);
  });

  it('lets an admin and the founder in', async () => {
    for (const role of ['ADMIN', 'FOUNDER'] as const) {
      const { agent: a } = await withRole(role);
      const res = await a.get('/api/admin/server').expect(200);
      expect(res.body).toMatchObject({ range: 24, bucketMinutes: 5, since: null });
      expect(res.body.points).toHaveLength(288);
    }
  });

  it('reads the role fresh: an admin made a student is turned away on the same session', async () => {
    const { agent: a, id } = await withRole('ADMIN');
    await a.get('/api/admin/server').expect(200);
    await prisma.user.update({ where: { id }, data: { role: 'USER' } });
    await a.get('/api/admin/server').expect(403);
  });

  it('takes only the ranges the page offers', async () => {
    const { agent: a } = await withRole('ADMIN');
    const week = await a.get('/api/admin/server?range=168').expect(200);
    expect(week.body).toMatchObject({ range: 168, bucketMinutes: 30 });
    expect(week.body.points).toHaveLength(336);
    const month = await a.get('/api/admin/server?range=720').expect(200);
    expect(month.body).toMatchObject({ range: 720, bucketMinutes: 120 });
    expect(month.body.points).toHaveLength(360);
    const other = await a.get('/api/admin/server?range=99999').expect(200);
    expect(other.body.range).toBe(24);
  });
});

describe('the report', () => {
  // From 10:00 to 11:59, with the API down from 10:30 to 10:34 and started
  // again at 10:34:30
  async function seed(over: (minute: Date) => Partial<serverRepo.MinuteRow> = () => ({})) {
    const first = new Date(at(10, 0).getTime() - 10_000);
    const second = new Date(at(10, 34).getTime() + 30_000);
    const rows = [];
    for (let m = at(10, 0).getTime(); m <= at(11, 59).getTime(); m += MIN) {
      const minute = new Date(m);
      if (m >= at(10, 30).getTime() && m < at(10, 35).getTime()) continue;
      rows.push(row(minute, m < at(10, 30).getTime() ? first : second, over(minute)));
    }
    await prisma.serverMinute.createMany({ data: rows });
    return { first, second };
  }

  const inMinutes = (minute: Date, from: Date, to: Date) => minute >= from && minute <= to;

  it('counts the minutes down, the starts, the stalls and the runs turned away', async () => {
    const { first, second } = await seed((m) => ({
      lagMaxMs:
        m.getTime() === at(11, 5).getTime() || m.getTime() === at(11, 6).getTime() ? 1500 : 5,
      turnedAway:
        m.getTime() === at(11, 10).getTime() ? 3 : m.getTime() === at(11, 50).getTime() ? 1 : 0,
      busyPeak: m.getTime() === at(11, 10).getTime() ? 4 : 1,
    }));
    const dto = await serverHealth.report(24, NOW);
    expect(dto.counters).toEqual({
      cpuHigh: 0,
      stalls: 2,
      // 10:30 to 10:34
      downMinutes: 5,
      starts: 2,
      turnedAway: 4,
      busyPeak: 4,
    });
    expect(dto.starts).toEqual([first.getTime(), second.getTime()]);
    expect(dto.since).toBe(at(10, 0).getTime());
  });

  it('counts a time the CPU stayed above 90% only once it lasted 10 minutes', async () => {
    await seed((m) => ({
      cpu:
        inMinutes(m, at(11, 0), at(11, 9)) || // 10 minutes: counts
        inMinutes(m, at(11, 20), at(11, 28)) || // 9 minutes: doesn't
        inMinutes(m, at(10, 25), at(10, 40)) // 10 around the gap, 5 and 6: doesn't
          ? 95
          : 20,
    }));
    expect((await serverHealth.report(24, NOW)).counters.cpuHigh).toBe(1);
  });

  it('puts the worst minute in each bucket and leaves a bucket with none empty', async () => {
    await seed((m) => ({
      cpu: m.getTime() === at(11, 2).getTime() ? 88 : 20,
      turnedAway: inMinutes(m, at(11, 0), at(11, 4)) ? 1 : 0,
    }));
    const dto = await serverHealth.report(24, NOW);
    expect(dto.to).toBe(at(12, 0).getTime());
    expect(dto.from).toBe(dto.to - 287 * 5 * MIN);
    const point = (h: number, m: number) => dto.points.find((p) => p.t === at(h, m).getTime())!;
    expect(point(11, 0)).toMatchObject({ cpu: 88, turnedAway: 5, memory: 50 });
    expect(point(10, 30)).toMatchObject({ cpu: null, memory: null, turnedAway: null });
    expect(point(9, 0).cpu).toBeNull();
  });

  it('counts no downtime before the first minute ever measured', async () => {
    const started = new Date(NOW - 3 * MIN);
    await prisma.serverMinute.create({ data: row(at(11, 58), started) });
    await prisma.serverMinute.create({ data: row(at(11, 59), started) });
    expect((await serverHealth.report(720, NOW)).counters.downMinutes).toBe(0);
  });
});

describe('saving a minute', () => {
  it('keeps the worst of each and both counts when two APIs write one minute', async () => {
    const minute = at(11, 0);
    const startedAt = at(10, 0);
    await serverRepo.saveMinute(row(minute, startedAt, { cpu: 50, turnedAway: 2, busyPeak: 3 }));
    await serverRepo.saveMinute(
      row(minute, at(10, 59), { cpu: 40, turnedAway: 1, busyPeak: 5, lagMaxMs: 900 }),
    );
    expect(await prisma.serverMinute.findUnique({ where: { minute } })).toMatchObject({
      cpu: 50,
      turnedAway: 3,
      busyPeak: 5,
      lagMaxMs: 900,
      startedAt: at(10, 59),
    });
  });

  it('deletes the minutes past the days kept', async () => {
    await prisma.serverMinute.create({ data: row(at(9, 0), at(9, 0)) });
    await prisma.serverMinute.create({ data: row(at(11, 0), at(9, 0)) });
    await serverRepo.deleteBefore(at(10, 0));
    expect(await prisma.serverMinute.count()).toBe(1);
  });

  it('measures the machine: shares between 0 and 100, the CPU from the second reading on', async () => {
    await serverHealth.measure(at(11, 0));
    // /proc/stat counts in 10 ms ticks: right away the CPU time may not have
    // moved yet, and then there is no share to give
    await new Promise((r) => setTimeout(r, 100));
    const second = await serverHealth.measure(at(11, 1));
    expect(second.cpu).toBeGreaterThanOrEqual(0);
    expect(second.cpu).toBeLessThanOrEqual(100);
    expect(second.memory).toBeGreaterThan(0);
    expect(second.memory).toBeLessThan(100);
    expect(second.load).toBeGreaterThanOrEqual(0);
    expect(second.disk).toBeGreaterThan(0);
    expect(second.lagMaxMs).toBeGreaterThanOrEqual(0);
    await serverRepo.saveMinute(second);
    expect(await prisma.serverMinute.count()).toBe(1);
  });
});
