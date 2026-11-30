import { prisma } from '../config/db.js';

// Every step the student ticked, in every project
export function listChecks(
  userId: number,
): Promise<{ language: string; projectSlug: string; stepId: string }[]> {
  return prisma.projectStepCheck.findMany({
    where: { userId },
    select: { language: true, projectSlug: true, stepId: true },
    orderBy: { checkedAt: 'asc' },
  });
}

// Ticking twice keeps the first tick
export async function check(
  userId: number,
  language: string,
  projectSlug: string,
  stepId: string,
): Promise<void> {
  await prisma.projectStepCheck.upsert({
    where: { userId_language_projectSlug_stepId: { userId, language, projectSlug, stepId } },
    create: { userId, language, projectSlug, stepId },
    update: {},
  });
}

// Unticking a step that wasn't ticked does nothing
export async function uncheck(
  userId: number,
  language: string,
  projectSlug: string,
  stepId: string,
): Promise<void> {
  await prisma.projectStepCheck.deleteMany({ where: { userId, language, projectSlug, stepId } });
}

// Every project the student finished
export function listCompletions(
  userId: number,
): Promise<{ language: string; projectSlug: string; completedAt: Date }[]> {
  return prisma.projectCompletion.findMany({
    where: { userId },
    select: { language: true, projectSlug: true, completedAt: true },
    orderBy: { completedAt: 'asc' },
  });
}

// Passing again keeps the first completion
export async function complete(
  userId: number,
  language: string,
  projectSlug: string,
): Promise<void> {
  await prisma.projectCompletion.upsert({
    where: { userId_language_projectSlug: { userId, language, projectSlug } },
    create: { userId, language, projectSlug },
    update: {},
  });
}

// The student's code for a project, or null before their first save
export async function findCode(
  userId: number,
  language: string,
  projectSlug: string,
): Promise<string | null> {
  const row = await prisma.projectCode.findUnique({
    where: { userId_language_projectSlug: { userId, language, projectSlug } },
    select: { code: true },
  });
  return row?.code ?? null;
}

// Who sent a save: the tab and the save's number in it
export interface CodeWriter {
  writer: string;
  seq: number;
}

// A save replaces the project's code, unless the same tab saved a newer one
// already: a save sent as the page closes can overtake one still on its way
export async function saveCode(
  userId: number,
  language: string,
  projectSlug: string,
  code: string,
  { writer, seq }: CodeWriter,
): Promise<void> {
  await prisma.$executeRaw`
    INSERT INTO project_codes (user_id, language, project_slug, code, writer, seq, updated_at)
    VALUES (${userId}, ${language}, ${projectSlug}, ${code}, ${writer}, ${seq}, NOW())
    ON CONFLICT (user_id, language, project_slug) DO UPDATE
      SET code = EXCLUDED.code, writer = EXCLUDED.writer, seq = EXCLUDED.seq, updated_at = NOW()
      WHERE project_codes.writer IS DISTINCT FROM EXCLUDED.writer
        OR project_codes.seq < EXCLUDED.seq`;
}
