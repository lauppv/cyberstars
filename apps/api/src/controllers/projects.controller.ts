import type { Request, Response, NextFunction } from 'express';
import * as projectsService from '../services/projects.service.js';
import { runProjectTests } from '../services/lesson-tests.service.js';
import { resolveOwnerKey } from './tests.controller.js';
import { guestIpOf } from './terminal.controller.js';
import { requestWaitKey } from './runs.controller.js';
import { projectExampleInput } from '../services/project-files.js';
import { findProject } from '@cyberstars/shared/projects';
import { projectLang } from '@cyberstars/shared/projects-ro';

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
  try {
    const { language, slug } = req.params as Record<string, string>;
    const result = await runProjectTests(
      resolveOwnerKey(req)!,
      language,
      slug,
      req.body.code,
      guestIpOf(req),
      requestWaitKey(req),
      req.body.lang,
    );
    await completeIfPassed(req, result.status === 'passed', language, slug);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

// The example a code project's demo pastes, in the language its page shows it in
export function demoInput(req: Request, res: Response): void {
  const { language, slug } = req.params as Record<string, string>;
  const project = findProject(language, slug);
  const lang = typeof req.query.lang === 'string' ? req.query.lang : undefined;
  const input = project && projectExampleInput(language, slug, projectLang(project, lang));
  if (!input) {
    res.status(404).json({ error: 'This project has no demo' });
    return;
  }
  res.json({ input });
}
