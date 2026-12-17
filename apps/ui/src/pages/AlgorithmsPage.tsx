import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { SetCard } from '../components/sets/SetCard';
import { ChallengeDrawer } from '../components/sets/ChallengeDrawer';
import { SetGrid } from '../components/sets/SetGrid';
import { continueSlug } from '../components/sets/continueSlug';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import { courseLabel } from '../constants/courses';
import { ALGO_COURSE_KEYS, isBeta, progressPct, xpForCourse } from '@cyberstars/shared/constants';
import type { Course } from '@cyberstars/shared/lesson';
import { NotFoundPage } from './NotFoundPage';

// A challenge set's address names its language: /algorithms/python
const langOf = (key: string) => key.replace(/^algo-/, '');

// A card per challenge set, as Courses has one per course; /algorithms/:lang
// opens that set's challenges in the drawer over them
export function AlgorithmsPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { lang } = useParams<{ lang?: string }>();
  const { isLoggedIn } = useAuth();
  const { courses, isLoading: curriculumLoading } = useCurriculum();
  const { progressMap, isLoading: progressLoading } = useAllProgress();

  const sets = ALGO_COURSE_KEYS.map((key) => courses.find((c) => c.key === key)).filter(
    (c): c is Course => !!c,
  );
  const open = lang ? sets.find((c) => langOf(c.key) === lang) : undefined;
  const close = useCallback(() => navigate('/algorithms'), [navigate]);

  if (curriculumLoading || (isLoggedIn && progressLoading)) return <PageLoading />;
  // A language with no challenge set, /algorithms/go, is a page that doesn't exist
  if (lang && !open) return <NotFoundPage />;

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
      <Topbar />

      <PageContainer width="full">
        <SetGrid remember="algorithms">
          {sets.map((course) => {
            const progress = progressMap[course.key];
            const count = course.lessons.length;
            const pct = progress ? progressPct(progress.completed, progress.total) : 0;
            const next = continueSlug(course.lessons, progress?.lessons);
            return (
              <SetCard
                key={course.key}
                setKey={course.key}
                title={courseLabel(course.key, t)}
                beta={isBeta(course.key)}
                badge={t('common.xpTotal', { xp: xpForCourse(course.key, course.lessons) })}
                description={t(`algorithms.desc.${course.key}`)}
                count={{ n: count, noun: t('algoList.challengeNoun', { count }) }}
                progress={
                  progress && progress.completed > 0
                    ? {
                        pct,
                        label: t('progress.solved', {
                          done: progress.completed,
                          total: progress.total,
                        }),
                      }
                    : undefined
                }
                onContinue={() => next && navigate(`/lesson/${course.key}/${next}`)}
                onOpen={() => navigate(`/algorithms/${langOf(course.key)}`)}
                openLabel={t('algoList.viewChallenges')}
              />
            );
          })}
        </SetGrid>
      </PageContainer>

      {open && (
        <ChallengeDrawer
          key={open.key}
          course={open}
          progress={progressMap[open.key]}
          onClose={close}
        />
      )}
    </div>
  );
}
