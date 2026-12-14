// Reading a pin's entries (pin-trace.ts) the way the judge asks about them:
// its level at a moment, how long it stayed high, when it rose. A stretch can
// stand for millions of periods (a pin toggled as fast as the chip goes), so
// nothing here walks it period by period: every answer comes from arithmetic
// on the stretch, and costs the same for one period or a million.

import type { PinEntry } from './pin-trace.js';

/**
 * `count` pulses, high at `start + k * period` for `high` cycles each; one
 * pulse has a period of 0. A pin's pulses come in time order and never overlap.
 */
export interface Pulses {
  start: number;
  period: number;
  high: number;
  count: number;
}

/** The pin's pulses up to `end`, the cycle its run stopped at; a pin still high then is high up to it */
export function pulsesOf(entries: readonly PinEntry[], end: number): Pulses[] {
  const pulses: Pulses[] = [];
  // A rise whose fall hasn't come yet
  let rise: number | null = null;
  for (const entry of entries) {
    if ('level' in entry) {
      if (entry.level === 1) rise ??= entry.at;
      else if (rise !== null) {
        pulses.push({ start: rise, period: 0, high: entry.at - rise, count: 1 });
        rise = null;
      }
      continue;
    }
    // A stretch starts at a rise and its last edge is `to`: a rise when it
    // ends high, the last fall when it ends low
    const lastRise = entry.ends === 1 ? entry.to : entry.to - entry.high;
    const rises = Math.max(1, Math.round((lastRise - entry.from) / entry.period) + 1);
    const closed = entry.ends === 1 ? rises - 1 : rises;
    if (closed > 0) {
      pulses.push({ start: entry.from, period: entry.period, high: entry.high, count: closed });
    }
    if (entry.ends === 1) rise = entry.to;
  }
  if (rise !== null) pulses.push({ start: rise, period: 0, high: end - rise, count: 1 });
  return pulses;
}

/** The cycle the last pulse of `p` falls at */
const fallOfLast = (p: Pulses) => p.start + (p.count - 1) * p.period + p.high;

/** Cycles `p` spent high before `cycle` */
function highBefore(p: Pulses, cycle: number): number {
  if (cycle <= p.start) return 0;
  if (cycle >= fallOfLast(p)) return p.count * p.high;
  if (p.count === 1) return cycle - p.start;
  const k = Math.min(p.count - 1, Math.floor((cycle - p.start) / p.period));
  return k * p.high + Math.min(p.high, cycle - (p.start + k * p.period));
}

/** The pin's level at `cycle` */
export function levelAt(pulses: readonly Pulses[], cycle: number): 0 | 1 {
  for (const p of pulses) {
    if (p.start > cycle) break;
    if (cycle >= fallOfLast(p)) continue;
    const k = p.count === 1 ? 0 : Math.min(p.count - 1, Math.floor((cycle - p.start) / p.period));
    return cycle - (p.start + k * p.period) < p.high ? 1 : 0;
  }
  return 0;
}

/** Cycles the pin spent high from `from` up to `to` */
export function highTime(pulses: readonly Pulses[], from: number, to: number): number {
  let total = 0;
  for (const p of pulses) {
    if (p.start >= to) break;
    total += highBefore(p, to) - highBefore(p, from);
  }
  return total;
}

/**
 * The pin's rises from `from` up to `to`, as runs `period` apart: `first`,
 * `first + period`... `count` of them. Consecutive runs are as far apart as
 * the gap between one's last rise and the next one's first.
 */
export function risesIn(
  pulses: readonly Pulses[],
  from: number,
  to: number,
): { first: number; period: number; count: number }[] {
  const runs: { first: number; period: number; count: number }[] = [];
  for (const p of pulses) {
    if (p.start >= to) break;
    if (p.count === 1) {
      if (p.start >= from) runs.push({ first: p.start, period: 0, count: 1 });
      continue;
    }
    const firstK = Math.max(0, Math.ceil((from - p.start) / p.period));
    const lastK = Math.min(p.count - 1, Math.floor((to - 1 - p.start) / p.period));
    if (lastK < firstK) continue;
    runs.push({ first: p.start + firstK * p.period, period: p.period, count: lastK - firstK + 1 });
  }
  return runs;
}

/**
 * The stretches of time from `from` up to `to` the pin spent at `level`, at
 * most `max` of them; null when there are more, as a pin toggled too fast to
 * walk one high at a time.
 */
export function intervalsAt(
  pulses: readonly Pulses[],
  level: 0 | 1,
  from: number,
  to: number,
  max: number,
): [number, number][] | null {
  const highs: [number, number][] = [];
  for (const p of pulses) {
    if (p.start >= to) break;
    if (fallOfLast(p) <= from) continue;
    const firstK = p.count === 1 ? 0 : Math.max(0, Math.floor((from - p.start) / p.period));
    const lastK =
      p.count === 1 ? 0 : Math.min(p.count - 1, Math.floor((to - 1 - p.start) / p.period));
    if (highs.length + (lastK - firstK + 1) > max * 2) return null;
    for (let k = firstK; k <= lastK; k++) {
      const start = Math.max(from, p.start + k * p.period);
      const end = Math.min(to, p.start + k * p.period + p.high);
      if (end > start) highs.push([start, end]);
    }
  }
  if (level === 1) return highs.length > max ? null : highs;
  const lows: [number, number][] = [];
  let at = from;
  for (const [start, end] of highs) {
    if (start > at) lows.push([at, start]);
    at = end;
  }
  if (at < to) lows.push([at, to]);
  return lows.length > max ? null : lows;
}

/** The first cycle from `from` up to `to` the pin is high at, or null when it stays low */
export function firstHigh(pulses: readonly Pulses[], from: number, to: number): number | null {
  for (const p of pulses) {
    if (p.start >= to) break;
    if (fallOfLast(p) <= from) continue;
    // The pulse `from` falls in or after, and the one after it, since `from`
    // may come after the first's fall
    const k = p.count === 1 ? 0 : Math.max(0, Math.floor((from - p.start) / p.period));
    for (let i = k; i < Math.min(p.count, k + 2); i++) {
      const start = p.start + i * p.period;
      if (start + p.high <= from) continue;
      const at = Math.max(start, from);
      return at < to ? at : null;
    }
  }
  return null;
}
