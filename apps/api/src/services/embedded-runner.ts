import path from 'path';
import { buildSync } from 'esbuild';

// The embedded judge's runner as the sandbox gets it (#752): one CommonJS
// file with the simulation package and avr8js inside, so the image needs no
// copy of either and the judge always runs the simulation the page runs. Built
// the first time a run needs it, in about a tenth of a second, and kept.

const RUNNER_PATH = path.join(import.meta.dirname, 'lesson-tests.runner.embedded.ts');

let source: string | null = null;

export function embeddedRunnerSource(): string {
  source ??= buildSync({
    entryPoints: [RUNNER_PATH],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    target: 'node24',
    write: false,
    logLevel: 'silent',
  }).outputFiles[0].text;
  return source;
}
