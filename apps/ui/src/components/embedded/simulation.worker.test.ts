// @vitest-environment node
import { readFileSync } from 'node:fs';
import { afterAll, beforeAll, describe, it, expect, vi } from 'vitest';
import type { Frame } from '@cyberstars/embedded-sim/live';
import { parseScenario } from '@cyberstars/embedded-sim/scenario';
import type { FromWorker, ToWorker } from './liveRun';

const hex = readFileSync(
  new URL('../../../../../packages/embedded-sim/test/sketches/drive.hex', import.meta.url),
  'utf8',
);

// The worker's global, as the module sees it
const posted: FromWorker[] = [];
const scope = {
  postMessage: (message: FromWorker) => posted.push(message),
  onmessage: null as ((event: { data: ToWorker }) => void) | null,
};
const send = (data: ToWorker) => scope.onmessage!({ data });
const frames = () =>
  posted
    .filter((m): m is { type: 'frame'; frame: Frame } => m.type === 'frame')
    .map((m) => m.frame);

beforeAll(async () => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
  vi.stubGlobal('self', scope);
  await import('./simulation.worker');
});
afterAll(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the simulation worker', () => {
  it('plays the run in frames as time passes, holds it while paused, and stops at its end', () => {
    send({ type: 'start', hex, scenario: parseScenario({ seconds: 0.2, devices: ['motors'] }) });
    expect(frames()).toHaveLength(1);
    expect(frames()[0].seconds).toBe(0);

    vi.advanceTimersByTime(160);
    const played = frames().at(-1)!.seconds;
    expect(played).toBeGreaterThan(0.1);
    expect(played).toBeLessThanOrEqual(0.17);

    send({ type: 'pause' });
    const count = posted.length;
    vi.advanceTimersByTime(1000);
    expect(posted).toHaveLength(count);

    // The time away doesn't count
    send({ type: 'resume' });
    vi.advanceTimersByTime(16);
    expect(frames().at(-1)!.seconds).toBeLessThan(played + 0.05);

    vi.advanceTimersByTime(1000);
    const last = frames().at(-1)!;
    expect(last.done).toBe(true);
    const total = posted.length;
    vi.advanceTimersByTime(1000);
    expect(posted).toHaveLength(total);
  });

  it('presses the button when the page says', () => {
    const presses = readFileSync(
      new URL('../../../../../packages/embedded-sim/test/sketches/presses.hex', import.meta.url),
      'utf8',
    );
    send({
      type: 'start',
      hex: presses,
      scenario: parseScenario({ seconds: 1, devices: ['button'], bounce: false }),
    });
    vi.advanceTimersByTime(48);
    send({ type: 'press', down: true });
    vi.advanceTimersByTime(48);
    const last = frames().at(-1)!;
    expect(last.pressed).toBe(true);
    expect(last.levels[12]).toBe(0);
    expect(
      frames()
        .map((f) => f.serial)
        .join(''),
    ).toContain('1');
  });

  it('says so when the hex is not one', () => {
    send({ type: 'start', hex: 'not a hex', scenario: parseScenario({ seconds: 1 }) });
    expect(posted.at(-1)).toMatchObject({ type: 'error' });
  });
});
