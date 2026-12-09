import { AppError } from '@cyberstars-framework/server-kit/errors';
import {
  findProject,
  type ProjectCheckDTO,
  type ProjectCompletionDTO,
  type ProjectLanguage,
} from '@cyberstars/shared/projects';
import { projectLang, type ProjectLang } from '@cyberstars/shared/projects-ro';
import * as projectsRepo from '../repositories/projects.repository.js';

// The ticks of steps still in the catalog: a step taken out of a project
// leaves its rows behind, which nobody sees
export async function listChecks(userId: number): Promise<ProjectCheckDTO[]> {
  const rows = await projectsRepo.listChecks(userId);
  return rows
    .filter((row) =>
      findProject(row.language, row.projectSlug)?.steps.some((s) => s.id === row.stepId),
    )
    .map((row) => ({
      language: row.language as ProjectLanguage,
      slug: row.projectSlug,
      stepId: row.stepId,
    }));
}

// Only a step of a project in the catalog can be ticked
export async function setCheck(
  userId: number,
  language: string,
  slug: string,
  stepId: string,
  checked: boolean,
): Promise<void> {
  const project = findProject(language, slug);
  if (!project) throw new AppError(404, 'Project not found');
  if (!project.steps.some((s) => s.id === stepId)) throw new AppError(404, 'Step not found');
  if (checked) await projectsRepo.check(userId, language, slug, stepId);
  else await projectsRepo.uncheck(userId, language, slug, stepId);
}

// The projects the student finished that are still in the catalog
export async function listCompletions(userId: number): Promise<ProjectCompletionDTO[]> {
  const rows = await projectsRepo.listCompletions(userId);
  return rows
    .filter((row) => findProject(row.language, row.projectSlug))
    .map((row) => ({
      language: row.language as ProjectLanguage,
      slug: row.projectSlug,
      completedAt: row.completedAt.toISOString(),
    }));
}

// Only the judge's passing verdict calls this, for a signed-in student, so a
// project can't be finished by ticking its steps
export async function complete(userId: number, language: string, slug: string): Promise<void> {
  if (!findProject(language, slug)) throw new AppError(404, 'Project not found');
  await projectsRepo.complete(userId, language, slug);
}

// Only a project in Python, C or Java has code to keep: a Linux project's work
// lives in its terminal. Answers the language its code is kept in for the
// page's `lang`: the one the project is shown in (`projectLang`)
function codeProject(language: string, slug: string, lang: string | undefined): ProjectLang {
  const project = findProject(language, slug);
  if (!project) throw new AppError(404, 'Project not found');
  if (project.language === 'linux') throw new AppError(400, 'This project has no code to save');
  return projectLang(project, lang);
}

// The languages the student has work kept in for a project: its code, or for
// a Linux project its terminal's files. A project started in one language
// opens in it while the other has nothing yet.
export async function workLangs(
  userId: number,
  language: string,
  slug: string,
): Promise<ProjectLang[]> {
  const project = findProject(language, slug);
  if (!project) throw new AppError(404, 'Project not found');
  const langs =
    project.language === 'linux'
      ? await projectsRepo.findTerminalLangs(userId, slug)
      : await projectsRepo.findCodeLangs(userId, language, slug);
  return (['en', 'ro'] as const).filter((l) => langs.includes(l));
}

// The student's code for the project in the page's `lang` and when it was
// saved, or null before their first save there
export async function getCode(
  userId: number,
  language: string,
  slug: string,
  lang: string | undefined,
): Promise<{ code: string; updatedAt: Date } | null> {
  return projectsRepo.findCode(userId, language, slug, codeProject(language, slug, lang));
}

export async function saveCode(
  userId: number,
  language: string,
  slug: string,
  lang: string | undefined,
  code: string,
  writer: projectsRepo.CodeWriter,
): Promise<Date> {
  const kept = codeProject(language, slug, lang);
  return projectsRepo.saveCode(userId, language, slug, kept, code, writer);
}
