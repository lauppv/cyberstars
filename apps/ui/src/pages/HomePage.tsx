import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAuth, wasSignedIn } from '../context/AuthContext';
import { Topbar } from '../components/layout/Topbar';
import { PageLoading } from '../components/layout/PageContainer';
import {
  bucketByLocalDay,
  localDateStr,
  type DayCounts,
} from '../components/gamification/heatmap-utils';
import * as profileService from '../services/profileService';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import type { Course } from '@cyberstars/shared/lesson';
import { ProgressBar } from '../components/sets/ProgressBar';
import { useGamification } from '../hooks/useGamification';
import { ArrowRight } from 'lucide-react';
import {
  LISTED_COURSE_KEYS,
  isClosedCourse,
  progressPct,
  xpForLesson,
  dailyBonusXp,
} from '@cyberstars/shared/constants';
import { UpdateLine } from '../components/updates/UpdateLine';
import { DashboardNotices } from '../components/notifications/DashboardNotices';
import { LandingPage } from './LandingPage';
import { fetchDaily } from '../services/dailyService';
import type { DailyResponse } from '@cyberstars/shared/daily';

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
    const bonusRatio = daily?.bonusRatio ?? 0;
    return (
      <div className="min-h-screen flex flex-col bg-transparent text-[var(--text)]">
        <Topbar />

        {/* Two halves: the lesson to continue on a tinted side of its own, and
          where the student stands and what today holds on the other */}
        <div className="flex-1 flex flex-wrap">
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

          <div className="flex-[42_1_380px] min-w-0 px-6 @3xl:px-12 py-10 @3xl:py-14 flex flex-col gap-11">
            <LevelBlock />
            <WeekBlock activityCounts={activityCounts} streak={streak} />

            {(lessonOfTheDay || algoOfTheDay) && (
              <section className="flex flex-col gap-5">
                <h2 className="section-label">{t('home.split.forToday')}</h2>
                {lessonOfTheDay && (
                  <PickBlock
                    heading={t('home.split.lessonOfTheDay', {
                      course: lessonOfTheDay.courseTitle,
                    })}
                    pick={lessonOfTheDay}
                    bonusRatio={bonusRatio}
                  />
                )}
                {algoOfTheDay && (
                  <PickBlock
                    heading={t('home.algoOfTheDay')}
                    pick={algoOfTheDay}
                    bonusRatio={bonusRatio}
                  />
                )}
              </section>
            )}

            <div className="mt-auto">
              <UpdateLine className="group w-full flex items-center gap-3 px-4 py-3.5 rounded-[var(--radius)] bg-[var(--surface)] border-none text-left text-[14px] text-[var(--text)] cursor-pointer hover:bg-[var(--surface2)] transition-colors" />
            </div>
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

// The lesson the student opened last fills its own half, on a tint of the
// accent: the course over it, its place in the course, its title big, how far
// along the course is (`ProgressBar`, its words over it), Continue, and the lessons opened before it at the foot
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
      className="flex-[58_1_560px] min-w-0 px-6 @3xl:px-14 py-10 @3xl:py-14 bg-[var(--accent-wash)] flex flex-col gap-7"
    >
      <span className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[var(--accent-light)]">
        {t('home.split.continueIn', { course: courseTitle })}
      </span>
      <div className="flex-1 flex flex-col justify-center gap-5 py-6">
        <span className="text-[16px] text-[var(--text2)]">
          {t('home.split.position', { at, total })}
        </span>
        <h2 className="m-0 text-[48px] @3xl:text-[76px] leading-[0.98] font-extrabold tracking-[-0.045em] break-words">
          {title}
        </h2>
        <ProgressBar
          pct={pct}
          color="var(--accent)"
          label={t('courses.percentComplete', { pct })}
          className="max-w-[520px] mt-2"
        />
        <div className="pt-1">
          <Link
            to={`/lesson/${courseKey}/${slug}`}
            className="btn btn-primary btn-lg no-underline gap-2.5"
          >
            {t('courses.continue')}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      {recent.length > 0 && (
        <div className="flex flex-wrap gap-x-7 gap-y-2 text-[13px]">
          <span className="text-[var(--text3)]">{t('home.split.alsoOpen')}</span>
          {recent.map((l) => (
            <Link
              key={`${l.courseKey}/${l.slug}`}
              to={`/lesson/${l.courseKey}/${l.slug}`}
              className="no-underline text-[var(--accent)] hover:text-[var(--accent-light)]"
            >
              {l.title}
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

/* ── Where the student stands ── */

// The level as a big number beside its title, the XP toward the next one and
// a bar of it, then the lessons done and the badges; the whole of it opens
// Progress
function LevelBlock() {
  const { t } = useTranslation();
  const g = useGamification();
  const badges = g.badges.filter((b) => b.earned).length;
  return (
    <Link to="/progress" className="flex items-center gap-6 no-underline text-[var(--text)] group">
      <span
        className="text-[72px] font-extrabold leading-[0.9] tracking-[-0.05em]"
        aria-label={t('level.label', { n: g.xp.level })}
      >
        {g.xp.level}
      </span>
      <span className="flex-1 min-w-0 flex flex-col gap-2">
        <span className="flex justify-between gap-3 text-[13px]">
          <span className="font-semibold truncate group-hover:text-[var(--accent-light)] transition-colors">
            {t(g.xp.titleKey)}
          </span>
          <span className="text-[var(--text3)] whitespace-nowrap">
            {t('home.split.xp', { xp: g.xp.xpIntoLevel, needed: g.xp.xpForLevelSpan })}
          </span>
        </span>
        <span
          className="h-1.5 rounded-full bg-[var(--surface2)] overflow-hidden"
          aria-hidden="true"
        >
          <span className="block h-full bg-[var(--accent)]" style={{ width: `${g.xp.xpPct}%` }} />
        </span>
        <span className="text-[12px] text-[var(--text3)]">
          {t('home.split.lessonsAndBadges', { lessons: g.totalCompleted, badges })}
        </span>
      </span>
    </Link>
  );
}

// The step of a day's tile by what was done in it
function weekStep(count: number): number {
  if (count === 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  return 3;
}

const WEEK_TILES = ['', 'bg-[#2b4256]', 'bg-[#46698a]', 'bg-[var(--accent)]'];

// This week, Monday to Sunday, a tile per day as bright as the day was busy:
// today outlined, the days still to come dashed; the days in a row above it
function WeekBlock({
  activityCounts,
  streak,
}: {
  activityCounts: Record<string, DayCounts>;
  streak: number | null;
}) {
  const { t, i18n } = useTranslation();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    const counts = activityCounts[localDateStr(d)] ?? {};
    const count = Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0);
    return {
      key: localDateStr(d),
      letter: d.toLocaleDateString(i18n.language, { weekday: 'narrow' }),
      name: d.toLocaleDateString(i18n.language, { weekday: 'long' }),
      step: weekStep(count),
      isToday: d.getTime() === today.getTime(),
      isFuture: d > today,
    };
  });
  return (
    <section className="flex flex-col gap-3.5">
      <div className="flex justify-between items-baseline gap-3">
        <h2 className="section-label">{t('home.split.thisWeek')}</h2>
        {streak !== null && streak > 0 && (
          <span className="text-[13px] text-[var(--warning)]">
            {t('home.split.streak', { count: streak })}
          </span>
        )}
      </div>
      <ol className="m-0 p-0 list-none flex gap-2">
        {days.map((d) => (
          <li key={d.key} className="flex-1 flex flex-col items-center gap-2" aria-label={d.name}>
            <span
              className={`w-full h-11 rounded-[var(--radius-sm)] box-border ${
                d.isFuture
                  ? 'border border-dashed border-[var(--border)]'
                  : d.step === 0
                    ? 'bg-[var(--surface)]'
                    : WEEK_TILES[d.step]
              } ${d.isToday ? 'outline-2 outline outline-[var(--accent)] outline-offset-0' : ''}`}
            />
            <span className="text-[11px] text-[var(--text3)]" aria-hidden="true">
              {d.letter}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ── Today ── */

// The lesson or the algorithm of the day: what it is, its title big, and the
// XP it gives today or that it's done; the whole of it opens the lesson
function PickBlock({
  heading,
  pick,
  bonusRatio,
}: {
  heading: string;
  pick: ResolvedPick;
  bonusRatio: number;
}) {
  const { t } = useTranslation();
  return (
    <Link
      to={`/lesson/${pick.courseKey}/${pick.slug}`}
      className="group flex flex-col gap-1 no-underline text-[var(--text)]"
    >
      <span className="text-[12px] text-[var(--text3)]">{heading}</span>
      <span className="flex justify-between items-baseline gap-4">
        <span className="text-[20px] font-bold tracking-[-0.01em] leading-snug group-hover:text-[var(--accent-light)] transition-colors">
          {pick.title}
        </span>
        <span className="text-[13px] whitespace-nowrap text-[var(--success)]">
          {pick.completed
            ? t('home.completed')
            : pick.xp !== null &&
              t('common.xpReward', { xp: pick.xp }) +
                (bonusRatio > 0
                  ? ` · ${t('home.dailyBonusToday', { pct: Math.round(bonusRatio * 100) })}`
                  : '')}
        </span>
      </span>
    </Link>
  );
}
