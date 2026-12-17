import type { TFunction } from 'i18next';
import {
  CODE_LANGUAGES,
  WEB_COURSE_KEYS,
  isBeta,
  isMultiLanguage,
  progressPct,
  xpForCourse,
  xpForLesson,
} from '@cyberstars/shared/constants';
import type { Course } from '@cyberstars/shared/lesson';
import type { CourseProgress } from '@cyberstars/shared/progress';
import { courseMeta } from '../../constants/courses';
import { continueSlug } from './continueSlug';

// A lesson in a course's list, numbered by its place in the whole course
export interface Chapter {
  name: string;
  slug: string;
  number: number;
  xp: number;
  done: boolean;
}

export interface CourseData {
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

// What a course's card and its drawer show, from the course and the student's progress in it
export function buildCourseData(
  course: Course,
  progress: CourseProgress | undefined,
  t: TFunction,
): CourseData {
  const doneSet = new Set((progress?.lessons ?? []).filter((l) => l.completed).map((l) => l.slug));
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
    progress: progressPct(progress?.completed ?? 0, progress?.total ?? course.lessons.length),
    desc: t(`courses.descriptions.${course.key}`, { defaultValue: course.description }),
    chapters,
    parts:
      course.parts?.map((part) => ({
        key: part.key,
        name: part.title,
        chapters: part.lessons.flatMap((slug) => bySlug.get(slug) ?? []),
      })) ?? null,
    continueSlug: continueSlug(course.lessons, progress?.lessons),
  };
}
