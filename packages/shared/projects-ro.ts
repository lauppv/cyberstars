import type { Project } from './projects.js';

// The projects in Romanian: each one's title, summary and step titles, keyed
// `<language>/<slug>`, the steps by their id. Its text, tests and reference
// solution sit in the ro/ folder beside the English ones
// (packages/content/projects/<language>/ro/), and a project without an entry
// here stays English in both languages. Names a programmer uses as they are
// stay in English (commands, keywords, file formats).
// The languages a project can be shown in
export type ProjectLang = 'en' | 'ro';

interface ProjectRo {
  title: string;
  summary: string;
  steps: Record<string, string>;
}

export const PROJECTS_RO: Record<string, ProjectRo> = {};

// The language the project is shown in when the page is in `lang`: Romanian
// once it has its words here (and so, as projects.test.ts checks, its text,
// tests and the rest), else English. Its text, its tests and its reference all
// come from that one language, so what the student reads is what is checked.
export function projectLang(project: Project, lang: string | undefined): ProjectLang {
  return lang === 'ro' && `${project.language}/${project.slug}` in PROJECTS_RO ? 'ro' : 'en';
}

// The project as the page shows it in `lang`: its Romanian title, summary and
// step titles when it has them, else the English ones
export function localizeProject(project: Project, lang: string): Project {
  const ro = lang === 'ro' ? PROJECTS_RO[`${project.language}/${project.slug}`] : undefined;
  if (!ro) return project;
  return {
    ...project,
    title: ro.title,
    summary: ro.summary,
    steps: project.steps.map((step) => ({ ...step, title: ro.steps[step.id] ?? step.title })),
  };
}
