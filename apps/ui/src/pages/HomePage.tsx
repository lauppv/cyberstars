import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { useAuth, wasSignedIn } from '../context/AuthContext';
import { Topbar } from '../components/layout/Topbar';
import { PageContainer, PageLoading } from '../components/layout/PageContainer';
import { ActivityHeatmap } from '../components/gamification/ActivityHeatmap';
import {
  bucketByLocalDay,
  localDateStr,
  type DayCounts,
} from '../components/gamification/heatmap-utils';
import * as profileService from '../services/profileService';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import type { Course } from '@cyberstars/shared/lesson';
import { courseMeta } from '../constants/courses';
import { CourseMark } from '../components/ui/CourseMark';
import { ProgressBar } from '../components/sets/ProgressBar';
import { CodeStill } from '../components/landing/CodeStill';
import { DashboardScene } from '../components/dashboard/DashboardScene';
import { useGamification } from '../hooks/useGamification';
import { useCodePreview } from '../hooks/useCodePreview';
import { ArrowRight, Award, BookCheck, Check, Flame } from 'lucide-react';
import {
  LISTED_COURSE_KEYS,
  isClosedCourse,
  progressPct,
  xpForLesson,
  dailyBonusXp,
} from '@cyberstars/shared/constants';
import { UpdateChips } from '../components/updates/UpdateChips';
import { DashboardNotices } from '../components/notifications/DashboardNotices';
import { LandingPage } from './LandingPage';
import { fetchDaily } from '../services/dailyService';
import type { DailyResponse } from '@cyberstars/shared/daily';

// The dashboard's heatmap covers the year, which fills its row
const HEATMAP_MONTHS = 12;

// The stage's panes side by side once the page has the room: Progress, the
// lesson to continue in the middle, the day's picks; two without the picks
const STAGE_THREE = '@5xl:grid-cols-[210px_minmax(0,1fr)_250px]';
const STAGE_TWO = '@5xl:grid-cols-[210px_minmax(0,1fr)]';
// There the side panes turn toward the middle one, like the wings of a screen
const TILT_LEFT = '@5xl:order-1 @5xl:origin-right @5xl:[transform:rotateY(14deg)]';
const TILT_RIGHT = '@5xl:order-3 @5xl:origin-left @5xl:[transform:rotateY(-14deg)]';

interface ResolvedPick {
  courseKey: string;
  courseTitle: string;
  slug: string;
  title: string;
  completed: boolean;
  xp: number | null;
}

export function HomePage() {
  const { t } = useTranslation();
  const { isLoggedIn, isLoading, user } = useAuth();
  const [daily, setDaily] = useState<DailyResponse | null>(null);
  const [activityCounts, setActivityCounts] = useState<Record<string, DayCounts>>({});
  const [streak, setStreak] = useState<number | null>(null);
  const { courses: allCourses } = useCurriculum();
  const { progressMap, isLoading: progressLoading, refresh: refreshProgress } = useAllProgress();

  const allNonAlgoCourses = useMemo(() => {
    return allCourses.filter((c) => LISTED_COURSE_KEYS.includes(c.key));
  }, [allCourses]);

  const continueTo = useMemo(() => {
    if (!isLoggedIn || !allNonAlgoCourses.length) return null;
    let best: { course: Course; slug: string; title: string; pct: number; at: string } | null =
      null;
    for (const c of allNonAlgoCourses) {
      const p = progressMap[c.key];
      if (!p) continue;
      const pct = progressPct(p.completed, p.total);
      for (const l of p.lessons) {
        if (l.lastAccessedAt && (!best || l.lastAccessedAt > best.at)) {
          best = { course: c, slug: l.slug, title: l.title, pct, at: l.lastAccessedAt };
        }
      }
    }
    if (best) return { course: best.course, slug: best.slug, title: best.title, pct: best.pct };
    const first = allNonAlgoCourses[0];
    if (first?.lessons[0])
      return { course: first, slug: first.lessons[0].slug, title: first.lessons[0].title, pct: 0 };
    return null;
  }, [isLoggedIn, allNonAlgoCourses, progressMap]);

  const recentLessons = useMemo(() => {
    if (!isLoggedIn) return [];
    const items: { courseKey: string; slug: string; title: string; lastAccessedAt: string }[] = [];
    for (const [courseKey, p] of Object.entries(progressMap)) {
      if (isClosedCourse(courseKey)) continue;
      for (const l of p.lessons) {
        if (l.lastAccessedAt) {
          items.push({ courseKey, slug: l.slug, title: l.title, lastAccessedAt: l.lastAccessedAt });
        }
      }
    }
    items.sort((a, b) => b.lastAccessedAt.localeCompare(a.lastAccessedAt));
    // Beside Continue, so its lesson isn't listed again; a challenge opened
    // last stays, since Continue only goes to a course
    return items
      .filter((l) => !(l.courseKey === continueTo?.course.key && l.slug === continueTo.slug))
      .slice(0, 3);
  }, [isLoggedIn, progressMap, continueTo]);

  // The lesson/algo of the day are owned by the server (persisted per user per
  // day in the daily_picks table), so each is a single locked-in item that
  // stays put across completion and simply flips to a "completed" state once
  // done. We resolve its live completed state + course title from local data.
  const resolvePick = useMemo(() => {
    return (pick: DailyResponse['lesson']): ResolvedPick | null => {
      if (!pick) return null;
      const course = allCourses.find((c) => c.key === pick.courseKey);
      const lesson = course?.lessons.find((l) => l.slug === pick.slug);
      const completed =
        progressMap[pick.courseKey]?.lessons.find((l) => l.slug === pick.slug)?.completed ?? false;
      // XP the user actually earns for the daily pick = base + daily bonus.
      // A lesson's XP depends on its place, so none shows until we find it.
      const count = course?.lessons.length ?? 0;
      const xp = lesson
        ? xpForLesson(pick.courseKey, lesson, count) + dailyBonusXp(pick.courseKey, lesson, count)
        : null;
      return {
        courseKey: pick.courseKey,
        courseTitle: course?.title ?? pick.courseKey,
        slug: pick.slug,
        title: lesson?.title ?? pick.title,
        completed,
        xp,
      };
    };
  }, [allCourses, progressMap]);

  const lessonOfTheDay = useMemo(() => resolvePick(daily?.lesson ?? null), [resolvePick, daily]);
  const algoOfTheDay = useMemo(() => resolvePick(daily?.algo ?? null), [resolvePick, daily]);

  useEffect(() => {
    if (isLoggedIn) refreshProgress();
  }, [isLoggedIn, refreshProgress]);

  // Lessons, algorithms and Laniakea tests, counted by the server as on the profile
  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    profileService
      .getActivity()
      .then((a) => {
        if (cancelled) return;
        setActivityCounts(bucketByLocalDay(a.activity));
        setStreak(a.streak);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    fetchDaily()
      .then((d) => {
        if (!cancelled) setDaily(d);
      })
      .catch(() => {
        if (!cancelled) setDaily(null);
      });
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  // While sign-in is still being checked, a browser that last saw a student
  // gets the dashboard's spinner; anyone else gets the landing page at once,
  // the same one the pre-rendered HTML already shows
  if (isLoading && !wasSignedIn()) return <LandingPage />;

  // A student's dashboard waits for their progress, so it shows up whole: no
  // first lesson standing in for the one they left off at, no level 1 and
  // zeros counted from nothing
  if (isLoading || (isLoggedIn && progressLoading)) {
    return <PageLoading />;
  }

  if (isLoggedIn && user) {
    const hasDaily = !!(lessonOfTheDay || algoOfTheDay);
    const bothPicks = !!(lessonOfTheDay && algoOfTheDay);
    return (
      <div className="relative min-h-screen flex flex-col bg-transparent text-[var(--text)]">
        <DashboardScene />
        <Topbar />

        <PageContainer className="relative">
          <div className="flex flex-col gap-8">
            {/* ── The stage: what to do next in the middle, how far along and
                the day's picks beside it ── */}
            <div
              className={`grid grid-cols-1 @3xl:grid-cols-2 gap-5 ${
                continueTo
                  ? `@5xl:gap-7 @5xl:items-center @5xl:[perspective:1800px] ${hasDaily ? STAGE_THREE : STAGE_TWO}`
                  : ''
              }`}
            >
              {continueTo && (
                <ContinueWindow
                  courseKey={continueTo.course.key}
                  courseTitle={continueTo.course.title}
                  slug={continueTo.slug}
                  title={continueTo.title}
                  pct={continueTo.pct}
                />
              )}
              <ProgressPanel
                streak={streak}
                activityCounts={activityCounts}
                className={`${hasDaily ? '' : '@3xl:col-span-2'} ${continueTo ? `@5xl:col-span-1 ${TILT_LEFT}` : ''}`}
              />
              {hasDaily && (
                <div className={`flex flex-col gap-4 ${continueTo ? TILT_RIGHT : ''}`}>
                  {lessonOfTheDay && (
                    <OfTheDayCard
                      heading={t('home.lessonOfTheDay')}
                      courseKey={lessonOfTheDay.courseKey}
                      courseTitle={lessonOfTheDay.courseTitle}
                      slug={lessonOfTheDay.slug}
                      title={lessonOfTheDay.title}
                      completed={lessonOfTheDay.completed}
                      xp={lessonOfTheDay.xp}
                      bonusRatio={daily?.bonusRatio ?? 0}
                      completedText={t('home.completedLessonToday')}
                      className={bothPicks ? '@5xl:mr-5' : ''}
                    />
                  )}
                  {algoOfTheDay && (
                    <OfTheDayCard
                      heading={t('home.algoOfTheDay')}
                      courseKey={algoOfTheDay.courseKey}
                      courseTitle={algoOfTheDay.courseTitle}
                      slug={algoOfTheDay.slug}
                      title={algoOfTheDay.title}
                      completed={algoOfTheDay.completed}
                      xp={algoOfTheDay.xp}
                      bonusRatio={daily?.bonusRatio ?? 0}
                      completedText={t('home.completedAlgoToday')}
                      className={bothPicks ? '@5xl:ml-5' : ''}
                    />
                  )}
                </div>
              )}
            </div>

            {/* ── The lessons opened lately and what's new, a chip each ── */}
            <div className="flex flex-wrap justify-center gap-2.5 empty:hidden">
              {recentLessons.length > 0 && (
                <nav aria-label={t('home.recentlyAccessed')} className="contents">
                  {recentLessons.map((l) => (
                    <Link
                      key={`${l.courseKey}/${l.slug}`}
                      to={`/lesson/${l.courseKey}/${l.slug}`}
                      className="glass glass-link glass-chip"
                    >
                      <CourseMark courseKey={l.courseKey} size={18} />
                      <span className="truncate font-semibold">{l.title}</span>
                      <span className="flex-shrink-0 text-[var(--text2)]">
                        {formatTimeAgo(l.lastAccessedAt, t)}
                      </span>
                    </Link>
                  ))}
                </nav>
              )}
              <UpdateChips />
            </div>

            <ActivityHeatmap activityCounts={activityCounts} months={HEATMAP_MONTHS} dots />
          </div>
        </PageContainer>

        <DashboardNotices />
      </div>
    );
  }

  // A visitor gets the landing page on the same address
  return <LandingPage />;
}

/* ── Helper Components ── */

function formatTimeAgo(iso: string, t: TFunction): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return t('home.minAgo', { count: mins });
  const hours = Math.floor(mins / 60);
  if (hours < 24) return t('home.hourAgo', { count: hours });
  const days = Math.floor(hours / 24);
  return t('home.dayAgo', { count: days });
}

/* ── Continue ── */

// The lesson the student opened last, the biggest thing on the page: its
// course, its title, the top of the code its editor opens with and how far
// along the course is
function ContinueWindow({
  courseKey,
  courseTitle,
  slug,
  title,
  pct,
}: {
  courseKey: string;
  courseTitle: string;
  slug: string;
  title: string;
  pct: number;
}) {
  const { t } = useTranslation();
  const { color } = courseMeta(courseKey);
  const code = useCodePreview(courseKey, slug);
  return (
    // The whole window continues the lesson: its title's link is stretched
    // over it, and the Continue pill is that link's picture, not another one
    <div className="relative glass glass-link rounded-[20px] p-6 @xl:p-8 flex flex-col @3xl:col-span-2 @5xl:col-span-1 @5xl:order-2">
      <div className="flex items-center gap-2.5 min-w-0">
        <CourseMark courseKey={courseKey} size={24} />
        <span className="text-[12px] font-semibold truncate">{courseTitle}</span>
        <h2 className="section-label flex-shrink-0 text-[var(--text2)]">
          {t('home.continueWhereLeftOff')}
        </h2>
      </div>
      <Link
        to={`/lesson/${courseKey}/${slug}`}
        className="mt-4 block text-[26px] @xl:text-[32px] font-bold tracking-[-0.6px] leading-[1.15] line-clamp-2 no-underline text-[var(--text)] outline-none after:absolute after:inset-0 after:content-['']"
      >
        {title}
      </Link>
      {code && (
        <div
          aria-hidden="true"
          className="mt-5 px-1 rounded-[var(--radius)] bg-black/35 border border-white/5"
        >
          <CodeStill code={code} clip />
        </div>
      )}
      <ProgressBar
        pct={pct}
        color={color}
        label={t('courses.percentComplete', { pct })}
        className="mt-5"
      />
      <span
        aria-hidden="true"
        className="mt-6 self-start inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[13px] font-semibold shadow-[0_8px_28px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
      >
        {t('courses.continue')}
        <ArrowRight size={15} strokeWidth={2.25} />
      </span>
    </div>
  );
}

/* ── Where the student stands ── */

// This week's days, Monday to Sunday, each with whether anything was done on it
function weekDays(activityCounts: Record<string, DayCounts>): { date: string; active: boolean }[] {
  const monday = new Date();
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    const date = localDateStr(day);
    return { date, active: Object.values(activityCounts[date] ?? {}).some((n) => n > 0) };
  });
}

// The level as a ring that fills toward the next one, its title and the XP
// still to go, then the days in a row over this week's days as dots, the
// lessons done and the badges; the whole picture is on Progress
function ProgressPanel({
  streak,
  activityCounts,
  className,
}: {
  streak: number | null;
  activityCounts: Record<string, DayCounts>;
  className: string;
}) {
  const { t } = useTranslation();
  const g = useGamification();
  const counts = [
    { icon: BookCheck, value: g.totalCompleted, label: t('profile.lessonsDone') },
    { icon: Award, value: g.badges.filter((b) => b.earned).length, label: t('profile.badges') },
  ];
  // The whole pane opens Progress
  return (
    <Link
      to="/progress"
      className={`glass glass-link rounded-[16px] p-5 flex flex-col items-center text-center no-underline text-[var(--text)] ${className}`}
    >
      <h2 className="section-label mb-4 text-[var(--text2)]">{t('nav.progress')}</h2>
      <LevelRing level={g.xp.level} pct={g.xp.xpPct} />
      <div className="mt-3 max-w-full text-[16px] font-bold tracking-[-0.2px] truncate">
        {t(g.xp.titleKey)}
      </div>
      <div className="mt-0.5 text-[12px] text-[var(--text2)]">
        {t('profile.levelProgress', {
          current: g.xp.xpIntoLevel,
          needed: g.xp.xpForLevelSpan,
          next: g.xp.level + 1,
        })}
      </div>
      <div className="w-full my-4 border-t border-white/10" />
      <div className="flex items-center gap-2">
        <Flame size={18} className="text-[var(--accent)]" aria-hidden="true" />
        <span className="text-[22px] font-bold leading-none tabular-nums">{streak ?? '-'}</span>
        <span className="text-[12px] text-[var(--text2)]">{t('profile.streak')}</span>
      </div>
      {/* The heatmap below says the same with dates, so these are a picture */}
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {weekDays(activityCounts).map(({ date, active }) => (
          <span
            key={date}
            className={`w-2 h-2 rounded-full ${
              active ? 'bg-[var(--accent-light)] shadow-[0_0_8px_var(--accent)]' : 'bg-white/15'
            }`}
          />
        ))}
      </div>
      <div className="mt-4 w-full flex flex-col gap-2">
        {counts.map(({ icon: Icon, value, label }) => (
          <div key={label} className="flex items-center gap-2 text-[12px]">
            <Icon size={14} className="flex-shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span className="flex-1 min-w-0 text-left text-[var(--text2)] truncate">{label}</span>
            <span className="font-bold tabular-nums">{value}</span>
          </div>
        ))}
      </div>
    </Link>
  );
}

// A ring around the level's number, filled as far as the student is toward
// the next level
function LevelRing({ level, pct }: { level: number; pct: number }) {
  const { t } = useTranslation();
  const r = 27;
  const c = 2 * Math.PI * r;
  return (
    <div
      className="relative w-[92px] h-[92px] flex-shrink-0"
      role="img"
      aria-label={`${t('level.label', { n: level })}, ${pct}%`}
    >
      <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(Math.max(pct, 0), 100) / 100)}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div
        className="absolute inset-0 flex flex-col items-center justify-center"
        aria-hidden="true"
      >
        <span className="text-[26px] font-bold leading-none">{level}</span>
        <span className="mt-0.5 text-[9px] font-semibold tracking-[0.5px] text-[var(--text2)]">
          {t('home.levelShort')}
        </span>
      </div>
    </div>
  );
}

/* ── Lesson / Algo of the Day ── */

function OfTheDayCard({
  heading,
  courseKey,
  courseTitle,
  slug,
  title,
  completed,
  xp,
  bonusRatio,
  completedText,
  className,
}: {
  heading: string;
  courseKey: string;
  courseTitle: string;
  slug: string;
  title: string;
  completed: boolean;
  xp: number | null;
  bonusRatio: number;
  completedText: string;
  className: string;
}) {
  const { t } = useTranslation();
  // The whole pane opens the lesson, lit on hover
  return (
    <Link
      to={`/lesson/${courseKey}/${slug}`}
      className={`glass glass-link rounded-[16px] p-4 flex flex-col no-underline text-[var(--text)] ${className}`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="section-label text-[var(--text2)]">{heading}</h3>
        {/* The line under the title says it in words */}
        {completed && (
          <span
            role="img"
            aria-label={t('home.completed')}
            title={t('home.completed')}
            className="w-5 h-5 flex-shrink-0 rounded-full flex items-center justify-center text-[var(--success)] bg-[var(--success)]/15"
          >
            <Check size={12} strokeWidth={3} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <CourseMark courseKey={courseKey} size={32} />
        <div className="flex-1 min-w-0">
          <div className="text-[11px] text-[var(--text2)] truncate">{courseTitle}</div>
          <div className="text-[14px] font-bold leading-snug line-clamp-2">{title}</div>
        </div>
      </div>
      <div className="pt-3">
        <span
          className={`text-[11px] font-semibold ${completed ? 'text-[var(--success)]' : 'text-[var(--accent)]'}`}
        >
          {completed ? completedText : xp !== null && t('common.xpReward', { xp })}
          {!completed && xp !== null && bonusRatio > 0 && (
            <span className="font-medium text-[var(--text2)]">
              {' · '}
              {t('home.dailyBonusToday', { pct: Math.round(bonusRatio * 100) })}
            </span>
          )}
        </span>
      </div>
    </Link>
  );
}
