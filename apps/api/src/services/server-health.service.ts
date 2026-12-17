import os from 'node:os';
import { readFile, statfs } from 'node:fs/promises';
import { monitorEventLoopDelay } from 'node:perf_hooks';
import {
  SERVER_BUCKET_MINUTES,
  type AdminServerDTO,
  type ServerPoint,
  type ServerRange,
} from '@cyberstars/shared/server';
import * as serverRepo from '../repositories/server.repository.js';
import { sandbox } from './sandbox.js';
import { tallyJudge } from './judge-queue.js';

// How the server does, measured by the API itself once a minute (CYB-148):
// the machine's CPU, memory, load and disk, how long the API's event loop
// stalled, the most sandboxes busy at once and the runs turned away as busy.
// Each minute is a row of server_minutes; a minute with no row is one the API
// wasn't running. Nothing leaves the server: the admin page reads the rows.

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const SERVER_KEEP_DAYS = 30;

// When this API started, written with every minute so a restart shows
const startedAt = new Date();

// The event loop is checked every RESOLUTION_MS; a check that comes late by
// more than that is a stall. The histogram counts the RESOLUTION_MS too.
const RESOLUTION_MS = 20;
const loop = monitorEventLoopDelay({ resolution: RESOLUTION_MS });

interface CpuTimes {
  busy: number;
  total: number;
}

// The whole machine's CPU time so far, from the kernel's own counters: idle
// and waiting on the disk aren't busy, and time the host took for other
// machines (steal) is. Off Linux (a developer's Mac) from what Node gives.
async function cpuTimes(): Promise<CpuTimes> {
  try {
    const line = (await readFile('/proc/stat', 'utf8')).split('\n', 1)[0];
    const [, ...fields] = line.trim().split(/\s+/);
    // user nice system idle iowait irq softirq steal (guest time is in user)
    const n = fields.slice(0, 8).map(Number);
    const total = n.reduce((a, b) => a + b, 0);
    return { busy: total - n[3] - n[4], total };
  } catch {
    let busy = 0;
    let total = 0;
    for (const { times } of os.cpus()) {
      const all = times.user + times.nice + times.sys + times.irq + times.idle;
      busy += all - times.idle;
      total += all;
    }
    return { busy, total };
  }
}

// The share of the root disk in use, as df gives it; null when it can't be read
async function diskUsed(): Promise<number | null> {
  try {
    const fs = await statfs('/');
    const used = fs.blocks - fs.bfree;
    const room = used + fs.bavail;
    return room > 0 ? (used / room) * 100 : null;
  } catch {
    return null;
  }
}

const round = (n: number, places = 1) => Math.round(n * 10 ** places) / 10 ** places;
const ms = (ns: number) => Math.max(0, ns / 1e6 - RESOLUTION_MS);

let lastCpu: CpuTimes | null = null;

// The minute that just ended, as its row. cpu is null when there was no
// reading before it to measure from.
export async function measure(minute: Date): Promise<serverRepo.MinuteRow> {
  const cpu = await cpuTimes();
  const before = lastCpu;
  lastCpu = cpu;
  const cpuShare =
    before && cpu.total > before.total
      ? ((cpu.busy - before.busy) / (cpu.total - before.total)) * 100
      : null;
  const slots = sandbox.tallySlots();
  const judge = tallyJudge();
  const row: serverRepo.MinuteRow = {
    minute,
    cpu: cpuShare === null ? null : round(Math.min(100, Math.max(0, cpuShare))),
    memory: round((1 - os.freemem() / os.totalmem()) * 100),
    load: round(os.loadavg()[0], 2),
    disk: await diskUsed().then((d) => (d === null ? null : round(d))),
    lagP99Ms: loop.count ? round(ms(loop.percentile(99))) : 0,
    lagMaxMs: loop.count ? round(ms(loop.max)) : 0,
    busyPeak: slots.peak,
    turnedAway: slots.turnedAway + judge.turnedAway,
    startedAt,
  };
  loop.reset();
  return row;
}

// The start of the minute that `now` is in
const minuteOf = (now: number) => Math.floor(now / MINUTE_MS) * MINUTE_MS;

// The most minutes a late tick writes back. A longer gap is the machine
// asleep or its clock set forward, not the API up.
const FILL_MAX = 10;

// The minutes a tick writes, oldest first: the one that just ended, and
// before it those since the last written that a late tick skipped (a slow
// save, a long stall), so they don't count as the API down.
export function minutesToWrite(last: number, minute: number): number[] {
  const skipped = Math.min(FILL_MAX, Math.max(0, (minute - last) / MINUTE_MS - 1));
  return Array.from({ length: skipped + 1 }, (_, i) => minute - (skipped - i) * MINUTE_MS);
}

// A second into each minute, the one before it is written. Each wait is
// counted from the clock, so the timer never drifts into skipping a minute.
// The API's first minute is written too, from its start on.
export function scheduleServerHealth(): () => void {
  loop.enable();
  void cpuTimes().then((cpu) => (lastCpu ??= cpu));
  let timer: NodeJS.Timeout;
  let last = minuteOf(Date.now()) - MINUTE_MS;
  const next = () => {
    const now = Date.now();
    timer = setTimeout(tick, minuteOf(now) + MINUTE_MS + 1000 - now);
    timer.unref();
  };
  const tick = () => {
    const minute = minuteOf(Date.now()) - MINUTE_MS;
    const minutes = minutesToWrite(last, minute);
    last = Math.max(last, minute);
    measure(new Date(minute))
      .then(async (row) => {
        // The measures span all the minutes written; the runs turned away
        // are counted once, on the last
        for (const m of minutes.slice(0, -1)) {
          await serverRepo.saveMinute({ ...row, minute: new Date(m), turnedAway: 0 });
        }
        await serverRepo.saveMinute(row);
      })
      .catch((err) => console.error('[server] could not save the minute:', err))
      .finally(next);
  };
  next();

  const prune = () =>
    serverRepo
      .deleteBefore(new Date(Date.now() - SERVER_KEEP_DAYS * 24 * HOUR_MS))
      .catch((err) => console.error('[server] could not delete old minutes:', err));
  void prune();
  const hourly = setInterval(prune, HOUR_MS).unref();

  return () => {
    clearTimeout(timer);
    clearInterval(hourly);
    loop.disable();
  };
}

// The answer is cached a minute per range, since a new row comes once a minute
const CACHE_MS = MINUTE_MS;
const cache = new Map<ServerRange, { at: number; dto: AdminServerDTO }>();

export function clearCache(): void {
  cache.clear();
}

export async function report(range: ServerRange, now = Date.now()): Promise<AdminServerDTO> {
  const cached = cache.get(range);
  if (cached && now - cached.at < CACHE_MS) return cached.dto;

  const bucketMinutes = SERVER_BUCKET_MINUTES[range];
  const bucketMs = bucketMinutes * MINUTE_MS;
  const count = (range * 60) / bucketMinutes;
  const to = Math.floor(now / bucketMs) * bucketMs;
  const from = to - (count - 1) * bucketMs;
  // The minutes after this one may not be written yet
  const settled = minuteOf(now) - 2 * MINUTE_MS;

  const [rows, totals, cpuHigh, starts, first] = await Promise.all([
    serverRepo.buckets(new Date(from), bucketMinutes),
    serverRepo.totals(new Date(from), new Date(settled)),
    serverRepo.cpuHighTimes(new Date(from)),
    serverRepo.startsSince(new Date(from)),
    serverRepo.firstMinute(),
  ]);

  const byTime = new Map(rows.map((r) => [r.t.getTime(), r]));
  const points: ServerPoint[] = Array.from({ length: count }, (_, i) => {
    const t = from + i * bucketMs;
    const r = byTime.get(t);
    return {
      t,
      cpu: r?.cpu ?? null,
      memory: r?.memory ?? null,
      load: r?.load ?? null,
      disk: r?.disk ?? null,
      stallMs: r?.stallMs ?? null,
      busyPeak: r?.busyPeak ?? null,
      turnedAway: r?.turnedAway ?? null,
    };
  });

  // The minutes the API wasn't running, counted from the first one measured,
  // so the days before this was written aren't downtime
  const countFrom = first ? Math.max(from, first.getTime()) : null;
  const expected =
    countFrom !== null && settled >= countFrom ? (settled - countFrom) / MINUTE_MS + 1 : 0;

  const dto: AdminServerDTO = {
    range,
    bucketMinutes,
    from,
    to,
    points,
    starts: starts.map((d) => d.getTime()),
    counters: {
      cpuHigh,
      stalls: totals.stalls,
      downMinutes: Math.max(0, expected - totals.minutes),
      starts: starts.length,
      turnedAway: totals.turnedAway,
      busyPeak: totals.busyPeak,
    },
    cores: os.availableParallelism(),
    maxBusy: sandbox.slots().maxBusySlots,
    since: first?.getTime() ?? null,
  };
  cache.set(range, { at: now, dto });
  return dto;
}
