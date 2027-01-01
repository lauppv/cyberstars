import type { ServerRange } from './server.js';

// A time over the runs that have it, in ms: its average and what 95% of them
// stayed under
export interface RunTime {
  avg: number;
  p95: number;
}

// The runs of one language, or of all of them (`language` null). A time is
// null when no run has it.
export interface RunTimesRow {
  language: string | null;
  count: number;
  wait: RunTime;
  compile: RunTime | null;
  run: RunTime | null;
}

// How long the students' code took over the range, for the admin page: `runs`
// the Run button (an embedded sketch's build too), `tests` Run Tests, whose
// `run` is the time to the verdict. Each holds all languages together first,
// then the most used first; empty when nothing ran.
export interface AdminRunTimesDTO {
  range: ServerRange;
  runs: RunTimesRow[];
  tests: RunTimesRow[];
}
