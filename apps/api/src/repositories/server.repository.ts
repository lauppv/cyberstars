import { prisma } from '../config/db.js';
import { CPU_HIGH, CPU_HIGH_MINUTES, STALL_MS } from '@cyberstars/shared/server';

export interface MinuteRow {
  minute: Date;
  cpu: number | null;
  memory: number;
  load: number;
  disk: number | null;
  lagP99Ms: number;
  lagMaxMs: number;
  busyPeak: number;
  turnedAway: number;
  startedAt: Date;
}

// A minute is written once by the API running then. Should two write the same
// one (a restart inside it), the worst of each and both counts are kept.
export function saveMinute(row: MinuteRow): Promise<number> {
  return prisma.$executeRaw`
    INSERT INTO server_minutes
      (minute, cpu, memory, load, disk, lag_p99_ms, lag_max_ms, busy_peak, turned_away, started_at)
    VALUES (${row.minute}, ${row.cpu}, ${row.memory}, ${row.load}, ${row.disk},
            ${row.lagP99Ms}, ${row.lagMaxMs}, ${row.busyPeak}, ${row.turnedAway}, ${row.startedAt})
    ON CONFLICT (minute) DO UPDATE SET
      cpu = GREATEST(server_minutes.cpu, EXCLUDED.cpu),
      memory = GREATEST(server_minutes.memory, EXCLUDED.memory),
      load = GREATEST(server_minutes.load, EXCLUDED.load),
      disk = GREATEST(server_minutes.disk, EXCLUDED.disk),
      lag_p99_ms = GREATEST(server_minutes.lag_p99_ms, EXCLUDED.lag_p99_ms),
      lag_max_ms = GREATEST(server_minutes.lag_max_ms, EXCLUDED.lag_max_ms),
      busy_peak = GREATEST(server_minutes.busy_peak, EXCLUDED.busy_peak),
      turned_away = server_minutes.turned_away + EXCLUDED.turned_away,
      started_at = GREATEST(server_minutes.started_at, EXCLUDED.started_at)
  `;
}

export function deleteBefore(before: Date) {
  return prisma.serverMinute.deleteMany({ where: { minute: { lt: before } } });
}

export interface BucketRow {
  t: Date;
  cpu: number | null;
  memory: number | null;
  load: number | null;
  disk: number | null;
  stallMs: number | null;
  busyPeak: number | null;
  turnedAway: number | null;
}

// The minutes since `from` in buckets of `bucketMinutes`, counted from `from`,
// each with its worst minute and the runs turned away in all of it. Only the
// buckets with a minute in them come back.
export function buckets(from: Date, bucketMinutes: number): Promise<BucketRow[]> {
  return prisma.$queryRaw<BucketRow[]>`
    SELECT date_bin(make_interval(mins => ${bucketMinutes}::int), minute, ${from}) AS t,
           max(cpu) AS cpu, max(memory) AS memory, max(load) AS load, max(disk) AS disk,
           max(lag_max_ms) AS "stallMs", max(busy_peak)::int AS "busyPeak",
           sum(turned_away)::int AS "turnedAway"
    FROM server_minutes
    WHERE minute >= ${from}
    GROUP BY 1
    ORDER BY 1
  `;
}

export interface Totals {
  minutes: number;
  stalls: number;
  turnedAway: number;
  busyPeak: number;
}

// Since `from`: the minutes written up to `upTo` (the minutes after it may
// still be on their way), the ones with a stall of STALL_MS or more, the runs
// turned away and the most sandboxes busy at once.
export async function totals(from: Date, upTo: Date): Promise<Totals> {
  const [row] = await prisma.$queryRaw<Totals[]>`
    SELECT count(*) FILTER (WHERE minute <= ${upTo})::int AS minutes,
           count(*) FILTER (WHERE lag_max_ms >= ${STALL_MS})::int AS stalls,
           coalesce(sum(turned_away), 0)::int AS "turnedAway",
           coalesce(max(busy_peak), 0)::int AS "busyPeak"
    FROM server_minutes
    WHERE minute >= ${from}
  `;
  return row;
}

// The times since `from` the CPU stayed above CPU_HIGH for CPU_HIGH_MINUTES
// minutes in a row or longer. In a run of such minutes each minute less its
// place among them gives the same time, so a missing minute ends the run.
export async function cpuHighTimes(from: Date): Promise<number> {
  const [row] = await prisma.$queryRaw<{ n: number }[]>`
    SELECT count(*)::int AS n FROM (
      SELECT 1
      FROM (
        SELECT minute - make_interval(mins => (row_number() OVER (ORDER BY minute))::int) AS run
        FROM server_minutes
        WHERE minute >= ${from} AND cpu > ${CPU_HIGH}
      ) high
      GROUP BY run
      HAVING count(*) >= ${CPU_HIGH_MINUTES}
    ) runs
  `;
  return row.n;
}

// When the API started, each time since `from` that it wrote a minute
export async function startsSince(from: Date): Promise<Date[]> {
  const rows = await prisma.$queryRaw<{ startedAt: Date }[]>`
    SELECT DISTINCT started_at AS "startedAt"
    FROM server_minutes
    WHERE started_at >= ${from}
    ORDER BY 1
  `;
  return rows.map((r) => r.startedAt);
}

// The first minute ever written, null before the first
export async function firstMinute(): Promise<Date | null> {
  const row = await prisma.serverMinute.findFirst({
    orderBy: { minute: 'asc' },
    select: { minute: true },
  });
  return row?.minute ?? null;
}
