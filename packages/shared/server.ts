// How far back the admin page's Server section looks, in hours: a day, a week
// and the 30 days the API keeps (CYB-148).
export const SERVER_RANGES = [24, 168, 720] as const;
export type ServerRange = (typeof SERVER_RANGES)[number];

// The minutes one point of a range's charts stands for, so each range has a
// few hundred points: 5 minutes over a day, half an hour over a week, two
// hours over 30 days.
export const SERVER_BUCKET_MINUTES: Record<ServerRange, number> = { 24: 5, 168: 30, 720: 120 };

// How long the CPU must stay above CPU_HIGH percent, minute after minute, to
// count as a time the server ran at its limit.
export const CPU_HIGH = 90;
export const CPU_HIGH_MINUTES = 10;

// An event loop stall at least this long is one a student feels: every page,
// run and message waits for it.
export const STALL_MS = 1000;

// One point of the charts, its bucket's start (ms) with the worst minute in
// it: the most CPU, memory and disk in use (percent), the highest load, the
// longest event loop stall (ms) and the most sandboxes busy at once; and the
// runs turned away as busy in all of it. null where no minute of the bucket
// was measured, so the line breaks there.
export interface ServerPoint {
  t: number;
  cpu: number | null;
  memory: number | null;
  load: number | null;
  disk: number | null;
  stallMs: number | null;
  busyPeak: number | null;
  turnedAway: number | null;
}

// What the admin page counts over the range. cpuHigh: the times the CPU stayed
// above CPU_HIGH for CPU_HIGH_MINUTES or longer. stalls: the minutes with an
// event loop stall of STALL_MS or more. downMinutes: the minutes since the
// first one measured with no row, when the API wasn't running (a deploy
// included). starts: the times the API started.
export interface ServerCounters {
  cpuHigh: number;
  stalls: number;
  downMinutes: number;
  starts: number;
  turnedAway: number;
  busyPeak: number;
}

export interface AdminServerDTO {
  range: ServerRange;
  bucketMinutes: number;
  // The range's first and last bucket (ms), so the charts span all of it even
  // where nothing was measured yet
  from: number;
  to: number;
  points: ServerPoint[];
  // When the API started, each time it did within the range (ms)
  starts: number[];
  counters: ServerCounters;
  // The machine's cores (a load of that many keeps them all busy) and how
  // many sandboxes may be busy at once
  cores: number;
  maxBusy: number;
  // The first minute ever measured (ms), null before the first
  since: number | null;
}
