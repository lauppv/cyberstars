import type { AdminRunTimesDTO, RunTime, RunTimesRow } from '@cyberstars/shared/runTimes';
import type { ServerRange } from '@cyberstars/shared/server';
import { isTourLesson } from '@cyberstars/shared/constants';
import * as repo from '../repositories/run-times.repository.js';
import { isPerson } from '../repositories/user.repository.js';

// How long the students' code takes to compile and run, for the admin page:
// a code_runs row per Run and Run Tests, with its times and nothing about
// whose it was. Like every number there it counts students only, guests
// included, and nothing from the tour lesson.

const HOUR_MS = 60 * 60 * 1000;
const RUNS_KEEP_DAYS = 30;

// What a program reads its input with. The sandbox leaves out the run time of
// a program that got input; one that never got any was waiting for it until
// its time limit, so the run time of a program that reads input never counts.
// The keyboard is also file descriptor 0: read(0, ...) in C, open(0) in Python.
const READS_INPUT =
  /\binput\s*\(|\bstdin\b|\bSystem\s*\.\s*(in\b|console\b)|\bScanner\b|\b(scanf|getchar|gets)\s*\(|\bSTDIN_FILENO\b|\bread\s*\(\s*0\s*,|\bopen\s*\(\s*0\s*[,)]/;

export function readsInput(program: string): boolean {
  return READS_INPUT.test(program);
}

interface RunOf {
  // null for a guest
  userId: number | null;
  lesson?: { courseKey?: string; lessonSlug?: string };
}

// Saves a run's times without holding up its answer: a failure is only logged
export function noteRun({ userId, lesson }: RunOf, row: repo.CodeRunRow): void {
  if (isTourLesson(lesson?.courseKey, lesson?.lessonSlug)) return;
  const whole = (ms: number | null) => (ms === null ? null : Math.round(ms));
  const save = async () => {
    if (userId !== null && !(await isPerson(userId))) return;
    await repo.save({
      ...row,
      waitMs: Math.round(row.waitMs),
      compileMs: whole(row.compileMs),
      runMs: whole(row.runMs),
    });
  };
  save().catch((err) => console.error('[runs] could not save the times of a run:', err));
}

export function scheduleRunTimesPrune(): () => void {
  const prune = () =>
    repo
      .deleteBefore(new Date(Date.now() - RUNS_KEEP_DAYS * 24 * HOUR_MS))
      .catch((err) => console.error('[runs] could not delete old times:', err));
  void prune();
  const hourly = setInterval(prune, HOUR_MS).unref();
  return () => clearInterval(hourly);
}

function timeOf(avg: number | null, p95: number | null): RunTime | null {
  return avg === null || p95 === null ? null : { avg: Math.round(avg), p95: Math.round(p95) };
}

export async function report(range: ServerRange, now = Date.now()): Promise<AdminRunTimesDTO> {
  const rows = await repo.totals(new Date(now - range * HOUR_MS));
  const of = (kind: repo.RunKind): RunTimesRow[] =>
    rows
      .filter((r) => r.kind === kind)
      .map((r) => ({
        language: r.language,
        count: r.count,
        wait: { avg: Math.round(r.waitAvg), p95: Math.round(r.waitP95) },
        compile: timeOf(r.compileAvg, r.compileP95),
        run: timeOf(r.runAvg, r.runP95),
      }));
  return { range, runs: of('run'), tests: of('tests') };
}
