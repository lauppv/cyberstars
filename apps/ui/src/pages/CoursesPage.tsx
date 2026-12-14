import { useMemo } from 'react';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { SetCard } from '../components/sets/SetCard';
import { SetDrawer } from '../components/sets/SetDrawer';
import { SetGrid } from '../components/sets/SetGrid';
import { SetRow } from '../components/sets/SetRow';
import { continueSlug } from '../components/sets/continueSlug';
import { useAuth } from '../context/AuthContext';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import { WEB_DEVELOPMENT, courseMeta, courseTitle } from '../constants/courses';
import { isMarkedNew } from '../constants/newMarks';
import {
  progressPct,
  xpForCourse,
  xpForLesson,
  MAIN_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
  EMBEDDED_COURSE_KEYS,
  CODE_LANGUAGES,
  isBeta,
  isMultiLanguage,
  courseFeature,
} from '@cyberstars/shared/constants';
import { canAccessFeature, PREVIEW_FEATURES } from '@cyberstars/shared/features';
import { LoadError } from '../components/ui/LoadError';

// A lesson in a course's list, numbered by its place in the whole course
interface Chapter {
  name: string;
  slug: string;
  number: number;
  xp: number;
  done: boolean;
}

interface CourseData {
  key: string;
  icon: string;
  name: string;
  // The languages a multi-language or a web course is taught in, as the card
  // shows them.
  languages: string | null;
  beta: boolean;
  color: string;
  lessonCount: number;
  totalXp: number;
  progress: number;
  desc: string;
  chapters: Chapter[];
  // A long course's parts, each with its own chapters; null for one list
  parts: { key: string; name: string; chapters: Chapter[] }[] | null;
  continueSlug?: string;
}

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
        if (!course) return [];
        const p = progressMap[course.key];
        const doneSet = new Set((p?.lessons ?? []).filter((l) => l.completed).map((l) => l.slug));
        const chapters: Chapter[] = course.lessons.map((l, i) => ({
          name: l.title,
          slug: l.slug,
          number: i + 1,
          xp: xpForLesson(course.key, l, course.lessons.length),
          done: doneSet.has(l.slug),
        }));
        const bySlug = new Map(chapters.map((ch) => [ch.slug, ch]));
        return {
          key: course.key,
          icon: courseMeta(course.key).icon,
          name: course.title,
          languages: isMultiLanguage(course.key)
            ? CODE_LANGUAGES.map((language) => courseMeta(language).label).join(' · ')
            : WEB_COURSE_KEYS.includes(course.key)
              ? courseMeta(course.key).langLabel
              : null,
          beta: isBeta(course.key),
          color: courseMeta(course.key).color,
          lessonCount: course.lessons.length,
          totalXp: xpForCourse(course.key, course.lessons),
          progress: progressPct(p?.completed ?? 0, p?.total ?? course.lessons.length),
          desc: t(`courses.descriptions.${course.key}`, { defaultValue: course.description }),
          chapters,
          parts:
            course.parts?.map((part) => ({
              key: part.key,
              name: part.title,
              chapters: part.lessons.flatMap((slug) => bySlug.get(slug) ?? []),
            })) ?? null,
          continueSlug: continueSlug(course.lessons, p?.lessons),
        };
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
  const featureBadge = (key: string): CardBadge | undefined => {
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
            const badge = featureBadge(c.key);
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

      {syllabus && (
        <SetDrawer
          setKey={syllabus.key}
          title={syllabus.name}
          beta={syllabus.beta}
          meta={[
            {
              text: `${syllabus.lessonCount} ${t('courses.lessons', { count: syllabus.lessonCount })}`,
            },
            { text: t('common.xpTotal', { xp: syllabus.totalXp }), accent: true },
          ]}
          description={syllabus.desc}
          progress={
            syllabus.progress > 0
              ? {
                  pct: syllabus.progress,
                  label: t('courses.percentComplete', { pct: syllabus.progress }),
                }
              : undefined
          }
          label={t('courses.chapters')}
          onClose={closeCourse}
        >
          <CourseChapters course={syllabus} />
        </SetDrawer>
      )}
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

// A course's chapters in order on a track that fills as they are done, the
// next one to do ringed in the accent; a course with parts shows each part's
// name and how many of its chapters are done over a track of its own
function CourseChapters({ course }: { course: CourseData }) {
  const { t } = useTranslation();
  const next = course.chapters.find((ch) => !ch.done)?.slug;
  if (!course.parts)
    return <ChapterTrack courseKey={course.key} chapters={course.chapters} next={next} />;
  return (
    <div className="flex flex-col gap-5">
      {course.parts.map((part) => (
        <section key={part.key}>
          <div className="flex items-baseline justify-between gap-3 px-1 mb-1.5">
            <h4 className="m-0 text-[13px] font-semibold text-[var(--text)]">{part.name}</h4>
            <span className="text-xs text-[var(--text3)] flex-shrink-0">
              {t('courses.partDone', {
                done: part.chapters.filter((ch) => ch.done).length,
                total: part.chapters.length,
              })}
            </span>
          </div>
          <ChapterTrack courseKey={course.key} chapters={part.chapters} next={next} />
        </section>
      ))}
    </div>
  );
}

function ChapterTrack({
  courseKey,
  chapters,
  next,
}: {
  courseKey: string;
  chapters: Chapter[];
  next?: string;
}) {
  const { t } = useTranslation();
  const total = chapters.length;
  const segs: { cls: string; top: number; height: number; delay: number }[] = [];
  for (let i = 0; i < total - 1; i++) {
    const a = chapters[i].done;
    const b = chapters[i + 1].done;
    segs.push({
      cls: a && b ? 'seg-filled' : a ? 'seg-half' : '',
      top: (i / (total - 1)) * 100,
      height: (1 / (total - 1)) * 100,
      delay: i,
    });
  }
  return (
    <div className="relative flex flex-col gap-0.5 pl-1">
      <div className="absolute left-[21px] top-6 bottom-6 w-0.5 bg-[var(--bg3)] rounded-full pointer-events-none">
        {segs
          .filter((s) => s.cls)
          .map((s, k) => (
            <div
              key={k}
              className={`seg absolute left-0 right-0 rounded-full ${s.cls}`}
              style={{
                top: `${s.top}%`,
                height: `${s.height}%`,
                animationDelay: `${0.25 + s.delay * 0.08}s`,
              }}
            />
          ))}
      </div>
      {chapters.map((ch) => (
        <SetRow
          key={ch.slug}
          to={`/lesson/${courseKey}/${ch.slug}`}
          number={ch.number}
          title={ch.name}
          done={ch.done}
          next={ch.slug === next}
          trailing={t('common.xpReward', { xp: ch.xp })}
          order={ch.number - 1}
        />
      ))}
    </div>
  );
}
