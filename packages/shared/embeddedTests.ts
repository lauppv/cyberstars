// An Embedded Programming lesson's tests (#752): what the student's sketch has
// to make happen, checked on what the simulation reported. Like any lesson's
// `<slug>-tests.json` the file stays on the server; the judge's runner gets
// only the scenarios, never a check.

import type { TestComparator } from './tests.js';

// Times in a check are seconds of the chip's own clock from the start of the
// run, as in a scenario; a pin is numbered as a sketch numbers it, 0-19.

interface CheckBase {
  /** What the student reads when the check fails, in the spec's language ("The LED blinks once a second") */
  label: string;
}

/** The pin's level at a moment */
interface LevelCheck extends CheckBase {
  kind: 'level';
  pin: number;
  at: number;
  level: 0 | 1;
}

/**
 * The pin rises every `period` seconds from `from` up to `to`, each rise
 * within `within` of it (a share of the period, 2% by default), and when
 * `high` is set stays high that long each time, within the same share.
 */
interface BlinkCheck extends CheckBase {
  kind: 'blink';
  pin: number;
  period: number;
  high?: number;
  from?: number;
  to?: number;
  within?: number;
}

/** The share of the time from `from` up to `to` the pin spent high, `duty` ± `within` (0.03 by default) */
interface DutyCheck extends CheckBase {
  kind: 'duty';
  pin: number;
  duty: number;
  from?: number;
  to?: number;
  within?: number;
}

/**
 * The pin never goes high from `from` up to `to`; with `while`, never while
 * that pin is at that level, past the first `reaction` seconds (0.01 by
 * default) the sketch has to see the change and answer it
 */
interface NeverHighCheck extends CheckBase {
  kind: 'neverHigh';
  pin: number;
  while?: { pin: number; level: 0 | 1 };
  reaction?: number;
  from?: number;
  to?: number;
}

/** What the sketch printed over serial, compared as a code lesson compares its output ('trimmed' by default) */
interface SerialCheck extends CheckBase {
  kind: 'serial';
  output: string;
  comparator?: TestComparator;
}

/**
 * The last number the sketch printed over serial is `value`, or the metres
 * the rover drove times `perMetre` (100 for centimetres counted from the
 * wheels), within `within` either way: for a sensor's reading, which has
 * noise, or a distance the sketch worked out
 */
interface NumberCheck extends CheckBase {
  kind: 'number';
  value?: number;
  perMetre?: number;
  within: number;
}

/** Metres the rover drove, forward and back */
interface DistanceCheck extends CheckBase {
  kind: 'distance';
  min?: number;
  max?: number;
}

/** The rover came within `within` metres of a place at some moment */
interface ReachCheck extends CheckBase {
  kind: 'reach';
  x: number;
  z: number;
  within: number;
}

/** The rover ran into nothing and didn't tip over */
interface NoCrashCheck extends CheckBase {
  kind: 'noCrash';
}

/**
 * The rover faces `degrees` (0 faces +z, 90 faces +x), within `within`
 * degrees: at the end of the run, or all the time from `from` up to `to`
 * when either is set, to hold a heading
 */
interface HeadingCheck extends CheckBase {
  kind: 'heading';
  degrees: number;
  within: number;
  from?: number;
  to?: number;
}

/**
 * The line sensor followed the scenario's line to its end, and when `within`
 * is set (below 1 m, the furthest a run tells apart) never strayed more than
 * that many metres from its middle on the way
 */
interface LineCheck extends CheckBase {
  kind: 'line';
  within?: number;
}

/**
 * The battery (the scenario's `power`) never ran empty, and kept at least
 * `min` of its charge, 0 to 1. An empty battery ends the run there, and a
 * level, blink, duty or held heading check that reaches past that moment
 * fails too, saying when the battery ran empty.
 */
interface BatteryCheck extends CheckBase {
  kind: 'battery';
  min?: number;
}

export type EmbeddedCheck =
  | LevelCheck
  | BlinkCheck
  | DutyCheck
  | NeverHighCheck
  | SerialCheck
  | NumberCheck
  | DistanceCheck
  | ReachCheck
  | NoCrashCheck
  | HeadingCheck
  | LineCheck
  | BatteryCheck;

export type EmbeddedCheckKind = EmbeddedCheck['kind'];

export const EMBEDDED_CHECK_KINDS: readonly EmbeddedCheckKind[] = [
  'level',
  'blink',
  'duty',
  'neverHigh',
  'serial',
  'number',
  'distance',
  'reach',
  'noCrash',
  'heading',
  'line',
  'battery',
];

export interface EmbeddedTestCase {
  /** What the case is about, shown on the result */
  name: string;
  /** A visible case says what was expected; a hidden one, a scenario the page never shows, only that it failed */
  visible?: boolean;
  /** The scenario the case runs, as `parseScenario` (embedded-sim) reads it */
  scenario: Record<string, unknown>;
  checks: EmbeddedCheck[];
}

export interface EmbeddedTestsSpec {
  /**
   * A "fix it" lesson: its starter is a whole program with one bug, and its
   * solution may change only a few of the starter's lines (check-tests)
   */
  fix?: boolean;
  cases: EmbeddedTestCase[];
}

// A run costs about half a second of the judge's time a simulated second:
// under the sandbox's half a CPU the emulator ran a busy sketch at 2x real
// time (a 12th-gen Intel laptop, 2026-12-14), so a lesson at the cap waits
// about 15 s, 7.5 s of CPU. A sketch that sleeps in its waits runs faster.
/** The most simulated seconds one case may run */
export const EMBEDDED_CASE_SECONDS_MAX = 20;
/** The most simulated seconds a lesson's cases may run together */
export const EMBEDDED_LESSON_SECONDS_MAX = 30;

/**
 * Why an embedded case failed. A visible case's carries the check's `label`
 * and what was expected and found, in short words of the spec's language; a
 * hidden case's only `hidden`. `busy` is a run whose pins changed too often
 * to follow to the end, which no check can be read on.
 */
export interface EmbeddedFailure {
  kind: 'check' | 'busy';
  label?: string;
  expected?: string;
  found?: string;
  hidden?: true;
  /** 'ro' when the spec it came from is Romanian */
  lang?: 'ro';
}

/**
 * Why a case failed, in words of the spec's language: a visible check's own
 * label with what it wanted and what the run did, a hidden one only that it
 * failed, and a run too busy to read that its pins changed too often
 */
export function embeddedFailureText(
  f: EmbeddedFailure,
  lang: 'en' | 'ro' = f.lang ?? 'en',
): string {
  const ro = lang === 'ro';
  if (f.kind === 'busy') {
    return ro
      ? 'Pinii s-au schimbat prea des ca testul să-i poată urmări până la capăt. Lasă puțin timp între două schimbări.'
      : 'The pins changed too often for the test to follow them to the end. Leave a little time between two changes.';
  }
  if (f.hidden) {
    return ro
      ? 'Un test ascuns a picat. Lumea lui rămâne secretă, așa că mai citește o dată ce cere misiunea.'
      : 'A hidden test failed. Its world stays secret, so read again what the mission asks.';
  }
  const label = (f.label ?? '').replace(/[.\s]+$/, '');
  return ro
    ? `${label}. Așteptat: ${f.expected ?? ''}. Găsit: ${f.found ?? ''}.`
    : `${label}. Expected: ${f.expected ?? ''}. Found: ${f.found ?? ''}.`;
}
