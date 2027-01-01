import type { Request, Response, NextFunction } from 'express';
import * as projectsService from '../services/projects.service.js';
import { runProjectTests } from '../services/lesson-tests.service.js';
import { resolveOwnerKey } from './tests.controller.js';
import { guestIpOf } from './terminal.controller.js';
import { requestSignal, requestWaitKey } from './runs.controller.js';
import { noteRun } from '../services/run-times.service.js';
import { timeLines } from '../services/run-waits.js';

// Finishing is server-authoritative, as for a lesson: only a passing verdict
// marks a project done, and only for a signed-in student. A storage failure
// doesn't cost the student the verdict; their next pass writes it.
export async function completeIfPassed(
  req: Request,
  passed: boolean,
  language: string,
  slug: string,
): Promise<void> {
  if (!passed || !req.user?.id) return;
  try {
    await projectsService.complete(req.user.id, language, slug);
  } catch (err) {
    console.error(`[projects] failed to save ${language}/${slug} for user ${req.user.id}:`, err);
  }
}

export async function listChecks(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await projectsService.listChecks(req.user!.id));
  } catch (err) {
    next(err);
  }
}

export async function setCheck(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { language, slug, stepId } = req.params as Record<string, string>;
    await projectsService.setCheck(req.user!.id, language, slug, stepId, req.body.checked);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function listCompletions(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    res.json(await projectsService.listCompletions(req.user!.id));
  } catch (err) {
    next(err);
  }
}

export async function workLangs(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { language, slug } = req.params as Record<string, string>;
    res.json({ langs: await projectsService.workLangs(req.user!.id, language, slug) });
  } catch (err) {
    next(err);
  }
}

export async function getCode(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { language, slug } = req.params as Record<string, string>;
    const lang = typeof req.query.lang === 'string' ? req.query.lang : undefined;
    const saved = await projectsService.getCode(req.user!.id, language, slug, lang);
    res.json({ code: saved?.code ?? null, updatedAt: saved?.updatedAt.toISOString() ?? null });
  } catch (err) {
    next(err);
  }
}

export async function saveCode(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { language, slug } = req.params as Record<string, string>;
    const { code, writer, seq, lang } = req.body;
    const updatedAt = await projectsService.saveCode(req.user!.id, language, slug, lang, code, {
      writer,
      seq,
    });
    // When the code the account holds was saved, so the page knows later
    // whether it changed elsewhere
    res.json({ updatedAt: updatedAt.toISOString() });
  } catch (err) {
    next(err);
  }
}

export async function runTests(req: Request, res: Response, next: NextFunction): Promise<void> {
  const signal = requestSignal(res);
  try {
    const { language, slug } = req.params as Record<string, string>;
    const { result, waitMs, totalMs } = await timeLines(() =>
      runProjectTests(
        resolveOwnerKey(req)!,
        language,
        slug,
        req.body.code,
        guestIpOf(req),
        requestWaitKey(req),
        req.body.lang,
        signal,
      ),
    );
    noteRun(
      { userId: req.user?.id ?? null },
      { kind: 'tests', language, waitMs, compileMs: null, runMs: totalMs - waitMs },
    );
    await completeIfPassed(req, result.status === 'passed', language, slug);
    res.json(result);
  } catch (err) {
    // Nobody is left to answer
    if (signal.aborted) return;
    next(err);
  }
}
