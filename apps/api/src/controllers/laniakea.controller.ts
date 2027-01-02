import type { Request, Response, NextFunction } from 'express';
import type { QuizReply } from '@cyberstars/shared/laniakea';
import * as laniakeaService from '../services/laniakea.service.js';
import * as recapsService from '../services/laniakea-recaps.service.js';
import * as recapTestService from '../services/laniakea-recap-test.service.js';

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
    res.json(await laniakeaService.startQuiz(req.user!.id, req.params.slug as string, lang));
  } catch (err) {
    next(err);
  }
}

export async function answerQuiz(req: Request, res: Response, next: NextFunction) {
  try {
    const { index, reply, choice } = req.body as {
      index: number;
      reply?: number | string;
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
    const { lang, slug } = req.body as { lang?: 'en' | 'ro'; slug?: string };
    res.json(await recapTestService.startRecap(req.user!.id, lang ?? 'en', slug ?? null));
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
