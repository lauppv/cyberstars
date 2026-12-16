import type { Prisma } from '@prisma/client';
import { prisma } from '../config/db.js';

// Newest day first, and the one written last first within a day
const NEWEST_FIRST = [
  { day: 'desc' },
  { id: 'desc' },
] satisfies Prisma.UpdateOrderByWithRelationInput[];

// The updates whose day is one of these, both ends among them
export function listBetween(from: Date, to: Date) {
  return prisma.update.findMany({
    where: { day: { gte: from, lte: to } },
    orderBy: NEWEST_FIRST,
  });
}

export function listLatest(limit: number) {
  return prisma.update.findMany({ orderBy: NEWEST_FIRST, take: limit });
}

export async function create(data: Prisma.UpdateCreateInput): Promise<void> {
  await prisma.update.create({ data });
}

// False when there is no such update
export async function change(id: number, data: Prisma.UpdateCreateInput): Promise<boolean> {
  const { count } = await prisma.update.updateMany({ where: { id }, data });
  return count > 0;
}

export async function remove(id: number): Promise<boolean> {
  const { count } = await prisma.update.deleteMany({ where: { id } });
  return count > 0;
}
