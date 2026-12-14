// The embedded judge's runner (#752), run in the embedded sandbox
// (cyberstars-embedded-sandbox, whose Node is for it) as `node
// /work/_runner.cjs /work/_payload.json`, bundled with the simulation package
// into one file by embedded-runner.ts. It runs the student's built sketch
// through each case's scenario with no screen and prints what the run did. It
// never decides a verdict: the server holds the checks, so no expected value
// enters the sandbox.
//
// Protocol, as the other runners: a header line ({ ready: true }, or
// { error } when the hex doesn't read), then one JSON line per case,
// { report, ms }, after which it waits for "next" or "stop" on stdin. Whatever
// the sketch prints over serial is a string inside `report`, so it can never
// pass for a line of the runner's.

import fs from 'node:fs';
import readline from 'node:readline';
import { parseHex } from '@cyberstars/embedded-sim/hex';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { simulate } from '@cyberstars/embedded-sim/simulation';

interface Payload {
  hex: string;
  /** Each case's scenario, already read by parseScenario on the server */
  cases: Scenario[];
}

const print = (message: object) => process.stdout.write(`${JSON.stringify(message)}\n`);

async function main(): Promise<void> {
  const payload = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) as Payload;
  let program: Uint16Array;
  try {
    program = parseHex(payload.hex);
  } catch (err) {
    print({ error: err instanceof Error ? err.message : 'the hex did not read' });
    return;
  }
  print({ ready: true });
  const answers = readline.createInterface({ input: process.stdin })[Symbol.asyncIterator]();
  for (const scenario of payload.cases) {
    const started = performance.now();
    const report = simulate(program, scenario);
    print({ report, ms: Math.round(performance.now() - started) });
    const answer = await answers.next();
    if (answer.done || answer.value.trim() !== 'next') return;
  }
}

void main().then(() => process.exit(0));
