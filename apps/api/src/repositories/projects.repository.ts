import { prisma } from '../config/db.js';
import type { ProjectLang } from '@cyberstars/shared/projects-ro';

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

// The student's code for a project in `lang` (each language has its own
// tests, so each keeps its own) and when it was saved, or null before their
// first save there
export function findCode(
  userId: number,
  language: string,
  projectSlug: string,
  lang: ProjectLang,
): Promise<{ code: string; updatedAt: Date } | null> {
  return prisma.projectCode.findUnique({
    where: { userId_language_projectSlug_lang: { userId, language, projectSlug, lang } },
    select: { code: true, updatedAt: true },
  });
}

// The languages the student wrote code in for a project, an empty editor
// not counted
export async function findCodeLangs(
  userId: number,
  language: string,
  projectSlug: string,
): Promise<string[]> {
  const rows = await prisma.projectCode.findMany({
    where: { userId, language, projectSlug, NOT: { code: '' } },
    select: { lang: true },
  });
  return rows.map((r) => r.lang);
}

// Who sent a save: the tab and the save's number in it
export interface CodeWriter {
  writer: string;
  seq: number;
}

// A save replaces the project's code, unless the same tab saved a newer one
// already: a save sent as the page closes can overtake one still on its way.
// Answers when the code the account holds now was saved.
export async function saveCode(
  userId: number,
  language: string,
  projectSlug: string,
  lang: ProjectLang,
  code: string,
  { writer, seq }: CodeWriter,
): Promise<Date> {
  const rows = await prisma.$queryRaw<{ updated_at: Date }[]>`
    INSERT INTO project_codes (user_id, language, project_slug, lang, code, writer, seq, updated_at)
    VALUES (${userId}, ${language}, ${projectSlug}, ${lang}, ${code}, ${writer}, ${seq}, NOW())
    ON CONFLICT (user_id, language, project_slug, lang) DO UPDATE
      SET code = EXCLUDED.code, writer = EXCLUDED.writer, seq = EXCLUDED.seq, updated_at = NOW()
      WHERE project_codes.writer IS DISTINCT FROM EXCLUDED.writer
        OR project_codes.seq < EXCLUDED.seq
    RETURNING updated_at`;
  if (rows[0]) return rows[0].updated_at;
  // Dropped for a newer save of the same tab, which the account holds
  const row = await prisma.projectCode.findUniqueOrThrow({
    where: { userId_language_projectSlug_lang: { userId, language, projectSlug, lang } },
    select: { updatedAt: true },
  });
  return row.updatedAt;
}

// What the student's terminal held for a Linux project in `lang` (each
// language starts from its own files, so each keeps its own), or null before
// their first command there
export function findTerminal(
  userId: number,
  projectSlug: string,
  lang: ProjectLang,
): Promise<{ files: Uint8Array; cwd: string; history: string[] } | null> {
  return prisma.projectTerminal.findUnique({
    where: { userId_projectSlug_lang: { userId, projectSlug, lang } },
    select: { files: true, cwd: true, history: true },
  });
}

// The languages the student's terminal kept files in for a Linux project
export async function findTerminalLangs(userId: number, projectSlug: string): Promise<string[]> {
  const rows = await prisma.projectTerminal.findMany({
    where: { userId, projectSlug },
    select: { lang: true },
  });
  return rows.map((r) => r.lang);
}

export async function saveTerminal(
  userId: number,
  projectSlug: string,
  lang: ProjectLang,
  state: { files: Uint8Array<ArrayBuffer>; cwd: string; history: string[] },
): Promise<void> {
  await prisma.projectTerminal.upsert({
    where: { userId_projectSlug_lang: { userId, projectSlug, lang } },
    create: { userId, projectSlug, lang, ...state },
    update: state,
  });
}

// Reset: the project starts over from its own files in `lang`, the other
// language's kept files left as they are
export async function deleteTerminal(
  userId: number,
  projectSlug: string,
  lang: ProjectLang,
): Promise<void> {
  await prisma.projectTerminal.deleteMany({ where: { userId, projectSlug, lang } });
}
