import { useMemo } from 'react';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { SetCard } from '../components/sets/SetCard';
import { CourseDrawer } from '../components/sets/CourseDrawer';
import { buildCourseData, type CourseData } from '../components/sets/courseData';
import { SetGrid } from '../components/sets/SetGrid';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import { WEB_DEVELOPMENT, courseMeta, courseTitle } from '../constants/courses';
import { hasNewLessons, isMarkedNew } from '../constants/newMarks';
import {
  MAIN_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
  EMBEDDED_COURSE_KEYS,
  courseFeature,
} from '@cyberstars/shared/constants';
import { canAccessFeature, PREVIEW_FEATURES } from '@cyberstars/shared/features';
import { LoadError } from '../components/ui/LoadError';

// A pill a card shows in place of its XP
interface CardBadge {
  text: string;
  tone: 'muted' | 'new';
}

export function CoursesPage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { isLoggedIn, user } = useAuth();
  const { courses: serverCourses, isLoading: curriculumLoading } = useCurriculum();
  const {
    progressMap,
    failedCourses,
    isLoading: progressLoading,
    refresh: refreshProgress,
  } = useAllProgress();
  // A course's syllabus is its own address, /courses/python, so it can be
  // linked and indexed. /courses?open=python is the old way to say it
  const { course: selectedKey } = useParams<{ course?: string }>();
  const [searchParams] = useSearchParams();
  const legacyOpen = searchParams.get('open');
  // While Web Development is in preview its card opens in production only for
  // admins and the founder (and for everyone in development). With one web
  // course the card is that course and opens its syllabus over the others; with
  // more, inside it the web courses take the place of the others, and a web
  // course's syllabus opens over them
  const webOpen = canAccessFeature('webDevelopment', user?.role, import.meta.env.PROD);
  const webPreview = PREVIEW_FEATURES.webDevelopment;
  const oneWebCourse = WEB_COURSE_KEYS.length === 1 ? WEB_COURSE_KEYS[0] : null;
  const inWeb =
    !oneWebCourse &&
    webOpen &&
    (selectedKey === WEB_DEVELOPMENT || WEB_COURSE_KEYS.includes(selectedKey ?? ''));
  const openCourse = (key: string) => navigate(`/courses/${key}`);
  const closeCourse = () => navigate(inWeb ? `/courses/${WEB_DEVELOPMENT}` : '/courses');

  // Coming soon in preview, then New for a while once launched
  const webBadge: CardBadge | undefined = webPreview
    ? { text: t('common.comingSoon'), tone: 'muted' }
    : isMarkedNew('webDevelopment')
      ? { text: t('common.new'), tone: 'new' }
      : undefined;

  const isLoading = curriculumLoading || (isLoggedIn && progressLoading);

  const courseData = useMemo(() => {
    const byKey = new Map(serverCourses.map((c) => [c.key, c]));
    return (keys: readonly string[]): CourseData[] =>
      keys.flatMap((key) => {
        const course = byKey.get(key);
        return course ? [buildCourseData(course, progressMap[course.key], t)] : [];
      });
  }, [serverCourses, progressMap, t]);

  // The cards shown: the web courses inside Web Development, else the others.
  // A course waiting on its own feature (Git, Embedded Programming) shows to
  // everyone, Coming soon and dimmed while in preview, but opens only for
  // those the feature lets in
  const role = user?.role;
  const allCourses = useMemo(
    () =>
      courseData(
        inWeb
          ? WEB_COURSE_KEYS
          : [...MAIN_COURSE_KEYS, ...TERMINAL_COURSE_KEYS, ...EMBEDDED_COURSE_KEYS],
      ),
    [courseData, inWeb],
  );
  const opens = (key: string) => {
    const feature = courseFeature(key);
    return !feature || canAccessFeature(feature, role, import.meta.env.PROD);
  };
  const cardBadge = (key: string): CardBadge | undefined => {
    if (hasNewLessons(key)) return { text: t('common.newLessons'), tone: 'new' };
    const feature = courseFeature(key);
    if (!feature || WEB_COURSE_KEYS.includes(key)) return undefined;
    if (PREVIEW_FEATURES[feature]) return { text: t('common.comingSoon'), tone: 'muted' };
    return isMarkedNew(feature) ? { text: t('common.new'), tone: 'new' } : undefined;
  };
  // The one web course standing as the Web Development card, its syllabus only
  // for those its card opens for
  const webCourse = useMemo(
    () => (oneWebCourse ? (courseData([oneWebCourse])[0] ?? null) : null),
    [courseData, oneWebCourse],
  );

  const syllabus = selectedKey
    ? (allCourses.find((c) => c.key === selectedKey && opens(c.key)) ??
      (webOpen && webCourse?.key === selectedKey ? webCourse : null))
    : null;

  if (legacyOpen) return <Navigate to={`/courses/${legacyOpen}`} replace />;
  // With one web course the Web Development card is that course, so its old
  // address opens its syllabus
  if (oneWebCourse && selectedKey === WEB_DEVELOPMENT)
    return <Navigate to={`/courses/${oneWebCourse}`} replace />;

  if (isLoading) return <PageLoading />;

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
      <Topbar
        breadcrumb={
          inWeb ? { course: t('nav.courses'), lesson: courseTitle(WEB_DEVELOPMENT, t) } : undefined
        }
      />

      <PageContainer width="full">
        {/* The web courses are a row of their own, with their own card in front */}
        <SetGrid
          key={inWeb ? 'web' : 'main'}
          remember={inWeb ? 'webCourses' : 'courses'}
          notice={
            failedCourses.size > 0 && (
              <LoadError text={t('progress.loadFailed')} onRetry={refreshProgress} />
            )
          }
        >
          {allCourses.map((c) => {
            const badge = cardBadge(c.key);
            return (
              <CourseCard
                key={c.key}
                course={c}
                badge={badge}
                open={opens(c.key)}
                dimmed={badge?.tone === 'muted'}
                onOpen={openCourse}
              />
            );
          })}
          {!inWeb &&
            (webCourse ? (
              <CourseCard
                key={webCourse.key}
                course={webCourse}
                badge={webBadge}
                open={webOpen}
                dimmed={webPreview}
                onOpen={openCourse}
              />
            ) : (
              <SetCard
                key={WEB_DEVELOPMENT}
                setKey={WEB_DEVELOPMENT}
                title={courseTitle(WEB_DEVELOPMENT, t)}
                subtitle={courseMeta(WEB_DEVELOPMENT).langLabel}
                badge={webBadge?.text}
                badgeTone={webBadge?.tone}
                description={t(`courses.descriptions.${WEB_DEVELOPMENT}`)}
                onOpen={webOpen ? () => openCourse(WEB_DEVELOPMENT) : undefined}
                openLabel={t('courses.viewCourses')}
                dimmed={webPreview}
              />
            ))}
        </SetGrid>
      </PageContainer>

      {syllabus && <CourseDrawer course={syllabus} onClose={closeCourse} />}
    </div>
  );
}

// A course's card: its languages, size, XP (or a pill of its own) and progress
function CourseCard({
  course: c,
  badge,
  open,
  dimmed,
  onOpen,
}: {
  course: CourseData;
  badge?: CardBadge;
  open: boolean;
  dimmed?: boolean;
  onOpen: (key: string) => void;
}) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <SetCard
      setKey={c.key}
      title={c.name}
      subtitle={c.languages}
      beta={c.beta}
      badge={badge?.text ?? t('common.xpTotal', { xp: c.totalXp })}
      badgeTone={badge?.tone}
      description={c.desc}
      // A course registered before its lessons are written shows no count
      count={
        c.lessonCount > 0
          ? { n: c.lessonCount, noun: t('courses.lessons', { count: c.lessonCount }) }
          : undefined
      }
      progress={
        c.progress > 0
          ? { pct: c.progress, label: t('courses.percentComplete', { pct: c.progress }) }
          : undefined
      }
      onContinue={() => c.continueSlug && navigate(`/lesson/${c.key}/${c.continueSlug}`)}
      onOpen={open ? () => onOpen(c.key) : undefined}
      openLabel={t('courses.viewSyllabus')}
      dimmed={dimmed}
    />
  );
}
