import fs from 'fs';
import path from 'path';
import { PROJECTS_DIR } from '@cyberstars/content/paths';
import { findProject } from '@cyberstars/shared/projects';
import type { ProjectLang } from '@cyberstars/shared/projects-ro';

// A code project's reference solution in `lang` (the language the page shows
// the project in), the program in its -solution.md; null for a Linux project
// or one without it. It stays on the server: the judge (lesson-tests.service)
// and the demo (ws-run.ts) run it, and neither sends its code anywhere.
export function projectSolution(language: string, slug: string, lang: ProjectLang): string | null {
  const project = findProject(language, slug);
  if (!project || project.language === 'linux') return null;
  const file = path.join(PROJECTS_DIR, language, lang === 'ro' ? 'ro' : '', `${slug}-solution.md`);
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, 'utf8').match(/```[\w-]*\n([\s\S]*?)```/)?.[1] ?? null;
}

// The example a code project's demo pastes: the input of its first visible test in
// `lang`, which the student sees anyway when that test fails. Null for a
// Linux project or one without such a test.
export function projectExampleInput(
  language: string,
  slug: string,
  lang: ProjectLang,
): string | null {
  const project = findProject(language, slug);
  if (!project || project.language === 'linux') return null;
  const file = path.join(PROJECTS_DIR, language, lang === 'ro' ? 'ro' : '', `${slug}-tests.json`);
  if (!fs.existsSync(file)) return null;
  const spec = JSON.parse(fs.readFileSync(file, 'utf8')) as {
    cases?: { visible?: boolean; stdin?: string }[];
  };
  return spec.cases?.find((c) => c.visible && typeof c.stdin === 'string')?.stdin ?? null;
}
