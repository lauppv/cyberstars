import type { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { ipKeyGenerator } from 'express-rate-limit';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { destroySchema } from '../schemas/terminal.schema.js';
import * as sessionService from '../services/terminal-session.service.js';
import { runProjectTerminalTests, runTerminalTests } from '../services/terminal-tests.service.js';
import { completeIfPassed } from './projects.controller.js';
import * as progressService from '../services/progress.service.js';
import { requestWaitKey } from './runs.controller.js';
import { guestKey } from '../services/guest-id.js';
import { courseFeature } from '@cyberstars/shared/constants';
import { canAccessFeature, PREVIEW_FEATURES } from '@cyberstars/shared/features';
import * as userRepo from '../repositories/user.repository.js';
import { config } from '../config/index.js';

// Keyed like runs and Run Tests: a guest's id is a cookie they can set by hand,
// so it gets its own `guest:` space and can never be read as a student's key
export function resolveOwnerKey(req: Request): string | null {
  if (req.user?.id) return `user:${req.user.id}`;
  return guestKey(req.cookies?.guestId);
}

// A guest's network, which their sandboxes count against (guest-sandboxes.ts),
// keyed like the per-IP rate limits: an IPv6 address counts as its /56 block.
export function guestIpOf(req: Request): string | undefined {
  return req.user ? undefined : ipKeyGenerator(req.ip ?? '');
}

// A closed course's lessons (isClosedCourse) start a sandbox only for whoever
// may open its card: on production the admins and the founder. Anyone else
// gets the "not found" a lesson that doesn't exist gets, as a gated feature's
// routes do. The role is read only when the gate needs it.
async function mayOpenCourse(req: Request, courseKey: string): Promise<boolean> {
  const feature = courseFeature(courseKey);
  if (!feature || !PREVIEW_FEATURES[feature] || !config.isProduction) return true;
  const role = req.user ? await userRepo.getRole(req.user.id) : undefined;
  return canAccessFeature(feature, role, config.isProduction);
}

export async function createSession(req: Request, res: Response, next: NextFunction) {
  try {
    const owner = resolveOwnerKey(req)!;
    const { project, fresh, courseKey, lessonSlug, lang, playground } = req.body;
    if (!project && !(await mayOpenCourse(req, courseKey))) {
      throw new AppError(404, 'Lesson not found');
    }
    const session = project
      ? await sessionService.createProjectSession(
          project,
          owner,
          guestIpOf(req),
          req.user?.id ? { userId: req.user.id, fresh } : undefined,
          lang,
        )
      : playground
        ? await sessionService.createPlaygroundSession(
            courseKey,
            lessonSlug,
            playground,
            owner,
            guestIpOf(req),
          )
        : await sessionService.createSession(courseKey, lessonSlug, owner, lang, guestIpOf(req));
    res.json(session);
  } catch (err) {
    next(err);
  }
}

export async function exec(req: Request, res: Response, next: NextFunction) {
  try {
    const { sessionId, command } = req.body;
    const result = await sessionService.execCommand(
      sessionId,
      command,
      resolveOwnerKey(req)!,
      requestWaitKey(req),
    );
    res.json(result);
  } catch (err) {
    if (err instanceof Error && err.message === 'Session not found') {
      next(new AppError(404, 'Session not found'));
    } else {
      next(err);
    }
  }
}

export async function checkTests(req: Request, res: Response, next: NextFunction) {
  try {
    // The lesson is judged in its session's language, whatever `lang` says
    const { sessionId, courseKey, lessonSlug } = req.body;
    const result = await runTerminalTests(resolveOwnerKey(req)!, sessionId, courseKey, lessonSlug);
    // Server-authoritative completion: only a judge-confirmed pass marks the
    // lesson complete, and only for a logged-in user (guests have no progress).
    if (result.status === 'passed' && req.user?.id) {
      try {
        await progressService.markComplete(req.user.id, courseKey, lessonSlug);
      } catch (err) {
        console.error(
          `[terminal-tests] failed to persist completion for user ${req.user.id} on ${courseKey}/${lessonSlug}:`,
          err,
        );
      }
    }
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function checkProject(req: Request, res: Response, next: NextFunction) {
  try {
    const { sessionId, project } = req.body;
    const result = await runProjectTerminalTests(resolveOwnerKey(req)!, sessionId, project);
    await completeIfPassed(req, result.status === 'passed', 'linux', project);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// The file panel (#700): open a file of the session's home folder, and save it
export async function readFile(req: Request, res: Response, next: NextFunction) {
  try {
    const { sessionId, path } = req.body;
    res.json(await sessionService.readSessionFile(sessionId, resolveOwnerKey(req)!, path));
  } catch (err) {
    next(err);
  }
}

export async function saveFile(req: Request, res: Response, next: NextFunction) {
  try {
    const { sessionId, path, content, expected } = req.body;
    res.json(
      await sessionService.saveSessionFile(
        sessionId,
        resolveOwnerKey(req)!,
        path,
        content,
        expected,
      ),
    );
  } catch (err) {
    next(err);
  }
}

// Keeps the session alive while its file panel's editor is in use
export function touch(req: Request, res: Response, next: NextFunction) {
  try {
    const { sessionId } = destroySchema.parse({ sessionId: req.params.sessionId });
    sessionService.touchSession(sessionId, resolveOwnerKey(req)!);
    res.status(204).end();
  } catch (err) {
    if (err instanceof ZodError) {
      next(new AppError(400, 'Invalid session ID'));
    } else {
      next(err);
    }
  }
}

export async function destroy(req: Request, res: Response, next: NextFunction) {
  try {
    const { sessionId } = destroySchema.parse({ sessionId: req.params.sessionId });
    await sessionService.destroySession(sessionId, resolveOwnerKey(req)!);
    res.json({ ok: true });
  } catch (err) {
    if (err instanceof ZodError) {
      next(new AppError(400, 'Invalid session ID'));
    } else {
      next(err);
    }
  }
}
