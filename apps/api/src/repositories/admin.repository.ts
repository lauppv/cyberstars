import type { Prisma } from '@prisma/client';
import { prisma } from '../config/db.js';
import { BOT_EMAIL_ENDINGS, PEOPLE } from './user.repository.js';
import {
  ALL_COURSE_KEYS,
  EMBEDDED_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  TOUR_LESSON,
  WEB_COURSE_KEYS,
} from '@cyberstars/shared/constants';
import type { AdminUserStats, AdminProgressStats, AdminTutorStats } from '@cyberstars/shared/admin';

function daysAgo(days: number): Date {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

// Students only, like every number on the admin page (see PEOPLE), except
// Total, byRole and emailVerified, which count every account: the founder,
// the admins and our test accounts too
export async function userStats(): Promise<AdminUserStats> {
  const [total, students, newLast7Days, newLast30Days, founders, admins, bots, emailVerified] =
    await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: PEOPLE }),
      prisma.user.count({ where: { ...PEOPLE, createdAt: { gte: daysAgo(7) } } }),
      prisma.user.count({ where: { ...PEOPLE, createdAt: { gte: daysAgo(30) } } }),
      prisma.user.count({ where: { role: 'FOUNDER' } }),
      prisma.user.count({ where: { role: 'ADMIN' } }),
      prisma.user.count({
        where: { role: 'USER', OR: BOT_EMAIL_ENDINGS.map((endsWith) => ({ email: { endsWith } })) },
      }),
      prisma.user.count({ where: { emailConfirmedAt: { not: null } } }),
    ]);
  return {
    total,
    byRole: { FOUNDER: founders, ADMIN: admins, USER: students, BOT: bots },
    emailVerified,
    newLast7Days,
    newLast30Days,
  };
}

// The tour lesson is left out: every new account is held on it, so it would
// top every list and count everyone as having started Python.
const NOT_TOUR: Prisma.UserLessonProgressWhereInput = {
  NOT: { courseKey: TOUR_LESSON.courseKey, lessonSlug: TOUR_LESSON.slug },
};

export async function progressStats(): Promise<AdminProgressStats> {
  // Opening a lesson leaves a row (trackAccess), completing it marks the row
  const opened = { user: PEOPLE, ...NOT_TOUR };
  const completed = { ...opened, completed: true };
  const [totalCompletions, openers, finishers, completionCounts, lessonGroups] = await Promise.all([
    prisma.userLessonProgress.count({ where: completed }),
    prisma.userLessonProgress.groupBy({ by: ['courseKey', 'userId'], where: opened }),
    prisma.userLessonProgress.groupBy({ by: ['courseKey', 'userId'], where: completed }),
    prisma.userLessonProgress.groupBy({
      by: ['courseKey'],
      where: completed,
      _count: { _all: true },
    }),
    prisma.userLessonProgress.groupBy({
      by: ['courseKey', 'lessonSlug'],
      where: completed,
      _count: { _all: true },
      orderBy: { _count: { lessonSlug: 'desc' } },
      take: 10,
    }),
  ]);

  // groupBy on [courseKey, userId] yields one row per (course, student), so a
  // course's rows are its distinct students.
  const perCourse = (rows: { courseKey: string }[]) => {
    const counts = new Map<string, number>();
    for (const r of rows) counts.set(r.courseKey, (counts.get(r.courseKey) ?? 0) + 1);
    return counts;
  };
  const opens = perCourse(openers);
  const learners = perCourse(finishers);
  const completions = new Map(completionCounts.map((c) => [c.courseKey, c._count._all]));

  // Every course has a row, closed ones and ones nobody opened yet too, so a
  // course shows up with its zeros from the day it exists
  const courseKeys = new Set<string>([
    ...ALL_COURSE_KEYS,
    ...TERMINAL_COURSE_KEYS,
    ...WEB_COURSE_KEYS,
    ...EMBEDDED_COURSE_KEYS,
    ...opens.keys(),
  ]);
  const byCourse = [...courseKeys]
    .map((courseKey) => ({
      courseKey,
      opened: opens.get(courseKey) ?? 0,
      learners: learners.get(courseKey) ?? 0,
      completions: completions.get(courseKey) ?? 0,
    }))
    .sort((a, b) => b.opened - a.opened || b.completions - a.completions);

  const topLessons = lessonGroups.map((g) => ({
    courseKey: g.courseKey,
    lessonSlug: g.lessonSlug,
    completions: g._count._all,
  }));

  return { totalCompletions, byCourse, topLessons };
}

// How many messages students sent the tutor in the last 7 and 30 days; only
// USER accounts that aren't bots were ever counted.
export async function tutorStats(): Promise<AdminTutorStats> {
  const [promptsLast7Days, promptsLast30Days] = await Promise.all([
    prisma.tutorPrompt.count({ where: { createdAt: { gte: daysAgo(7) } } }),
    prisma.tutorPrompt.count({ where: { createdAt: { gte: daysAgo(30) } } }),
  ]);
  return { promptsLast7Days, promptsLast30Days };
}

// How many of these users are students
export async function countPeople(ids: number[]): Promise<number> {
  return prisma.user.count({ where: { id: { in: ids }, ...PEOPLE } });
}
