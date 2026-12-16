import type { Request, Response, NextFunction } from 'express';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import * as updatesService from '../services/updates.service.js';

function updateId(req: Request): number {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) throw new AppError(400, 'Invalid update ID');
  return id;
}

export async function getUpdates(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await updatesService.listLive());
  } catch (err) {
    next(err);
  }
}

export async function getAdminUpdates(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    res.json(await updatesService.listForAdmin());
  } catch (err) {
    next(err);
  }
}

export async function createUpdate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await updatesService.create(req.body);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function changeUpdate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await updatesService.change(updateId(req), req.body);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

export async function deleteUpdate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    await updatesService.remove(updateId(req));
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
