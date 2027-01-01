import { AsyncLocalStorage } from 'node:async_hooks';

// Run Tests and terminal commands answer only once they're done, so a page
// whose request is taking a while asks whether it's waiting in a line (the
// judge's or the sandbox one) rather than running. The page names the request
// with an id of its own, kept per owner so nobody can ask about another's.
const RUN_ID = /^[\w-]{1,64}$/;

const waiting = new Set<string>();

// The key a request waits under, or null when it sent no usable id
export function waitKey(ownerKey: string | null, runId: unknown): string | null {
  if (!ownerKey || typeof runId !== 'string' || !RUN_ID.test(runId)) return null;
  return `${ownerKey}|${runId}`;
}

// How long the work timed by timeLines has waited in lines so far
const lines = new AsyncLocalStorage<{ ms: number }>();

// Does `work` and says how long it took, in ms, and how much of that it waited
// in the lines it joined (inLine), however deep in it they are
export async function timeLines<T>(
  work: () => Promise<T>,
): Promise<{ result: T; waitMs: number; totalMs: number }> {
  const waited = { ms: 0 };
  const since = performance.now();
  const result = await lines.run(waited, work);
  return { result, waitMs: waited.ms, totalMs: performance.now() - since };
}

// Takes a slot with `acquire`, counted as waiting under `key` from the moment
// it joins a line until it gets its slot or gives up
export async function inLine<T>(
  key: string | null,
  acquire: (onWait: () => void) => Promise<T>,
): Promise<T> {
  const since = performance.now();
  try {
    return await acquire(() => {
      if (key) waiting.add(key);
    });
  } finally {
    if (key) waiting.delete(key);
    const waited = lines.getStore();
    if (waited) waited.ms += performance.now() - since;
  }
}

export function isWaiting(key: string | null): boolean {
  return key !== null && waiting.has(key);
}
