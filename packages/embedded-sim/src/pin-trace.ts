// What one pin did over a run, kept small: a signal that repeats (PWM, a pin
// toggled in a loop, a sensor pinged every 60 ms) becomes one stretch of a
// period and a high time instead of every edge, and a run has a budget of
// entries for all its pins, so a sketch that toggles a pin like mad can't make
// a report too big to send or draw.

/**
 * A level the pin took at a cycle, or a stretch where it repeated: high at
 * `from + k * period` for `high` cycles, up to `to`, its last edge, which left
 * it at `ends` until the next entry. `period` is the exact mean, not rounded,
 * so `from + k * period` lands on the stretch's last rise however long it is;
 * `high` is a rounded mean. A pin starts low at cycle 0.
 */
export type PinEntry =
  | { at: number; level: 0 | 1 }
  | { from: number; to: number; period: number; high: number; ends: 0 | 1 };

/** How many cycles of a period may differ from a stretch's and still be in it */
function tolerance(cycles: number): number {
  return Math.max(4, cycles / 100);
}

/** Periods a run of edges must repeat for before it becomes a stretch */
const STRETCH_PERIODS = 3;

/** The entries left to every pin of a run together */
export interface EntryBudget {
  left: number;
  /**
   * Entries each pin has of its own once the shared ones are gone, so a lamp
   * that changes now and then is still whole beside motors that change all the time
   */
  own?: number;
  /** Set once a pin had to drop an entry */
  truncated: boolean;
}

interface Stretch {
  from: number;
  to: number;
  lastRise: number;
  periods: number;
  periodSum: number;
  highs: number;
  highSum: number;
}

/** `own`: taken from the pin's own entries, not the shared ones */
type Level = { at: number; level: 0 | 1; own: boolean };

type Entry = Level | Stretch;

const isLevel = (entry: Entry | undefined): entry is Level =>
  entry !== undefined && 'level' in entry;

export class PinTrace {
  /** The pin's level now */
  level: 0 | 1 = 0;
  private lastChange = 0;
  private highBefore = 0;
  private readonly kept: Entry[] = [];
  private open: Stretch | null = null;
  private full = false;
  private own: number;

  constructor(private readonly budget: EntryBudget) {
    this.own = budget.own ?? 0;
  }

  /** Hears every change of level, past the budget too: the page's scope keeps its own */
  onChange: ((level: 0 | 1, cycle: number) => void) | null = null;

  /** The pin changed to `level` at `cycle`; the same level again is ignored */
  set(level: 0 | 1, cycle: number): void {
    if (level === this.level) return;
    if (this.level === 1) this.highBefore += cycle - this.lastChange;
    this.level = level;
    this.lastChange = cycle;
    this.onChange?.(level, cycle);
    if (this.full) return;
    if (this.open && this.extend(this.open, level, cycle)) return;
    this.open = null;
    const own = this.budget.left === 0;
    if (!own) this.budget.left--;
    else if (this.own > 0) this.own--;
    else {
      this.full = true;
      this.budget.truncated = true;
      return;
    }
    this.kept.push({ at: cycle, level, own });
    if (level === 1) this.findStretch();
  }

  /** The pin had to drop an entry: what it did after its last one is lost */
  get truncated(): boolean {
    return this.full;
  }

  /** Cycles the pin spent high from the start of the run to `cycle` */
  highCycles(cycle: number): number {
    return this.highBefore + (this.level === 1 ? cycle - this.lastChange : 0);
  }

  /** The pin's entries, oldest first */
  entries(): PinEntry[] {
    return this.kept.map((entry) =>
      isLevel(entry)
        ? { at: entry.at, level: entry.level }
        : {
            from: entry.from,
            to: entry.to,
            period: entry.periodSum / entry.periods,
            high: Math.round(entry.highSum / entry.highs),
            ends: entry.to === entry.lastRise ? 1 : 0,
          },
    );
  }

  /** Takes the edge into the open stretch when it keeps its rhythm */
  private extend(stretch: Stretch, level: 0 | 1, cycle: number): boolean {
    if (level === 1) {
      const period = cycle - stretch.lastRise;
      const mean = stretch.periodSum / stretch.periods;
      if (Math.abs(period - mean) > tolerance(mean)) return false;
      stretch.periodSum += period;
      stretch.periods++;
      stretch.lastRise = cycle;
    } else {
      const high = cycle - stretch.lastRise;
      const mean = stretch.highSum / stretch.highs;
      if (Math.abs(high - mean) > tolerance(mean)) return false;
      stretch.highSum += high;
      stretch.highs++;
    }
    stretch.to = cycle;
    return true;
  }

  /** After a rising edge: the last periods kept edge by edge, folded into a stretch when they repeat */
  private findStretch(): void {
    const count = STRETCH_PERIODS * 2 + 1;
    const tail = this.kept.slice(-count);
    if (tail.length < count || !tail.every(isLevel)) return;
    const rises = tail.filter((_, i) => i % 2 === 0).map((e) => e.at);
    const falls = tail.filter((_, i) => i % 2 === 1).map((e) => e.at);
    const periods = rises.slice(1).map((at, i) => at - rises[i]);
    const highs = falls.map((at, i) => at - rises[i]);
    const repeats = (values: number[]) => {
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      return values.every((v) => Math.abs(v - mean) <= tolerance(mean));
    };
    if (!repeats(periods) || !repeats(highs)) return;
    const stretch: Stretch = {
      from: rises[0],
      to: rises[rises.length - 1],
      lastRise: rises[rises.length - 1],
      periods: periods.length,
      periodSum: periods.reduce((a, b) => a + b, 0),
      highs: highs.length,
      highSum: highs.reduce((a, b) => a + b, 0),
    };
    this.kept.splice(-count, count, stretch);
    // Back to where they came from, or a busy pin would take this one's own
    const own = Math.min(tail.filter((entry) => entry.own).length, count - 1);
    this.own += own;
    this.budget.left += count - 1 - own;
    this.open = stretch;
  }
}
