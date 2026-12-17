import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FolderOpen, SearchX } from 'lucide-react';
import { progressPct } from '@cyberstars/shared/constants';
import { courseLabel } from '../../constants/courses';
import { type DifficultyFilter } from '../../constants/difficulty';
import { DifficultyFilters } from '../ui/DifficultyFilters';
import { EmptyState } from '../ui/EmptyState';
import { LoadError } from '../ui/LoadError';
import { useProjectSets, type LanguageProjects } from './projectSets';
import { SetDrawer } from './SetDrawer';
import { SetRow } from './SetRow';

// A language's projects with the difficulty filters over them, each with how
// many of its steps are ticked, on Projects and over a project (current: the
// one it was opened from)
export function ProjectDrawer({
  set,
  tracked,
  failed,
  current,
  onRetry,
  onClose,
}: {
  set: LanguageProjects;
  tracked: boolean;
  failed: boolean;
  current?: string;
  onRetry: () => void;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<DifficultyFilter>('all');
  const { language, projects, finished } = set;
  const shown = filter === 'all' ? projects : projects.filter((p) => p.difficulty === filter);
  const count = projects.length;

  return (
    <SetDrawer
      setKey={language}
      title={t('projects.setTitle', { language: courseLabel(language, t) })}
      meta={[{ text: t('projects.count', { count }) }]}
      description={t(`projects.desc.${language}`)}
      progress={
        tracked && set.ticked > 0
          ? {
              pct: progressPct(finished, count),
              label: t('projects.finished', { done: finished, total: count }),
            }
          : undefined
      }
      label={t('nav.projects')}
      toolbar={count > 0 ? <DifficultyFilters value={filter} onChange={setFilter} /> : undefined}
      onClose={onClose}
    >
      {failed && (
        <div className="mb-2">
          <LoadError text={t('projects.checksFailed')} onRetry={onRetry} />
        </div>
      )}
      {shown.length === 0 ? (
        <EmptyState
          icon={count === 0 ? FolderOpen : SearchX}
          title={t(count === 0 ? 'projects.noneYet' : 'projects.noMatch')}
        />
      ) : (
        <div className="flex flex-col gap-0.5 pl-1">
          {shown.map((p, i) => (
            <SetRow
              key={p.slug}
              to={`/projects/${language}/${p.slug}`}
              number={p.number}
              title={p.title}
              done={p.finished}
              current={p.slug === current}
              difficulty={p.difficulty}
              trailing={
                tracked ? t('projects.stepsDone', { done: p.done, total: p.steps.length }) : null
              }
              order={i}
            />
          ))}
        </div>
      )}
    </SetDrawer>
  );
}

// The drawer a project's contents button opens: its language's projects, read
// when it opens, with the project it was opened on shaded
export function ProjectContents({
  language,
  current,
  onClose,
}: {
  language: string;
  current: string;
  onClose: () => void;
}) {
  const { byLanguage, tracked, failed, retry } = useProjectSets(true);
  const set = byLanguage.find((l) => l.language === language);
  if (!set) return null;
  return (
    <ProjectDrawer
      set={set}
      tracked={tracked}
      failed={failed}
      current={current}
      onRetry={retry}
      onClose={onClose}
    />
  );
}
