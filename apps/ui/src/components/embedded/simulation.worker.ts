// An embedded lesson's run, off the page's main thread (#753). The emulator
// takes about a quarter of a laptop's core to keep up with real time (4 ms of
// every 16 ms frame, measured on 2026-12-14), and more on a phone, so on the
// main thread typing and scrolling would stutter while the rover drives. Here
// it plays a frame of the run every 16 ms and sends it to the page; it runs
// as far as 10 ms of work a frame lets it, so a slow device gets slow motion.

import { LiveRun } from '@cyberstars/embedded-sim/live';
import type { FromWorker, ToWorker } from './liveRun';

const TICK_MS = 16;
const BUDGET_MS = 10;

const scope = self as unknown as {
  postMessage(message: FromWorker): void;
  onmessage: ((event: MessageEvent<ToWorker>) => void) | null;
};

let run: LiveRun | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let last = 0;

function tick(): void {
  if (!run) return;
  const now = performance.now();
  const frame = run.play(now - last, BUDGET_MS, () => performance.now());
  last = now;
  scope.postMessage({ type: 'frame', frame });
  timer = frame.done ? undefined : setTimeout(tick, TICK_MS);
}

scope.onmessage = ({ data }) => {
  if (data.type === 'start') {
    try {
      run = new LiveRun(data.hex, data.scenario);
    } catch (err) {
      scope.postMessage({ type: 'error', message: (err as Error).message });
      return;
    }
    scope.postMessage({ type: 'frame', frame: run.frame() });
    last = performance.now();
    timer = setTimeout(tick, TICK_MS);
  } else if (data.type === 'pause') {
    clearTimeout(timer);
    timer = undefined;
  } else if (data.type === 'press') {
    run?.press(data.down);
  } else if (data.type === 'send') {
    run?.send(data.text);
  } else if (data.type === 'resume' && run && !run.done && timer === undefined) {
    // The time away doesn't count: the run goes on from where it stopped
    last = performance.now();
    timer = setTimeout(tick, TICK_MS);
  }
};
