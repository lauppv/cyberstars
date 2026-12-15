import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
  isMultiLanguage,
} from '@cyberstars/shared/constants';
import { fetchLessonCode } from '../services/lessonService';
import { getSavedCode } from '../services/progressService';
import { useCodeLanguage } from './useCodeLanguage';

// How many lines of a lesson's code the dashboard shows
const LINES = 6;

// A terminal lesson has no code, and a web lesson's is a site of several files
function hasOneFile(courseKey: string): boolean {
  return (
    !(TERMINAL_COURSE_KEYS as readonly string[]).includes(courseKey) &&
    !WEB_COURSE_KEYS.includes(courseKey)
  );
}

// The first `count` lines from the first one with something on it
export function firstLines(code: string, count: number): string {
  const lines = code.replace(/\r/g, '').split('\n');
  const start = lines.findIndex((line) => line.trim() !== '');
  if (start === -1) return '';
  return lines
    .slice(start, start + count)
    .map((line) => line.trimEnd())
    .join('\n')
    .trimEnd();
}

// The top of the code a lesson's editor would open with: what the student
// saved there, or the lesson's starter when nothing is. Null while it loads,
// when neither can be read and for a lesson without one file of code
export function useCodePreview(courseKey?: string, lessonSlug?: string): string | null {
  const { i18n } = useTranslation();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  const [picked] = useCodeLanguage();
  const language = courseKey && isMultiLanguage(courseKey) ? picked : undefined;
  const key =
    courseKey && lessonSlug && hasOneFile(courseKey)
      ? `${courseKey}/${lessonSlug}/${language ?? ''}/${lang}`
      : null;
  const [loaded, setLoaded] = useState<{ key: string; code: string } | null>(null);

  useEffect(() => {
    if (!key || !courseKey || !lessonSlug) return;
    let cancelled = false;
    const load = async () => {
      const saved = await getSavedCode(courseKey, lessonSlug, language).then(
        (res) => res.code,
        () => null,
      );
      const code = saved?.trim()
        ? saved
        : await fetchLessonCode(courseKey, lessonSlug, lang, language).catch(() => '');
      if (!cancelled) setLoaded({ key, code: firstLines(code, LINES) });
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [key, courseKey, lessonSlug, lang, language]);

  return loaded?.key === key && loaded.code ? loaded.code : null;
}
