import { useEffect, useLayoutEffect, useRef } from 'react';
import { useUserSocketReopen } from '../context/UserSocketContext';
import { ApiClientError } from '../services/apiClient';

// Between two tries: twice as long after each failure, up to the last
const FIRST_RETRY_MS = 3_000;
const LAST_RETRY_MS = 60_000;

// A refusal the same request would only get again, unlike a server that is
// down, unreachable or asks to slow down
function isRefusal(err: unknown): boolean {
  return (
    err instanceof ApiClientError &&
    err.status >= 400 &&
    err.status < 500 &&
    err.status !== 408 &&
    err.status !== 429
  );
}

// Reads again, each time the shared socket is back after a drop, what may have
// been pushed meanwhile, and keeps trying while the read fails. `current` says
// false once the component is gone or a newer drop started a read of its own,
// whose answer is the one to take.
export function useCatchUp(read: (current: () => boolean) => Promise<void>): void {
  const readRef = useRef(read);
  // Before the page paints: an effect runs a moment after, and a socket back in
  // between would read with what the last render knew
  useLayoutEffect(() => {
    readRef.current = read;
  });
  const reads = useRef(0);
  const retry = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(
    () => () => {
      reads.current++;
      clearTimeout(retry.current);
    },
    [],
  );

  useUserSocketReopen(() => {
    clearTimeout(retry.current);
    const mine = ++reads.current;
    const current = () => mine === reads.current;
    const attempt = (wait: number) => {
      readRef.current(current).catch((err: unknown) => {
        if (!current() || isRefusal(err)) return;
        retry.current = setTimeout(() => attempt(Math.min(wait * 2, LAST_RETRY_MS)), wait);
      });
    };
    attempt(FIRST_RETRY_MS);
  });
}
