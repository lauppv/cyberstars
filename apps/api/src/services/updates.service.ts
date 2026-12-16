import type { Update } from '@prisma/client';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import {
  UPDATE_DAYS,
  type AdminUpdateDTO,
  type UpdateColor,
  type UpdateDTO,
  type UpdateIcon,
  type UpdateInput,
} from '@cyberstars/shared/updates';
import * as repo from '../repositories/updates.repository.js';
import { today } from './visits.service.js';

// Updates are rare, so the admin page lists the last 50, unpaged
const ADMIN_LIST = 50;
const DAY_MS = 24 * 60 * 60 * 1000;

// A day is Romania's, kept as that date at midnight UTC
const asDate = (day: string) => new Date(`${day}T00:00:00Z`);

// The first day an update can have and still show today
function firstShown(now: Date): Date {
  return new Date(asDate(today(now)).getTime() - (UPDATE_DAYS - 1) * DAY_MS);
}

function toDTO(row: Update): UpdateDTO {
  return {
    id: row.id,
    day: row.day.toISOString().slice(0, 10),
    // Only what updateSchema lets in is ever stored
    icon: row.icon as UpdateIcon,
    color: row.color as UpdateColor,
    title: { en: row.titleEn, ro: row.titleRo },
    text: { en: row.textEn, ro: row.textRo },
  };
}

function toRow({ day, icon, color, title, text }: UpdateInput) {
  return {
    day: asDate(day),
    icon,
    color,
    titleEn: title.en,
    titleRo: title.ro,
    textEn: text.en,
    textRo: text.ro,
  };
}

// What the dashboard shows today, newest first
export async function listLive(now = new Date()): Promise<UpdateDTO[]> {
  return (await repo.listBetween(firstShown(now), asDate(today(now)))).map(toDTO);
}

export async function listForAdmin(now = new Date()): Promise<AdminUpdateDTO[]> {
  const from = firstShown(now);
  const to = asDate(today(now));
  return (await repo.listLatest(ADMIN_LIST)).map((row) => ({
    ...toDTO(row),
    status: row.day > to ? 'scheduled' : row.day >= from ? 'live' : 'over',
  }));
}

export function create(input: UpdateInput): Promise<void> {
  return repo.create(toRow(input));
}

export async function change(id: number, input: UpdateInput): Promise<void> {
  if (!(await repo.change(id, toRow(input)))) throw new AppError(404, 'Update not found');
}

export async function remove(id: number): Promise<void> {
  if (!(await repo.remove(id))) throw new AppError(404, 'Update not found');
}
