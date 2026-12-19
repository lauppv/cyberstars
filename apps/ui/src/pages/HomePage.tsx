import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { useAuth, wasSignedIn } from '../context/AuthContext';
import { Topbar } from '../components/layout/Topbar';
import { PageLoading } from '../components/layout/PageContainer';
import { ActivityHeatmap } from '../components/gamification/ActivityHeatmap';
import { bucketByLocalDay, type DayCounts } from '../components/gamification/heatmap-utils';
import * as profileService from '../services/profileService';
import { useCurriculum } from '../context/CurriculumContext';
import { useAllProgress } from '../context/ProgressContext';
import type { Course } from '@cyberstars/shared/lesson';
import { useGamification } from '../hooks/useGamification';
import { ArrowRight, Award, BookCheck, Flame } from 'lucide-react';
import {
  LISTED_COURSE_KEYS,
  isClosedCourse,
  progressPct,
  xpForLesson,
  dailyBonusXp,
} from '@cyberstars/shared/constants';
import { UpdatesCard } from '../components/updates/UpdatesCard';
import { StoryMeta } from './StoryMeta';
import { fetchAlmanacSlugs, fetchAlmanacArticle } from '../services/almanacService';
import type { AlmanacArticle } from '@cyberstars/shared/almanac';
import { DashboardNotices } from '../components/notifications/DashboardNotices';
import { LandingPage } from './LandingPage';
import { fetchDaily } from '../services/dailyService';
import type { DailyResponse } from '@cyberstars/shared/daily';

const TODAY_SEED = Math.floor(Date.now() / 86400000);

// The dashboard's heatmap covers the year, which fills its row
const HEATMAP_MONTHS = 12;

// A half of the dashboard: its spacing grows and shrinks with the screen's
// height, so both fit it; a screen too short for them scrolls the half alone
const HALF =
  'min-w-0 @4xl:min-h-0 @4xl:overflow-y-auto px-6 @3xl:px-12 py-[clamp(20px,4.5vh,56px)] flex flex-col justify-between gap-[clamp(18px,3.2vh,40px)]';

function seededPick<T>(items: T[], count: number, seed: number): T[] {
  const indices = items.map((_, i) => i);
  let s = seed;
  for (let i = indices.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.slice(0, count).map((i) => items[i]);
}

interface ResolvedPick {
  courseKey: string;
  courseTitle: string;
  slug: string;
  title: string;
  completed: boolean;
  xp: number | null;
}

export function HomePage() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  const { isLoggedIn, isLoading, user } = useAuth();
  const [almanacHighlights, setAlmanacHighlights] = useState<AlmanacArticle[] | null>(null);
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

  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    fetchAlmanacSlugs()
      .then((slugs) =>
        Promise.all(seededPick(slugs, 3, TODAY_SEED).map((s) => fetchAlmanacArticle(s, lang))),
      )
      .then((articles) => {
        if (!cancelled) setAlmanacHighlights(articles);
      })
      .catch(() => {
        if (!cancelled) setAlmanacHighlights([]);
      });
    return () => {
      cancelled = true;
    };
  }, [isLoggedIn, lang]);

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

        {/* Two halves, each as tall as the screen under the topbar so the
          whole dashboard fits without scrolling: the lesson to continue and
          the year's activity on a tinted side, where the student stands, what
          today holds, the updates and the Almanac's stories on the other; one
          under the other where the page is narrow */}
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
            <ActivityHeatmap activityCounts={activityCounts} months={HEATMAP_MONTHS} />
          </div>

          <div className={`${HALF} @4xl:flex-[44_1_0%] @4xl:border-l border-[var(--border)]`}>
            <LevelBlock streak={streak} />

            {(lessonOfTheDay || algoOfTheDay) && (
              <section className="flex flex-col gap-[clamp(10px,1.8vh,20px)]">
                <h2 className="section-label">{t('home.split.forToday')}</h2>
                {lessonOfTheDay && (
                  <PickBlock
                    heading={t('home.split.lesson', { course: lessonOfTheDay.courseTitle })}
                    pick={lessonOfTheDay}
                    bonusRatio={bonusRatio}
                  />
                )}
                {algoOfTheDay && (
                  <PickBlock
                    heading={t('home.split.algo')}
                    pick={algoOfTheDay}
                    bonusRatio={bonusRatio}
                  />
                )}
              </section>
            )}

            {/* The updates take what height the half has left, so it never
              runs past the screen */}
            <UpdatesCard size="flex-1 min-h-[150px] max-h-[280px]" />
            {almanacHighlights?.length !== 0 && <AlmanacList articles={almanacHighlights} />}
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

// The lesson the student opened last fills its own half, on a tint of the
// accent: the course over it, its place in the course, its title big, how far
// along the course is (`ProgressRing`, beside its place), Continue, and the
// lessons opened before it at the foot, each with how long ago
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
  recent: { courseKey: string; slug: string; title: string; lastAccessedAt: string }[];
}) {
  const { t } = useTranslation();
  return (
    <section
      aria-label={t('home.continueWhereLeftOff')}
      className="flex-1 flex flex-col gap-[clamp(14px,2.6vh,28px)]"
    >
      <span className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[var(--accent-light)]">
        {courseTitle}
      </span>
      <div className="flex-1 flex flex-col justify-center gap-[clamp(10px,2vh,20px)]">
        <span className="flex items-center gap-4">
          <ProgressRing pct={pct} label={t('courses.percentComplete', { pct })} />
          <span className="text-[16px] text-[var(--text2)]">
            {t('home.split.position', { at, total })}
          </span>
        </span>
        <h2 className="m-0 text-[clamp(36px,7vh,76px)] leading-[1.02] font-extrabold tracking-[-0.045em] break-words line-clamp-2">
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
      </div>
      {recent.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <h3 className="section-label">{t('home.recentlyAccessed')}</h3>
          <ul className="m-0 p-0 list-none flex flex-wrap gap-x-8 gap-y-2">
            {recent.map((l) => (
              <li
                key={`${l.courseKey}/${l.slug}`}
                className="flex items-baseline gap-2 text-[14px]"
              >
                <Link
                  to={`/lesson/${l.courseKey}/${l.slug}`}
                  className="no-underline text-[var(--accent)] hover:text-[var(--accent-light)]"
                >
                  {l.title}
                </Link>
                <span className="text-[12px] text-[var(--text3)]">
                  {formatTimeAgo(l.lastAccessedAt, t)}
                </span>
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

/* ── Where the student stands ── */

// The level as a big number beside its title, the XP toward the next one and
// a bar of it (the XP in its tooltip, the sidebar shows it already), then the
// days in a row, the lessons done and the badges, each after its icon, as the stats had them; the
// whole of it opens Progress
function LevelBlock({ streak }: { streak: number | null }) {
  const { t } = useTranslation();
  const g = useGamification();
  const badges = g.badges.filter((b) => b.earned).length;
  return (
    <Link to="/progress" className="flex items-center gap-6 no-underline text-[var(--text)] group">
      <span
        className="text-[clamp(48px,8vh,72px)] font-extrabold leading-[0.9] tracking-[-0.05em]"
        aria-label={t('level.label', { n: g.xp.level })}
      >
        {g.xp.level}
      </span>
      <span className="flex-1 min-w-0 flex flex-col gap-2">
        <span className="text-[13px] font-semibold truncate group-hover:text-[var(--accent-light)] transition-colors">
          {t(g.xp.titleKey)}
        </span>
        <span
          className="h-1.5 rounded-full bg-[var(--surface2)] overflow-hidden"
          title={t('home.split.xp', { xp: g.xp.xpIntoLevel, needed: g.xp.xpForLevelSpan })}
        >
          <span className="block h-full bg-[var(--accent)]" style={{ width: `${g.xp.xpPct}%` }} />
        </span>
        <span className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--text2)]">
          {streak !== null && (
            <span className="flex items-center gap-1.5">
              <Flame size={14} className="text-[var(--accent)]" aria-hidden="true" />
              {t('home.split.streak', { count: streak })}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <BookCheck size={14} className="text-[var(--accent)]" aria-hidden="true" />
            {t('home.split.lessons', { count: g.totalCompleted })}
          </span>
          <span className="flex items-center gap-1.5">
            <Award size={14} className="text-[var(--accent)]" aria-hidden="true" />
            {t('home.split.badges', { count: badges })}
          </span>
        </span>
      </span>
    </Link>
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
        <span className="text-[18px] font-bold tracking-[-0.01em] leading-snug line-clamp-2 group-hover:text-[var(--accent-light)] transition-colors">
          {pick.title}
        </span>
        <span className="text-[13px] whitespace-nowrap text-[var(--success)]">
          {pick.completed
            ? t('home.completed')
            : pick.xp !== null &&
              t('common.xpReward', { xp: pick.xp }) +
                (bonusRatio > 0
                  ? ` · ${t('home.split.bonus', { pct: Math.round(bonusRatio * 100) })}`
                  : '')}
        </span>
      </span>
    </Link>
  );
}

/* ── From the Almanac ── */

// Three of the Almanac's stories, the same three all day, one under another:
// each its title, its topic and year with how long it takes to read, and,
// where the screen is tall enough, its first lines; while they load, three
// faint lines hold their place
function AlmanacList({ articles }: { articles: AlmanacArticle[] | null }) {
  const { t } = useTranslation();
  return (
    <section className="flex flex-col gap-3">
      <h2 className="section-label">{t('home.fromAlmanac')}</h2>
      <ul className="m-0 p-0 list-none flex flex-col">
        {(articles ?? [null, null, null]).map((a, i) =>
          a ? (
            <li key={a.slug} className="border-t border-[var(--border)] first:border-t-0">
              <Link
                to={`/almanac/${a.slug}`}
                className="group flex flex-col gap-1 py-[clamp(6px,1.2vh,12px)] no-underline text-[var(--text)]"
              >
                <span className="text-[15px] font-semibold leading-snug truncate group-hover:text-[var(--accent-light)] transition-colors">
                  {a.title}
                </span>
                <span className="hidden [@media(min-height:880px)]:block text-[13px] leading-relaxed text-[var(--text2)] line-clamp-1">
                  {a.excerpt}
                </span>
                <span className="flex gap-1.5 text-[12px] text-[var(--text3)]">
                  <StoryMeta card={a} />
                  <span>· {t('home.readTime', { time: a.readTime })}</span>
                </span>
              </Link>
            </li>
          ) : (
            <li
              key={i}
              className="h-12 border-t border-[var(--border)] first:border-t-0 animate-pulse"
            />
          ),
        )}
      </ul>
    </section>
  );
}
