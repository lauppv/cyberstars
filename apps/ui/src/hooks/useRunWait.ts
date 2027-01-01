import { useCallback, useEffect, useId, useRef, useSyncExternalStore } from 'react';
import { ApiClientError } from '../services/apiClient';
import { isRunWaiting } from '../services/runsService';

// A run waiting for a free sandbox, one that has its sandbox and is taking a
// while, or one that waited in vain and can be tried again: what the notice
// bottom right shows. Every runner on the page (an editor, Run Tests, the
// terminal) keeps its own entry, so one finishing doesn't hide another still
// waiting.
export type RunWait = { kind: 'waiting' } | { kind: 'slow' } | { kind: 'busy'; retry: () => void };

const waits = new Map<string, RunWait>();
const listeners = new Set<() => void>();
let shown: RunWait | null = null;

function changed(): void {
  const all = [...waits.values()];
  shown = all.find((wait) => wait.kind === 'waiting') ?? all.at(-1) ?? null;
  for (const listener of listeners) listener();
}

export function setRunWait(runner: string, wait: RunWait | null): void {
  if (wait) waits.set(runner, wait);
  else if (!waits.delete(runner)) return;
  changed();
}

// The notice's close: the runs that waited in vain are let go
export function dismissBusy(): void {
  for (const [runner, wait] of waits) if (wait.kind === 'busy') waits.delete(runner);
  changed();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useRunWait(): RunWait | null {
  return useSyncExternalStore(
    subscribe,
    () => shown,
    () => null,
  );
}

// The server's 503s for a line that ran out: the sandbox one and the judge's
export function isBusy(err: unknown): boolean {
  return (
    err instanceof ApiClientError &&
    err.status === 503 &&
    /^The (server|judge) is busy/.test(err.serverMessage)
  );
}

const ASK_EVERY_MS = 1000;

// A Run Tests still without its verdict after this long says so on the notice,
// so the student isn't left looking at a button (`slowAfterMs`)
const SLOW_RUN_MS = 3000;

// Run Tests and terminal commands answer only once they're done, so while one
// hasn't, the page asks the server every second whether it's waiting in a line,
// until it has had its slot. A run turned away by a busy server leaves `retry`
// on the notice. Once `left` says the page it ran on is gone, it asks no more
// and leaves nothing there. With `slowAfterMs`, a run still unanswered after
// that long shows as slow whenever it isn't waiting in a line.
export async function withRunWait<T>(
  runner: string,
  send: (runId: string) => Promise<T>,
  retry: () => void,
  left: () => boolean = () => false,
  slowAfterMs?: number,
): Promise<T> {
  const runId = crypto.randomUUID();
  let done = false;
  let waited = false;
  let inLine = false;
  let slow = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const show = (wait: RunWait | null) => {
    if (!left()) setRunWait(runner, wait);
  };
  const showRunning = () => show(inLine ? { kind: 'waiting' } : slow ? { kind: 'slow' } : null);
  const slowTimer =
    slowAfterMs === undefined
      ? undefined
      : setTimeout(() => {
          slow = true;
          showRunning();
        }, slowAfterMs);
  const ask = async () => {
    if (left()) return;
    try {
      const { waiting } = await isRunWaiting(runId);
      if (done) return;
      inLine = waiting;
      showRunning();
      // Past the lines it doesn't wait again
      if (waited && !waiting) return;
      waited ||= waiting;
    } catch {
      // The next ask may get through
    }
    if (!done) timer = setTimeout(ask, ASK_EVERY_MS);
  };
  show(null);
  timer = setTimeout(ask, ASK_EVERY_MS);
  try {
    const result = await send(runId);
    show(null);
    return result;
  } catch (err) {
    show(isBusy(err) ? { kind: 'busy', retry } : null);
    throw err;
  } finally {
    done = true;
    clearTimeout(timer);
    clearTimeout(slowTimer);
  }
}

// A page's Run Tests: `withRunWait` with its own entry on the notice, which
// says when the run is slow. The entry goes with the page, and a run that
// outlives it shows nothing on the next one.
export function useTestsWait() {
  const runner = useId();
  const left = useRef(false);
  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
      setRunWait(runner, null);
    };
  }, [runner]);
  return useCallback(
    <T>(send: (runId: string) => Promise<T>, retry: () => void): Promise<T> =>
      withRunWait(runner, send, retry, () => left.current, SLOW_RUN_MS),
    [runner],
  );
}
