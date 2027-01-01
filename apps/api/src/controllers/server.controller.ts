import type { Request, Response, NextFunction } from 'express';
import { SERVER_RANGES } from '@cyberstars/shared/server';
import * as runTimes from '../services/run-times.service.js';
import * as serverHealth from '../services/server-health.service.js';

// Only the ranges the page offers; anything else is the first
function rangeOf(req: Request) {
  const asked = Number(req.query.range);
  return SERVER_RANGES.find((r) => r === asked) ?? SERVER_RANGES[0];
}

// How the server did over the range (CYB-148). ?fresh=1, the page's Refresh,
// skips the minute's cache.
export async function getServerHealth(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    if (req.query.fresh === '1') serverHealth.clearCache();
    res.json(await serverHealth.report(rangeOf(req)));
  } catch (err) {
    next(err);
  }
}

// How long the students' code took to compile and run over the range
export async function getRunTimes(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await runTimes.report(rangeOf(req)));
  } catch (err) {
    next(err);
  }
}
