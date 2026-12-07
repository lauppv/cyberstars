import type { Request, Response, NextFunction } from 'express';
import type { Role } from '@prisma/client';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { isAdmin } from '@cyberstars/shared/auth';
import * as userRepo from '../repositories/user.repository.js';
import * as adminService from '../services/admin.service.js';
import * as notificationsService from '../services/notifications.service.js';
import * as pollsService from '../services/polls.service.js';
import type { AnnouncementSentDTO } from '@cyberstars/shared/admin';
import type { PollSentDTO } from '@cyberstars/shared/polls';

export async function getStats(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    // An admin can force a cache-bypassing recompute via ?fresh=1 (rare, gated).
    const stats = await adminService.getStats(req.query.fresh === '1');
    res.json(stats);
  } catch (err) {
    next(err);
  }
}

export async function sendAnnouncement(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const sent = await notificationsService.announce(req.user!.id, req.body.text);
    const body: AnnouncementSentDTO = { sent };
    res.status(201).json(body);
  } catch (err) {
    next(err);
  }
}

export async function getAnnouncements(
  _req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    res.json(await notificationsService.listAnnouncements());
  } catch (err) {
    next(err);
  }
}

export async function sendPoll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { question, options, other } = req.body;
    const sent = await pollsService.send(req.user!.id, question, options, other);
    const body: PollSentDTO = { sent };
    res.status(201).json(body);
  } catch (err) {
    next(err);
  }
}

export async function getPolls(_req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    res.json(await pollsService.list());
  } catch (err) {
    next(err);
  }
}

export async function updateUserRole(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const actorId = req.user!.id;
    const actorRole = await userRepo.getRole(actorId);
    if (!isAdmin(actorRole)) throw new AppError(403, 'Only admins can change roles');

    const targetId = parseInt(req.params.userId as string);
    if (isNaN(targetId)) throw new AppError(400, 'Invalid user ID');
    if (targetId === actorId) throw new AppError(400, 'You cannot change your own role');

    const role = req.body.role as Role;
    const targetRole = await userRepo.getRole(targetId);

    // The founder is untouchable: no admin (and FOUNDER is never assignable via
    // the API, guarded by the request schema) can alter a founder account.
    if (targetRole === 'FOUNDER') throw new AppError(403, 'The founder cannot be modified');

    // Only the founder may appoint or remove admins. A plain admin is confined to
    // toggling USER <-> MODERATOR on non-admin accounts.
    if (actorRole !== 'FOUNDER' && (role === 'ADMIN' || targetRole === 'ADMIN')) {
      throw new AppError(403, 'Only the founder can manage admins');
    }

    await userRepo.updateRole(targetId, role);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
}
