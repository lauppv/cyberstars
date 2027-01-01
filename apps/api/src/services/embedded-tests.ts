import fs from 'fs';
import { cleanAfterRun, dockerConverse, dockerExec } from '@cyberstars-framework/sandbox/docker';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { percentLeft } from '@cyberstars/embedded-sim/battery';
import { headingAt } from '@cyberstars/embedded-sim/path';
import { parseScenario, type Scenario } from '@cyberstars/embedded-sim/scenario';
import type { Report } from '@cyberstars/embedded-sim/simulation';
import {
  firstHigh,
  highTime,
  intervalsAt,
  levelAt,
  pulsesOf,
  risesIn,
  type Pulses,
} from '@cyberstars/embedded-sim/signal';
import { pinName } from '@cyberstars/embedded-sim/wiring';
import type {
  EmbeddedCheck,
  EmbeddedFailure,
  EmbeddedTestCase,
  EmbeddedTestsSpec,
} from '@cyberstars/shared/embeddedTests';
import type { RunTestsResponse, TestCaseResult } from '@cyberstars/shared/tests';
import { EMBEDDED_LANGUAGE } from '../runtimes/registry.js';
import type { BuildError } from '@cyberstars/shared/embeddedBuild';
import { compileIn, prepareSketch } from './embedded-build.js';
import { embeddedRunnerSource } from './embedded-runner.js';
import { acquireJudgeSlot } from './judge-queue.js';
import { compareOutputs } from './lesson-tests.service.js';
import { inLine } from './run-waits.js';
import { sandbox } from './sandbox.js';
import { localizedSpecFile } from './web-tests.js';

// The embedded judge (#752). An Embedded Programming lesson's Run Tests builds
// the student's sketch in the owner's embedded sandbox, and the trusted runner
// (lesson-tests.runner.embedded.ts) plays each case's scenario on the
// emulated chip and prints what the run did. The verdict is decided HERE,
// from the report, so no check enters the sandbox, as with the other judges:
// cases run in lockstep and the run stops at the first one that fails.

const WRITE_TIMEOUT_MS = 10_000;
// Node's start and reading the hex, before the first case
const BASE_TIMEOUT_MS = 10_000;
// The cases share this, counted from the runner's header: a lesson at its 30
// simulated seconds took 15 s under the sandbox's caps (embeddedTests.ts), and
// a server may be slower
const BUDGET_MS = 45_000;
// The longest one case may take, past which the runner is stuck: a case at
// its 20 simulated seconds took 10 s
const CASE_BUDGET_MS = 30_000;
// The default tolerances of a blink's timing (a share of its period) and of a duty
const BLINK_WITHIN = 0.02;
const DUTY_WITHIN = 0.03;
// The most stretches a `while` pin may spend at its level, walked one by one
const WHILE_INTERVALS_MAX = 10_000;
// Seconds a sketch has to answer a change of the `while` pin: a loop reads it,
// then writes its own pin
const REACTION = 0.01;

type Lang = 'en' | 'ro';

// ── Words ───────────────────────────────────────────────────────────────────

const number = (value: number, lang: Lang, digits = 2) =>
  new Intl.NumberFormat(lang === 'ro' ? 'ro-RO' : 'en-US', {
    maximumFractionDigits: digits,
  }).format(value);

/** Cycles of `report`'s clock as a time a student reads: 0.25 s, 1.5 s */
const time = (cycles: number, clockHz: number, lang: Lang) =>
  `${number(cycles / clockHz, lang, 3)} s`;

const level = (value: 0 | 1) => (value === 1 ? 'HIGH' : 'LOW');

const WORDS = {
  en: {
    at: (what: string, when: string) => `${what} at ${when}`,
    every: (when: string) => `HIGH every ${when}`,
    highFor: (when: string) => `HIGH for ${when} each time`,
    highForFound: (when: string) => `HIGH for ${when}`,
    never: 'never HIGH',
    once: 'HIGH only once',
    firstAt: (when: string) => `HIGH first at ${when}`,
    lastAt: (when: string) => `HIGH last at ${when}`,
    share: (percent: string) => `HIGH ${percent}% of the time`,
    whilePin: (pin: string, value: string) => ` while pin ${pin} is ${value}`,
    atLeast: (metres: string) => `at least ${metres} m`,
    atMost: (metres: string) => `at most ${metres} m`,
    between: (min: string, max: string) => `${min} m to ${max} m`,
    metres: (metres: string) => `${metres} m`,
    near: (within: string, x: string, z: string) => `within ${within} m of (${x}, ${z})`,
    closest: (metres: string) => `${metres} m away at the closest`,
    noCrash: 'no crash',
    crash: (when: string) => `hit a rock at ${when}`,
    tipped: (when: string) => `tipped over at ${when}`,
    facing: (degrees: string) => `facing ${degrees}°`,
    during: (from: string, to: string) => ` from ${from} to ${to}`,
    lineEnd: 'the line followed to its end',
    straying: (metres: string) => `, straying at most ${metres} m`,
    saw: (seen: string, length: string) => `saw ${seen} m of ${length} m`,
    strayed: (metres: string) => `strayed ${metres} m`,
    lasts: 'the battery lasting the run',
    keeps: (percent: string) => `the battery keeping at least ${percent}%`,
    empty: (when: string) => `the battery empty at ${when}`,
    left: (percent: string) => `${percent}% left`,
    nothing: '(nothing)',
    printed: (target: string, within: string) => `a number within ${within} of ${target}`,
    noNumber: 'no number',
  },
  ro: {
    at: (what: string, when: string) => `${what} la ${when}`,
    every: (when: string) => `HIGH la fiecare ${when}`,
    highFor: (when: string) => `HIGH câte ${when} de fiecare dată`,
    highForFound: (when: string) => `HIGH câte ${when}`,
    never: 'niciodată HIGH',
    once: 'HIGH o singură dată',
    firstAt: (when: string) => `HIGH prima dată la ${when}`,
    lastAt: (when: string) => `HIGH ultima dată la ${when}`,
    share: (percent: string) => `HIGH ${percent}% din timp`,
    whilePin: (pin: string, value: string) => ` cât timp pinul ${pin} e ${value}`,
    atLeast: (metres: string) => `cel puțin ${metres} m`,
    atMost: (metres: string) => `cel mult ${metres} m`,
    between: (min: string, max: string) => `între ${min} m și ${max} m`,
    metres: (metres: string) => `${metres} m`,
    near: (within: string, x: string, z: string) => `la cel mult ${within} m de (${x}, ${z})`,
    closest: (metres: string) => `${metres} m cel mai aproape`,
    noCrash: 'nicio lovitură',
    crash: (when: string) => `a lovit o stâncă la ${when}`,
    tipped: (when: string) => `s-a răsturnat la ${when}`,
    facing: (degrees: string) => `orientat spre ${degrees}°`,
    during: (from: string, to: string) => ` de la ${from} până la ${to}`,
    lineEnd: 'linia urmată până la capăt',
    straying: (metres: string) => `, abătându-se cel mult ${metres} m`,
    saw: (seen: string, length: string) => `a văzut ${seen} m din ${length} m`,
    strayed: (metres: string) => `s-a abătut ${metres} m`,
    lasts: 'bateria ținând toată cursa',
    keeps: (percent: string) => `bateria păstrând cel puțin ${percent}%`,
    empty: (when: string) => `bateria goală la ${when}`,
    left: (percent: string) => `${percent}% rămas`,
    nothing: '(nimic)',
    printed: (target: string, within: string) => `un număr la cel mult ${within} de ${target}`,
    noNumber: 'niciun număr',
  },
} satisfies Record<Lang, Record<string, unknown>>;

// ── Judging a report ───────────────────────────────────────────────────────

/** What a check that failed says: what it wanted and what the run did */
type Miss = { expected: string; found: string };

/** The cycles a check's window spans: from `from` (0) up to `to` (the run's end) */
function span(check: { from?: number; to?: number }, report: Report): [number, number] {
  const from = Math.round((check.from ?? 0) * report.clockHz);
  const to = check.to === undefined ? report.cycles : Math.round(check.to * report.clockHz);
  return [from, Math.min(to, report.cycles)];
}

function pinPulses(report: Report, pin: number): Pulses[] {
  const entries = report.pins.find((p) => p.pin === pin)?.entries ?? [];
  return pulsesOf(entries, report.cycles);
}

/** The rover's least distance to a point, along its path */
function closestTo(report: Report, x: number, z: number): number {
  const path = report.rover.path;
  let best = Infinity;
  for (let i = 0; i < path.length; i++) {
    const a = path[i];
    const b = path[i + 1] ?? a;
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const length = dx * dx + dz * dz;
    const t =
      length === 0 ? 0 : Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / length));
    best = Math.min(best, Math.hypot(a.x + t * dx - x, a.z + t * dz - z));
  }
  return best;
}

/** The last number in what the sketch printed, or null when it printed none */
export function lastNumber(serial: string): number | null {
  const numbers = serial.match(/-?\d+(?:\.\d+)?/g);
  return numbers ? Number(numbers[numbers.length - 1]) : null;
}

/**
 * The check reads a part of a pin's trace that is missing: the pin stopped
 * recording, and what the check asks about comes after its last kept entry. A
 * level, a duty or a pin that stays low is still known up to that entry.
 */
function readsCutPin(check: EmbeddedCheck, report: Report): boolean {
  if (!('pin' in check)) return false;
  const until =
    check.kind === 'level'
      ? check.at
      : check.kind === 'neverHigh' || check.kind === 'duty'
        ? check.to
        : undefined;
  const cut = (pin: number) =>
    report.pins.some((p) => {
      if (p.pin !== pin || !p.truncated) return false;
      const last = p.entries.at(-1);
      if (until === undefined || !last) return true;
      return Math.round(until * report.clockHz) > ('at' in last ? last.at : last.to);
    });
  return cut(check.pin) || (check.kind === 'neverHigh' && !!check.while && cut(check.while.pin));
}

/** A check against a report: null when it holds, else what it wanted and found, or 'busy' */
export function missOf(check: EmbeddedCheck, report: Report, lang: Lang): Miss | 'busy' | null {
  const w = WORDS[lang];
  const t = (cycles: number) => time(cycles, report.clockHz, lang);
  if (readsCutPin(check, report)) return 'busy';
  /**
   * An empty battery ends the run early, and a check of what the rover does
   * up to a moment after that (`to` in seconds, or the run's planned end)
   * has nothing to read there: it fails, saying when the battery ran empty.
   * `neverHigh` and `noCrash` hold for a rover that stopped, and the rest
   * read what the run got done, so they go on as they are.
   */
  const cutShort = (expected: string, to: number | undefined): Miss | null => {
    const empty = report.battery?.empty ?? null;
    if (empty === null) return null;
    if (to !== undefined && Math.round(to * report.clockHz) <= empty) return null;
    return { expected, found: w.empty(t(empty)) };
  };

  switch (check.kind) {
    case 'level': {
      const at = Math.round(check.at * report.clockHz);
      const dead = cutShort(w.at(level(check.level), t(at)), check.at);
      if (dead) return dead;
      // A check at the run's end reads the pin as the run left it: the cycle
      // the run stopped at is past the last one it ran
      const found = levelAt(pinPulses(report, check.pin), Math.min(at, report.cycles - 1));
      if (found === check.level) return null;
      return { expected: w.at(level(check.level), t(at)), found: level(found) };
    }

    case 'blink': {
      const pulses = pinPulses(report, check.pin);
      const [from, to] = span(check, report);
      const period = Math.round(check.period * report.clockHz);
      const slack = (check.within ?? BLINK_WITHIN) * period;
      const expected =
        check.high === undefined
          ? w.every(t(period))
          : `${w.every(t(period))}, ${w.highFor(t(Math.round(check.high * report.clockHz)))}`;
      const dead = cutShort(expected, check.to);
      if (dead) return dead;
      const runs = risesIn(pulses, from, to);
      const rises = runs.reduce((sum, run) => sum + run.count, 0);
      if (rises < 2) return { expected, found: rises === 0 ? w.never : w.once };
      // Every gap between two rises: those inside a run, and those between runs
      const gaps = runs.flatMap((run, i) => {
        const next = runs[i + 1];
        const between = next ? [next.first - (run.first + (run.count - 1) * run.period)] : [];
        return run.count > 1 ? [run.period, ...between] : between;
      });
      const worst = gaps.reduce((a, b) => (Math.abs(b - period) > Math.abs(a - period) ? b : a));
      if (Math.abs(worst - period) > slack) return { expected, found: w.every(t(worst)) };
      // The rises must fill the window: a blink that starts late or stops early misses one
      const end = runs[runs.length - 1];
      const lastRise = end.first + (end.count - 1) * end.period;
      if (runs[0].first - from > period + slack)
        return { expected, found: w.firstAt(t(runs[0].first)) };
      if (to - lastRise > period + slack) return { expected, found: w.lastAt(t(lastRise)) };
      if (check.high !== undefined) {
        const high = Math.round(check.high * report.clockHz);
        // Pulses that rose in the window and fell before the run's end; a
        // stretch that began before the window still has its later rises in it
        const off = pulses.find(
          (p) =>
            p.start + (p.count - 1) * p.period >= from &&
            p.start < to &&
            p.start + p.high < report.cycles &&
            Math.abs(p.high - high) > slack,
        );
        if (off) return { expected, found: w.highForFound(t(off.high)) };
      }
      return null;
    }

    case 'duty': {
      const [from, to] = span(check, report);
      const dead = cutShort(w.share(number(check.duty * 100, lang, 0)), check.to);
      if (dead) return dead;
      if (to <= from) return null;
      const share = highTime(pinPulses(report, check.pin), from, to) / (to - from);
      if (Math.abs(share - check.duty) <= (check.within ?? DUTY_WITHIN)) return null;
      return {
        expected: w.share(number(check.duty * 100, lang, 0)),
        found: w.share(number(share * 100, lang, 0)),
      };
    }

    case 'neverHigh': {
      const pulses = pinPulses(report, check.pin);
      const [from, to] = span(check, report);
      const expected = check.while
        ? `${w.never}${w.whilePin(pinName(check.while.pin), level(check.while.level))}`
        : w.never;
      const spans = check.while
        ? intervalsAt(
            pinPulses(report, check.while.pin),
            check.while.level,
            from,
            to,
            WHILE_INTERVALS_MAX,
          )
        : [[from, to] as [number, number]];
      if (spans === null) return 'busy';
      const reaction = check.while ? Math.round((check.reaction ?? REACTION) * report.clockHz) : 0;
      for (const [start, end] of spans) {
        // A span that starts the run has nothing to react to
        const at = firstHigh(pulses, start === from ? start : start + reaction, end);
        if (at !== null) return { expected, found: w.at('HIGH', t(at)) };
      }
      return null;
    }

    case 'serial': {
      if (compareOutputs(check.output, report.serial, check.comparator ?? 'trimmed')) return null;
      return { expected: check.output, found: report.serial || w.nothing };
    }

    case 'number': {
      const target = check.value ?? report.rover.distance * (check.perMetre ?? 1);
      const expected = w.printed(number(target, lang), number(check.within, lang));
      // The tail, so a sketch printing past the report's cap is read at its end
      const found = lastNumber(report.serialTail);
      if (found === null) return { expected, found: w.noNumber };
      if (Math.abs(found - target) <= check.within) return null;
      return { expected, found: number(found, lang) };
    }

    case 'distance': {
      const { distance } = report.rover;
      if (
        (check.min === undefined || distance >= check.min) &&
        (check.max === undefined || distance <= check.max)
      ) {
        return null;
      }
      const expected =
        check.min !== undefined && check.max !== undefined
          ? w.between(number(check.min, lang), number(check.max, lang))
          : check.min !== undefined
            ? w.atLeast(number(check.min, lang))
            : w.atMost(number(check.max!, lang));
      return { expected, found: w.metres(number(distance, lang)) };
    }

    case 'reach': {
      const closest = closestTo(report, check.x, check.z);
      if (closest <= check.within) return null;
      return {
        expected: w.near(number(check.within, lang), number(check.x, lang), number(check.z, lang)),
        found: w.closest(number(closest, lang)),
      };
    }

    case 'noCrash': {
      const { crash, tipped } = report.rover;
      if (crash) return { expected: w.noCrash, found: w.crash(t(crash.at)) };
      if (tipped) return { expected: w.noCrash, found: w.tipped(t(tipped.at)) };
      return null;
    }

    case 'heading': {
      const { path } = report.rover;
      const off = (heading: number) =>
        Math.abs(((((heading - check.degrees) % 360) + 540) % 360) - 180);
      const facing = (heading: number) => w.facing(number(((heading % 360) + 360) % 360, lang, 0));
      const expected = `${w.facing(number(check.degrees, lang, 0))} (±${number(check.within, lang, 0)}°)`;
      if (check.from === undefined && check.to === undefined) {
        const heading = path[path.length - 1]?.heading ?? 0;
        if (off(heading) <= check.within) return null;
        return { expected, found: facing(heading) };
      }
      // Held: the heading it had at `from`, at every point of its path up to
      // `to`, and at `to`. The path has a point every 100 ms, so the two ends
      // are read between points, not from the last point before them
      const [from, to] = span(check, report);
      const held = [
        { at: from, heading: headingAt(path, from) },
        ...path.filter((point) => point.at > from && point.at < to),
        { at: to, heading: headingAt(path, to) },
      ];
      const during = w.during(t(from), t(to));
      const dead = cutShort(expected + during, check.to);
      if (dead) return dead;
      const worst = held.find((point) => off(point.heading) > check.within);
      if (!worst) return null;
      return {
        expected: expected + during,
        found: w.at(facing(worst.heading), t(worst.at)),
      };
    }

    case 'line': {
      const line = report.line;
      const expected =
        w.lineEnd + (check.within === undefined ? '' : w.straying(number(check.within, lang)));
      if (!line) return { expected, found: w.nothing };
      if (line.end === null) {
        return { expected, found: w.saw(number(line.reached, lang), number(line.length, lang)) };
      }
      if (check.within !== undefined && line.wander > check.within) {
        return { expected, found: w.strayed(number(line.wander, lang)) };
      }
      return null;
    }

    case 'battery': {
      const battery = report.battery;
      const expected =
        check.min === undefined ? w.lasts : w.keeps(number(check.min * 100, lang, 1));
      if (!battery) return { expected, found: w.nothing };
      if (battery.empty !== null) return { expected, found: w.empty(t(battery.empty)) };
      if (check.min !== undefined && battery.charge < check.min) {
        // The page's own number, rounded down, so it reads under the bound it missed
        return { expected, found: w.left(String(percentLeft(battery.charge))) };
      }
      return null;
    }
  }
}

function caseBase(testCase: EmbeddedTestCase, index: number): TestCaseResult {
  const visible = testCase.visible ?? false;
  // A hidden case's name may say what its scenario holds, so it shows none
  return { index, visible, passed: false, ...(visible ? { name: testCase.name } : {}) };
}

// `lang`: the spec's, whose labels a failure carries; a Romanian one says so
export function judgeEmbeddedCase(
  testCase: EmbeddedTestCase,
  index: number,
  report: Report,
  lang: Lang = 'en',
): TestCaseResult {
  const base = caseBase(testCase, index);
  for (const check of testCase.checks) {
    const miss = missOf(check, report, lang);
    if (miss === null) continue;
    // A hidden case says only that it failed
    const failure: EmbeddedFailure = !base.visible
      ? { kind: miss === 'busy' ? 'busy' : 'check', hidden: true }
      : miss === 'busy'
        ? { kind: 'busy' }
        : { kind: 'check', label: check.label, ...miss };
    return { ...base, embedded: lang === 'ro' ? { ...failure, lang } : failure };
  }
  return { ...base, passed: true };
}

// ── The run ─────────────────────────────────────────────────────────────────

function failRun(): never {
  throw new AppError(500, 'Test run failed, please try again');
}

/** The compiler's errors as the page shows a compile error: one per line, with its line */
export function buildErrorText(errors: BuildError[], lang: Lang): string {
  const line = lang === 'ro' ? 'linia' : 'line';
  return errors.map((e) => (e.line ? `${line} ${e.line}: ${e.message}` : e.message)).join('\n');
}

function respond(spec: EmbeddedTestsSpec, cases: TestCaseResult[]): RunTestsResponse {
  const passedCount = cases.filter((c) => c.passed).length;
  return {
    status: passedCount === spec.cases.length ? 'passed' : 'failed',
    comparator: 'exact',
    structureFailures: [],
    cases,
    total: spec.cases.length,
    passedCount,
  };
}

export async function runEmbeddedLessonTests(
  ownerKey: string,
  courseKey: string,
  lessonSlug: string,
  code: string,
  lang?: string,
  guestIp?: string,
  waitKey: string | null = null,
  signal?: AbortSignal,
): Promise<RunTestsResponse> {
  const found = localizedSpecFile(courseKey, lessonSlug, lang);
  if (!found) throw new AppError(404, 'This lesson has no tests');
  const spec = JSON.parse(fs.readFileSync(found.file, 'utf8')) as EmbeddedTestsSpec;
  // validate:tests read every scenario already; one that doesn't read is ours to fix
  let scenarios: Scenario[];
  try {
    scenarios = spec.cases.map((c) => parseScenario(c.scenario));
  } catch (err) {
    console.error(`[embedded-tests] ${courseKey}/${lessonSlug}:`, err);
    failRun();
  }
  const source = await prepareSketch(code);

  if (sandbox.isRunning(ownerKey)) throw new AppError(409, 'A run is already in progress');
  const releaseSlot = await inLine(waitKey, (onWait) => acquireJudgeSlot({ onWait, signal }));
  try {
    const releaseSandbox = await inLine(waitKey, (onWait) =>
      sandbox.acquireSlot({ onWait, signal }),
    );
    try {
      return await runInContainer(
        ownerKey,
        guestIp,
        spec,
        found.lang,
        scenarios,
        source,
        lang,
        signal,
      );
    } finally {
      releaseSandbox();
    }
  } finally {
    releaseSlot();
  }
}

async function runInContainer(
  ownerKey: string,
  guestIp: string | undefined,
  spec: EmbeddedTestsSpec,
  specLang: Lang,
  scenarios: Scenario[],
  source: string,
  // The page's, which the compiler's errors are told in
  lang?: string,
  signal?: AbortSignal,
): Promise<RunTestsResponse> {
  let containerId: string;
  try {
    containerId = await sandbox.acquireForRun(ownerKey, EMBEDDED_LANGUAGE, guestIp, signal);
  } catch (err) {
    if (err instanceof AppError) throw err;
    if (err instanceof Error && err.message === 'A run is already in progress') {
      throw new AppError(409, 'A run is already in progress');
    }
    throw new AppError(500, 'Could not start the runner. Please try again.');
  }

  // A runner past its time is killed with the exec, but what it started in
  // the container isn't, so the container goes
  let keep = true;
  try {
    const build = await compileIn(containerId, source);
    if ('errors' in build) {
      return {
        ...respond(spec, []),
        syntaxError: buildErrorText(build.errors, lang === 'ro' ? 'ro' : 'en'),
      };
    }
    await dockerExec(
      ['exec', '-i', containerId, 'sh', '-c', 'cat > /work/_runner.cjs'],
      WRITE_TIMEOUT_MS,
      embeddedRunnerSource(),
    );
    await dockerExec(
      ['exec', '-i', containerId, 'sh', '-c', 'cat > /work/_payload.json'],
      WRITE_TIMEOUT_MS,
      JSON.stringify({ hex: build.hex, cases: scenarios }),
    );

    let ready = false;
    let deadline = Infinity;
    const cases: TestCaseResult[] = [];
    try {
      await dockerConverse(
        ['exec', '-i', containerId, 'node', '/work/_runner.cjs', '/work/_payload.json'],
        BASE_TIMEOUT_MS + BUDGET_MS + CASE_BUDGET_MS,
        (line) => {
          const message = JSON.parse(line) as { ready?: true; error?: string; report?: Report };
          if (!ready) {
            if (!message.ready) {
              console.error('[embedded-tests] the runner did not start:', message.error);
              failRun();
            }
            ready = true;
            deadline = Date.now() + BUDGET_MS;
            return null;
          }
          const index = cases.length;
          if (index >= spec.cases.length || !message.report) failRun();
          const result = judgeEmbeddedCase(spec.cases[index], index, message.report, specLang);
          cases.push(result);
          if (!result.passed) return 'stop';
          if (index + 1 < spec.cases.length && Date.now() > deadline) {
            cases.push({ ...caseBase(spec.cases[index + 1], index + 1), error: 'timeout' });
            return 'stop';
          }
          return 'next';
        },
      );
    } catch (err) {
      // A case that never came back: the server too slow for the lesson's
      // scenarios, which the student is told as a time out
      if (!(err instanceof Error && err.message === 'timed out') || !ready) throw err;
      keep = false;
      const index = cases.length;
      if (index < spec.cases.length) {
        cases.push({ ...caseBase(spec.cases[index], index), error: 'timeout' });
      }
      return respond(spec, cases);
    }
    if (!ready) failRun();
    if (cases.length < spec.cases.length && cases.every((c) => c.passed)) failRun();
    return respond(spec, cases);
  } catch (err) {
    keep = false;
    throw err instanceof AppError ? err : new AppError(500, 'Test run failed, please try again');
  } finally {
    // Kept only once nothing the run started or wrote is left in it
    if (keep && (await cleanAfterRun(containerId))) {
      sandbox.releaseAfterRun(ownerKey, containerId);
    } else void sandbox.destroyOwner(ownerKey, containerId);
  }
}
