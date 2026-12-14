import type { Request, Response, NextFunction } from 'express';
import { buildSketch } from '../services/embedded-build.js';
import { resolveOwnerKey } from './tests.controller.js';
import { guestIpOf } from './terminal.controller.js';
import { requestWaitKey } from './runs.controller.js';

// POST /api/embedded/build: `{ hex }` for a sketch that built, `{ errors }`
// for one that didn't, both a 200, since a mistake in the sketch is the
// student's to fix and not a failed request
export async function build(req: Request, res: Response, next: NextFunction) {
  try {
    res.json(
      await buildSketch(
        resolveOwnerKey(req)!,
        req.body.code,
        !req.user,
        guestIpOf(req),
        requestWaitKey(req),
      ),
    );
  } catch (err) {
    next(err);
  }
}
