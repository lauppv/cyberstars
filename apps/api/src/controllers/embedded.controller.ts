import type { Request, Response, NextFunction } from 'express';
import { buildSketch } from '../services/embedded-build.js';
import { resolveOwnerKey } from './tests.controller.js';
import { guestIpOf } from './terminal.controller.js';
import { requestWaitKey } from './runs.controller.js';
import { noteRun } from '../services/run-times.service.js';
import { EMBEDDED_LANGUAGE } from '../runtimes/registry.js';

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
        // The sketch runs in the browser, so a build has no run time
        (times) =>
          noteRun(
            { userId: req.user?.id ?? null },
            { kind: 'run', language: EMBEDDED_LANGUAGE, ...times, runMs: null },
          ),
      ),
    );
  } catch (err) {
    next(err);
  }
}
