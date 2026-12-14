// Runs the embedded judge's runner, bundled as the sandbox gets it, on the
// host's Node against sketches built by the real image (the committed hex
// files of embedded-sim's tests), and reads what it prints the way the server
// does. The service's tests mock the sandbox away; this covers the runner.
import { spawnSync } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import type { Report } from '@cyberstars/embedded-sim/simulation';
import { embeddedRunnerSource } from './embedded-runner.js';

const SKETCHES = path.join(import.meta.dirname, '../../../../packages/embedded-sim/test/sketches');
const hex = (name: string) => fs.readFileSync(path.join(SKETCHES, `${name}.hex`), 'utf8');

let dir: string;
beforeAll(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'embedded-runner-'));
  fs.writeFileSync(path.join(dir, 'runner.cjs'), embeddedRunnerSource());
});
afterAll(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});

// The runner's lines: its header, then a case's for each answer it gets
function run(program: string, scenarios: object[], answers: string[]): object[] {
  const payload = path.join(dir, 'payload.json');
  fs.writeFileSync(
    payload,
    JSON.stringify({ hex: program, cases: scenarios.map((s) => parseScenario(s)) }),
  );
  const result = spawnSync('node', [path.join(dir, 'runner.cjs'), payload], {
    input: answers.map((a) => `${a}\n`).join(''),
    encoding: 'utf8',
    timeout: 60_000,
  });
  expect(result.status).toBe(0);
  return result.stdout
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line) as object);
}

describe('the embedded runner', () => {
  it('reports each case in turn, and stops when told', () => {
    const scenario = { seconds: 1, devices: ['motors', 'led'] };
    const lines = run(hex('drive'), [scenario, scenario, scenario], ['next', 'stop']);
    expect(lines[0]).toEqual({ ready: true });
    expect(lines).toHaveLength(3);
    const { report } = lines[1] as { report: Report };
    expect(report.pins.some((p) => p.pin === 13)).toBe(true);
    expect(report.rover.distance).toBeGreaterThan(0.3);
  });

  it('keeps whatever the sketch prints inside its report, as data', () => {
    const lines = run(hex('spoof'), [{ seconds: 0.2 }], ['next']);
    expect(lines).toHaveLength(2);
    expect(lines[0]).toEqual({ ready: true });
    const { report } = lines[1] as { report: Report };
    expect(report.serial).toContain('{"ready":true}\n{"report"');
    expect(report.serial).toContain('"passed"');
  });

  it('ends a sketch stuck in a loop at the scenario’s end', () => {
    const lines = run(hex('stuck'), [{ seconds: 2 }], ['next']);
    const { report } = lines[1] as { report: Report };
    // The first instruction to reach the end, which may take a cycle past it
    expect(report.cycles - 2 * report.clockHz).toBeLessThan(5);
    expect(report.cycles).toBeGreaterThanOrEqual(2 * report.clockHz);
    expect(report.pins).toEqual([]);
    expect(report.serial).toBe('');
  });

  it('says so in its header when the hex does not read', () => {
    const lines = run(':00000001FE\n', [{ seconds: 1 }], ['next']);
    expect(lines).toEqual([{ error: expect.stringContaining('checksum') }]);
  });
});
