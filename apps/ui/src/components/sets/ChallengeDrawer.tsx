import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SearchX } from 'lucide-react';
import { isBeta, progressPct, xpForCourse, xpForLesson } from '@cyberstars/shared/constants';
import type { Course } from '@cyberstars/shared/lesson';
import type { CourseProgress } from '@cyberstars/shared/progress';
import { courseTitle } from '../../constants/courses';
import { type Difficulty, type DifficultyFilter } from '../../constants/difficulty';
import { DifficultyFilters } from '../ui/DifficultyFilters';
import { EmptyState } from '../ui/EmptyState';
import { SetDrawer } from './SetDrawer';
import { SetRow } from './SetRow';

function parseDifficulty(title: string): { diff: Difficulty; name: string } {
  const m = title.match(/^(Easy|Medium|Hard)\s*·\s*(.+)$/i);
  if (!m) return { diff: 'easy', name: title };
  return { diff: m[1].toLowerCase() as Difficulty, name: m[2] };
}

// A set's challenges with the difficulty filters over them, on Algorithms and
// over a challenge (current: the one it was opened from)
export function ChallengeDrawer({
  course,
  progress,
  current,
  onClose,
}: {
  course: Course;
  progress: CourseProgress | undefined;
  current?: string;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<DifficultyFilter>('all');

  const challenges = useMemo(() => {
    const solved = new Set((progress?.lessons ?? []).filter((l) => l.completed).map((l) => l.slug));
    return course.lessons.map((l, i) => {
      const { diff, name } = parseDifficulty(l.title);
      return { ...l, number: i + 1, diff, name, done: solved.has(l.slug) };
    });
  }, [course, progress]);
  const shown = filter === 'all' ? challenges : challenges.filter((c) => c.diff === filter);
  const count = challenges.length;

  return (
    <SetDrawer
      setKey={course.key}
      title={courseTitle(course.key, t)}
      beta={isBeta(course.key)}
      meta={[
        { text: t('algoList.challenges', { count }) },
        {
          text: t('common.xpTotal', { xp: xpForCourse(course.key, course.lessons) }),
          accent: true,
        },
      ]}
      description={t(`algorithms.desc.${course.key}`)}
      // Counted on the server, so a solved challenge that left the set still counts
      progress={
        progress && progress.completed > 0
          ? {
              pct: progressPct(progress.completed, progress.total),
              label: t('progress.solved', { done: progress.completed, total: progress.total }),
            }
          : undefined
      }
      label={t('algoList.challengesLabel')}
      toolbar={<DifficultyFilters value={filter} onChange={setFilter} />}
      onClose={onClose}
    >
      {shown.length === 0 ? (
        <EmptyState icon={SearchX} title={t('algoList.noMatch')} />
      ) : (
        <div className="flex flex-col gap-0.5 pl-1">
          {shown.map((c, i) => (
            <SetRow
              key={c.slug}
              to={`/lesson/${course.key}/${c.slug}`}
              number={c.number}
              title={c.name}
              done={c.done}
              current={c.slug === current}
              difficulty={c.diff}
              trailing={
                c.hasTests ? t('common.xpReward', { xp: xpForLesson(course.key, c, count) }) : null
              }
              order={i}
            />
          ))}
        </div>
      )}
    </SetDrawer>
  );
}
