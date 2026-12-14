import fs from 'fs';
import path from 'path';
import {
  ALL_COURSE_KEYS,
  EMBEDDED_COURSE_KEYS,
  TERMINAL_COURSE_KEYS,
  WEB_COURSE_KEYS,
  isCodeLanguage,
} from '@cyberstars/shared/constants';
import { courseDir } from '@cyberstars/content/paths';
import { AppError } from '@cyberstars-framework/server-kit/errors';

// A closed course is still a real one: its lessons open by their address
const VALID_COURSE_KEYS = new Set<string>([
  ...ALL_COURSE_KEYS,
  ...TERMINAL_COURSE_KEYS,
  ...WEB_COURSE_KEYS,
  ...EMBEDDED_COURSE_KEYS,
]);

// Single source of truth for "is this a real course key", used by content path
// resolution and by progress writes/reads to reject garbage course keys.
export function assertValidCourse(courseKey: string): void {
  if (!VALID_COURSE_KEYS.has(courseKey)) {
    throw new AppError(400, 'Invalid course');
  }
}

// `language` picks the folder of a multi-language course (Python without one);
// other courses have one folder and ignore it.
export function contentDir(courseKey: string, language?: string): string {
  assertValidCourse(courseKey);
  if (language !== undefined && !isCodeLanguage(language)) {
    throw new AppError(400, 'Invalid language');
  }
  return courseDir(courseKey, language);
}

// A lesson is judge-completable iff it ships an EN <slug>-tests.json, the same
// definition the static-content generator uses to emit `hasTests` into
// curriculum.json (on a multi-language course, the Python one, which the
// generator makes sure every language has). Untested lessons are false.
export function hasTestsFile(courseKey: string, slug: string): boolean {
  return fs.existsSync(path.join(contentDir(courseKey), `${slug}-tests.json`));
}

// Read a lesson file with Romanian fallback: prefer ro/<name> when lang=ro and it
// exists, else the English source. Returns '' when the file is absent.
export function readLocalized(dir: string, name: string, lang: 'en' | 'ro'): string {
  if (lang === 'ro') {
    const roPath = path.join(dir, 'ro', name);
    if (fs.existsSync(roPath)) return fs.readFileSync(roPath, 'utf8');
  }
  const enPath = path.join(dir, name);
  return fs.existsSync(enPath) ? fs.readFileSync(enPath, 'utf8') : '';
}
