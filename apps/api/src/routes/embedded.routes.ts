import { Router, type Request, type Response, type NextFunction } from 'express';
import { optionalAuth } from '../middleware/auth.js';
import { requireFeatureAccess } from '../middleware/features.js';
import { validateBody } from '@cyberstars-framework/server-kit/validate';
import { buildSketchSchema } from '../schemas/embedded.schema.js';
import { build } from '../controllers/embedded.controller.js';
import { resolveOwnerKey } from '../controllers/tests.controller.js';

function requireOwner(req: Request, res: Response, next: NextFunction): void {
  if (!resolveOwnerKey(req)) {
    res.status(401).json({ error: 'No token provided' });
    return;
  }
  next();
}

const router = Router();

// A build counts as a code run, against the editor's own limits and a
// guest's budget (startCodeRun in ws-run.ts), so no limiter of its own here.
// Closed on production, as its course is, until the course launches
router.post(
  '/build',
  optionalAuth,
  requireFeatureAccess('embeddedCourse'),
  requireOwner,
  validateBody(buildSketchSchema),
  build,
);

export default router;
