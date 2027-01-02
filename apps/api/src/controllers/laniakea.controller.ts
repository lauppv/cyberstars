import type { Request, Response, NextFunction } from 'express';
import type { QuizReply } from '@cyberstars/shared/laniakea';
import * as laniakeaService from '../services/laniakea.service.js';
import * as recapsService from '../services/laniakea-recaps.service.js';
import * as recapTestService from '../services/laniakea-recap-test.service.js';

// The ways of asking a page knew before it began to name them.
const FIRST_FORMS = ['choose', 'type', 'click-line'];

export async function getState(req: Request, res: Response, next: NextFunction) {
  try {
    res.json(await laniakeaService.getState(req.user!.id));
  } catch (err) {
    next(err);
  }
}

// The game page opened: reads the recap notification.
export async function markSeen(req: Request, res: Response, next: NextFunction) {
  try {
    await recapsService.markSeen(req.user!.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function startQuiz(req: Request, res: Response, next: NextFunction) {
  try {
    const lang = req.body.lang === 'ro' ? 'ro' : 'en';
    const forms: string[] = req.body.forms ?? FIRST_FORMS;
    const slug = req.params.slug as string;
    res.json(await laniakeaService.startQuiz(req.user!.id, slug, lang, new Date(), forms));
  } catch (err) {
    next(err);
  }
}

export async function answerQuiz(req: Request, res: Response, next: NextFunction) {
  try {
    const { index, reply, choice } = req.body as {
      index: number;
      reply?: QuizReply;
      choice?: number;
    };
    res.json(
      await laniakeaService.answerQuiz(
        req.user!.id,
        req.params.slug as string,
        index,
        (reply ?? choice)!,
      ),
    );
  } catch (err) {
    next(err);
  }
}

export async function startRecap(req: Request, res: Response, next: NextFunction) {
  try {
    const { lang, slug, forms } = req.body as {
      lang?: 'en' | 'ro';
      slug?: string;
      forms?: string[];
    };
    res.json(
      await recapTestService.startRecap(
        req.user!.id,
        lang ?? 'en',
        slug ?? null,
        new Date(),
        forms ?? FIRST_FORMS,
      ),
    );
  } catch (err) {
    next(err);
  }
}

export async function answerRecap(req: Request, res: Response, next: NextFunction) {
  try {
    const { key, index, reply } = req.body as { key: string; index: number; reply: QuizReply };
    res.json(await recapTestService.answerRecap(req.user!.id, key, index, reply));
  } catch (err) {
    next(err);
  }
}
