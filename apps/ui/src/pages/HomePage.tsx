import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAuth, wasSignedIn } from '../context/AuthContext';
import { Topbar } from '../components/layout/Topbar';
import { PageLoading } from '../components/layout/PageContainer';
import { ActivityHeatmap } from '../components/gamification/ActivityHeatmap';
import { bucketByLocalDay, type DayCounts } from '../components/gamification/heatmap-utils';
import * as profileService from '../services/profileService';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import type { Course } from '@cyberstars/shared/lesson';
import { ArrowRight, Check } from 'lucide-react';
import { CourseMark } from '../components/ui/CourseMark';
import {
  LISTED_COURSE_KEYS,
  isClosedCourse,
  progressPct,
  xpForLesson,
  dailyBonusXp,
} from '@cyberstars/shared/constants';
import { UpdatesCard } from '../components/updates/UpdatesCard';
import { DashboardNotices } from '../components/notifications/DashboardNotices';
import { LandingPage } from './LandingPage';
import { fetchDaily } from '../services/dailyService';
import type { DailyResponse } from '@cyberstars/shared/daily';

// The dashboard's heatmap covers the year, as on Progress
const HEATMAP_MONTHS = 12;

// A half of the dashboard: its spacing grows and shrinks with the screen's
// height, so both fit it; a screen too short for them scrolls the half alone
const HALF =
  'min-w-0 @4xl:min-h-0 @4xl:overflow-y-auto px-6 @3xl:px-12 py-[clamp(20px,4.5vh,56px)] flex flex-col gap-[clamp(18px,3.2vh,40px)]';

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
    const first = allNonAlgoCourses[0];
    const pick =
      best ??
      (first?.lessons[0]
        ? { course: first, slug: first.lessons[0].slug, title: first.lessons[0].title, pct: 0 }
        : null);
    if (!pick) return null;
    // Its place in the course, counted from 1
    const at = pick.course.lessons.findIndex((l) => l.slug === pick.slug) + 1;
    return { ...pick, at, total: pick.course.lessons.length };
  }, [isLoggedIn, allNonAlgoCourses, progressMap]);

  // The three lessons opened before the one to continue, newest first; a
  // challenge opened last stays, since Continue only goes to a course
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

  // Lessons, algorithms and Laniakea tests a day and the days in a row,
  // counted by the server as on the profile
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
  // first lesson standing in for the one they left off at, no ring at 0%
  // counted from nothing
  if (isLoading || (isLoggedIn && progressLoading)) {
    return <PageLoading />;
  }

  if (isLoggedIn && user) {
    return (
      <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
        <Topbar />

        {/* Two halves, each as tall as the screen under the topbar: the
          lesson to continue on a tinted side, in its middle, over the year's
          activity with the days in a row; the lesson and the algorithm of the day as cards
          and the updates, each its title,
          what today holds and the newest update on the other. One under the
          other where the page is narrow */}
        <div className="flex-1 flex flex-col @4xl:flex-none @4xl:flex-row @4xl:h-[calc(100dvh-3rem)]">
          <div className={`${HALF} @4xl:flex-[56_1_0%] bg-[var(--accent-wash)]`}>
            {continueTo && (
              <ContinueSide
                courseKey={continueTo.course.key}
                courseTitle={continueTo.course.title}
                slug={continueTo.slug}
                title={continueTo.title}
                pct={continueTo.pct}
                at={continueTo.at}
                total={continueTo.total}
                recent={recentLessons}
              />
            )}
            <ActivityHeatmap
              activityCounts={activityCounts}
              months={HEATMAP_MONTHS}
              framed={false}
              streak={streak}
            />
          </div>

          <div
            className={`@container ${HALF} @4xl:flex-[44_1_0%] justify-center-safe @4xl:gap-[clamp(32px,7vh,72px)] @4xl:border-l border-[var(--border)]`}
          >
            {/* Side by side once the half itself, its own container, has room for two */}
            {(lessonOfTheDay || algoOfTheDay) && (
              <div className="grid grid-cols-1 @md:grid-cols-2 gap-4">
                {lessonOfTheDay && (
                  <PickCard heading={t('home.lessonOfTheDay')} pick={lessonOfTheDay} />
                )}
                {algoOfTheDay && <PickCard heading={t('home.algoOfTheDay')} pick={algoOfTheDay} />}
              </div>
            )}

            <UpdatesCard brief />
          </div>
        </div>

        <DashboardNotices />
      </div>
    );
  }

  // A visitor gets the landing page on the same address
  return <LandingPage />;
}

/* ── Helper Components ── */

/* ── Continue ── */

// The lesson the student opened last, alone on a tint of the accent: a ring
// of how far along its course is (`ProgressRing`) beside the course and its
// place in it, its title big, Continue, and the three lessons opened before it.
// The title follows the screen's height and the side's width (`cqw`), so a
// long word still fits a phone's column whole
function ContinueSide({
  courseKey,
  courseTitle,
  slug,
  title,
  pct,
  at,
  total,
  recent,
}: {
  courseKey: string;
  courseTitle: string;
  slug: string;
  title: string;
  pct: number;
  at: number;
  total: number;
  recent: { courseKey: string; slug: string; title: string }[];
}) {
  const { t } = useTranslation();
  return (
    <section
      aria-label={t('home.continueWhereLeftOff')}
      className="@container flex-1 flex flex-col justify-center gap-[clamp(14px,2.6vh,28px)]"
    >
      <span className="flex items-center gap-4">
        <ProgressRing pct={pct} label={t('courses.percentComplete', { pct })} />
        <span className="text-[16px] text-[var(--text2)]">
          {t('home.split.position', { course: courseTitle, at, total })}
        </span>
      </span>
      <h2 className="m-0 text-[clamp(28px,min(7vh,10cqw),76px)] leading-[1.02] font-extrabold tracking-[-0.045em] break-words line-clamp-2">
        {title}
      </h2>
      <div className="pt-1">
        <Link
          to={`/lesson/${courseKey}/${slug}`}
          className="btn btn-primary btn-lg no-underline gap-2.5"
        >
          {t('courses.continue')}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
      {recent.length > 0 && (
        <div className="flex flex-col gap-2.5 pt-[clamp(8px,2vh,24px)]">
          <h3 className="section-label">{t('home.recentlyAccessed')}</h3>
          <ul className="m-0 p-0 list-none flex flex-col gap-1.5">
            {recent.map((l) => (
              <li key={`${l.courseKey}/${l.slug}`} className="text-[15px] truncate">
                <Link
                  to={`/lesson/${l.courseKey}/${l.slug}`}
                  className="no-underline text-[var(--accent)] hover:text-[var(--accent-light)]"
                >
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// How far along the course is, as a ring with the percent in it
function ProgressRing({ pct, label }: { pct: number; label: string }) {
  const r = 26;
  const length = 2 * Math.PI * r;
  return (
    <span role="img" aria-label={label} className="relative w-16 h-16 shrink-0">
      <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--surface2)" strokeWidth="5" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={length * (1 - pct / 100)}
          opacity={pct === 0 ? 0 : 1}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <span
        className="absolute inset-0 flex items-center justify-center text-[14px] font-semibold tabular-nums"
        aria-hidden="true"
      >
        {pct}%
      </span>
    </span>
  );
}

/* ── Today ── */

// The lesson or the algorithm of the day, with no frame: what it is over its
// course's mark, the course and the title, and the XP it gives or that it's
// done; the whole card opens the lesson
function PickCard({ heading, pick }: { heading: string; pick: ResolvedPick }) {
  const { t } = useTranslation();
  return (
    <Link
      to={`/lesson/${pick.courseKey}/${pick.slug}`}
      className="group flex flex-col gap-3 no-underline text-[var(--text)]"
    >
      <span className="flex items-center justify-between gap-2">
        <h3 className="section-label">{heading}</h3>
        {pick.completed && (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--success)] bg-[var(--success)]/15 px-2 py-0.5 rounded-full">
            <Check size={11} strokeWidth={3} aria-hidden="true" />
            {t('home.completed')}
          </span>
        )}
      </span>
      <span className="flex items-center gap-3">
        <CourseMark courseKey={pick.courseKey} size={36} />
        <span className="flex-1 min-w-0">
          <span className="block text-[11px] text-[var(--text3)] truncate">{pick.courseTitle}</span>
          <span className="block text-[15px] font-bold leading-snug line-clamp-2 group-hover:text-[var(--accent-light)] transition-colors">
            {pick.title}
          </span>
        </span>
      </span>
      {!pick.completed && pick.xp !== null && (
        <span className="text-[12px] font-semibold text-[var(--accent)]">
          {t('common.xpReward', { xp: pick.xp })}
        </span>
      )}
    </Link>
  );
}
