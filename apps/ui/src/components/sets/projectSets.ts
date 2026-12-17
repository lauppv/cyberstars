import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  PROJECTS,
  PROJECT_LANGUAGES,
  type Project,
  type ProjectCheckDTO,
  type ProjectCompletionDTO,
} from '@cyberstars/shared/projects';
import { localizeProject } from '@cyberstars/shared/projects-ro';
import { useAuth } from '../../context/AuthContext';
import * as projectsService from '../../services/projectsService';

export interface LanguageProjects {
  language: string;
  projects: (Project & { number: number; done: number; finished: boolean })[];
  finished: number;
  ticked: number;
}

// Every language's projects with the student's ticks and finished ones, read
// once the page may show projects (allowed): Projects' cards and drawer, and
// the drawer over a project
export function useProjectSets(allowed: boolean) {
  const { i18n } = useTranslation();
  const { user } = useAuth();
  const [checks, setChecks] = useState<ProjectCheckDTO[] | null>(null);
  const [completions, setCompletions] = useState<ProjectCompletionDTO[]>([]);
  const [failed, setFailed] = useState(false);

  const fetchChecks = useCallback(() => {
    Promise.all([projectsService.getChecks(), projectsService.getCompletions()])
      .then(([ticks, done]) => {
        setChecks(ticks);
        setCompletions(done);
      })
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (user && allowed) fetchChecks();
  }, [user, allowed, fetchChecks]);

  const retry = () => {
    setFailed(false);
    fetchChecks();
  };
  const byLanguage: LanguageProjects[] = useMemo(
    () =>
      PROJECT_LANGUAGES.map((lang) => {
        const ticks = new Map<string, number>();
        for (const c of checks ?? []) {
          if (c.language === lang) ticks.set(c.slug, (ticks.get(c.slug) ?? 0) + 1);
        }
        const finishedSlugs = new Set(
          completions.filter((c) => c.language === lang).map((c) => c.slug),
        );
        const projects = PROJECTS.filter((p) => p.language === lang).map((p, i) => ({
          ...localizeProject(p, i18n.language),
          number: i + 1,
          done: ticks.get(p.slug) ?? 0,
          finished: finishedSlugs.has(p.slug),
        }));
        return {
          language: lang,
          projects,
          finished: projects.filter((p) => p.finished).length,
          ticked: projects.reduce((n, p) => n + p.done, 0),
        };
      }),
    [checks, completions, i18n.language],
  );

  const tracked = !!user && !!checks;
  return { byLanguage, tracked, failed, retry };
}
