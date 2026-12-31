import type { Request, Response } from 'express';
import { isWaiting, waitKey } from '../services/run-waits.js';
import { guestKey } from '../services/guest-id.js';

// Who is asking, the same way on every route that runs code: a request that
// waits and the page asking about it have to agree on it
function ownerOf(req: Request): string | null {
  if (req.user?.id) return `user:${req.user.id}`;
  return guestKey(req.cookies?.guestId);
}

// The key a Run Tests or terminal command waits under, from the id the page sent
export function requestWaitKey(req: Request): string | null {
  return waitKey(ownerOf(req), req.get('X-Run-Id'));
}

// Aborted when the request closes before its answer (the page reloaded or
// left), so a Run Tests nobody waits for ends and the student can run again
export function requestSignal(res: Response): AbortSignal {
  const left = new AbortController();
  if (res.destroyed) left.abort();
  res.on('close', () => {
    if (!res.writableFinished) left.abort();
  });
  return left.signal;
}

export function runWaiting(req: Request, res: Response): void {
  res.json({ waiting: isWaiting(waitKey(ownerOf(req), req.params.runId)) });
}
