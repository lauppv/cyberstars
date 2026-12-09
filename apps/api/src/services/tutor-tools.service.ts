import path from 'path';
import { courses, lessons } from '@cyberstars/content/curriculum';
import { lessonTitlesRo } from '@cyberstars/content/curriculum-ro';
import { PROJECTS_DIR } from '@cyberstars/content/paths';
import { isAdmin, type UserRole } from '@cyberstars/shared/auth';
import { canAccessFeature, type FeatureKey } from '@cyberstars/shared/features';
import { isClosedCourse } from '@cyberstars/shared/constants';
import {
  PROJECTS,
  PROJECT_LANGUAGES,
  PROJECT_XP,
  findProject,
  type ProjectDifficulty,
  type ProjectLanguage,
} from '@cyberstars/shared/projects';
import { localizeProject, projectLang } from '@cyberstars/shared/projects-ro';
import { contentDir, readLocalized } from './paths.js';

// What the tutor can look up while it answers: the lessons and algorithm
// challenges, the projects (their statements only, never a solution or a
// test) and the app's pages. The model asks for these through tool calls;
// tutor.service runs them.

type Lang = 'en' | 'ro';

const SEARCH_RESULTS = 6;

// Little words that sit in every statement and would rank lessons at random.
const STOP_WORDS = new Set([
  'the',
  'and',
  'of',
  'to',
  'in',
  'is',
  'how',
  'what',
  'which',
  'do',
  'does',
  'de',
  'la',
  'si',
  'sau',
  'cu',
  'pe',
  'din',
  'un',
  'ce',
  'care',
  'cum',
  'este',
]);
const STATEMENT_MAX_CHARS = 8_000;

interface CatalogEntry {
  courseKey: string;
  slug: string;
  title: string;
  titleRo?: string;
  course: string;
  kind: 'lesson' | 'challenge';
  link: string;
  titleWords: string[];
  // How often each word appears in the statement, English and Romanian together,
  // so a search finds a lesson whichever language the model searches in.
  textWords: Map<string, number>;
}

// Lower case without diacritics, so "buclă" finds "bucla" and the other way.
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

function words(text: string): string[] {
  return normalize(text).match(/[\p{L}\p{N}_]+/gu) ?? [];
}

let catalog: CatalogEntry[] | null = null;

// A closed course's lessons and the course itself stay unknown to the tutor
// until it opens
const openCourses = courses.filter((c) => !isClosedCourse(c.key));
const openLessons = lessons.filter((l) => !isClosedCourse(l.courseKey));

function getCatalog(): CatalogEntry[] {
  if (catalog) return catalog;
  const courseTitles = new Map(courses.map((c) => [c.key, c.title]));
  catalog = openLessons.map((l) => {
    const dir = contentDir(l.courseKey);
    const statement = [
      readLocalized(dir, `${l.slug}.md`, 'en'),
      readLocalized(dir, `${l.slug}.md`, 'ro'),
    ].join('\n');
    const textWords = new Map<string, number>();
    for (const w of words(statement)) textWords.set(w, (textWords.get(w) ?? 0) + 1);
    const course = courseTitles.get(l.courseKey) ?? l.courseKey;
    const titleRo = lessonTitlesRo[l.courseKey]?.[l.slug];
    return {
      courseKey: l.courseKey,
      slug: l.slug,
      title: l.title,
      titleRo,
      course,
      kind: l.courseKey.startsWith('algo-') ? 'challenge' : 'lesson',
      link: `/lesson/${l.courseKey}/${l.slug}`,
      titleWords: words(`${l.title} ${titleRo ?? ''} ${l.slug} ${course}`),
      textWords,
    };
  });
  return catalog;
}

interface LessonHit {
  title: string;
  course: string;
  kind: 'lesson' | 'challenge';
  link: string;
}

// The title the student sees on the page, so the tutor names a lesson the same
function hit(entry: CatalogEntry, lang: Lang): LessonHit {
  const title = lang === 'ro' ? (entry.titleRo ?? entry.title) : entry.title;
  return { title, course: entry.course, kind: entry.kind, link: entry.link };
}

// A word in the title counts far more than one in the text. A query word matches
// any word it starts, so "loop" finds "loops" and "recurs" finds "recursion".
export function searchLessons(query: string, lang: Lang = 'en'): LessonHit[] {
  const terms = [...new Set(words(query).filter((w) => w.length >= 2 && !STOP_WORDS.has(w)))];
  if (terms.length === 0) return [];
  const scored = getCatalog().map((entry) => {
    let score = 0;
    for (const term of terms) {
      if (entry.titleWords.some((w) => w.startsWith(term))) score += 5;
      let inText = 0;
      for (const [w, n] of entry.textWords) if (w.startsWith(term)) inText += n;
      score += Math.min(inText, 5);
    }
    return { entry, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, SEARCH_RESULTS)
    .map((s) => hit(s.entry, lang));
}

interface LessonStatement extends LessonHit {
  statement: string;
}

// Only a lesson the curriculum lists can be read, so a made-up slug never
// reaches the disk. Reads <slug>.md alone: no solution, no tests.
export function readLesson(courseKey: string, slug: string, lang: Lang): LessonStatement | null {
  const entry = getCatalog().find((e) => e.courseKey === courseKey && e.slug === slug);
  if (!entry) return null;
  return { ...hit(entry, lang), statement: readStatement(courseKey, slug, lang) };
}

// A multi-language course's lesson is read in the language given, Python
// without one.
function readStatement(courseKey: string, slug: string, lang: Lang, language?: string): string {
  return readLocalized(contentDir(courseKey, language), `${slug}.md`, lang).slice(
    0,
    STATEMENT_MAX_CHARS,
  );
}

// The lesson a lesson chat is about. Only one the curriculum lists, so a
// made-up slug never reaches the disk.
export function lessonStatement(
  courseKey: string,
  slug: string,
  lang: Lang,
  language?: string,
): { title: string; statement: string } | null {
  const lesson = lessons.find((l) => l.courseKey === courseKey && l.slug === slug);
  if (!lesson) return null;
  // The title the page shows, as search_lessons and read_lesson give it
  const title = lang === 'ro' ? (lessonTitlesRo[courseKey]?.[slug] ?? lesson.title) : lesson.title;
  return { title, statement: readStatement(courseKey, slug, lang, language) };
}

interface PageInfo {
  link: string;
  name: string;
  about: string;
}

// The project languages by name, for what the tutor reads about Projects
const PROJECT_LANGUAGE_NAMES: Record<ProjectLanguage, string> = {
  python: 'Python',
  c: 'C',
  java: 'Java',
  linux: 'Linux',
};

// "a, b or c"
function orList(items: readonly (string | number)[]): string {
  return items.length < 2
    ? items.join('')
    : `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`;
}

// The projects' languages, "Python, C, Java or Linux"
export const PROJECT_LANGUAGES_TEXT = orList(
  PROJECT_LANGUAGES.map((l) => PROJECT_LANGUAGE_NAMES[l]),
);

const PAGES: (PageInfo & { feature?: FeatureKey; adminOnly?: boolean })[] = [
  { link: '/', name: 'Dashboard', about: "the student's home: progress and today's picks" },
  { link: '/courses', name: 'Courses', about: 'every course and its lessons' },
  { link: '/algorithms', name: 'Algorithms', about: 'algorithm challenges in Python, Java and C' },
  {
    link: '/projects',
    name: 'Projects',
    about: `real programs in ${PROJECT_LANGUAGES_TEXT}, each built step by step, from an empty file or, for Linux, in a terminal with the files the story starts from; the student ticks the steps as notes for themselves, and passing the project's Run Tests finishes it, worth ${orList(Object.values(PROJECT_XP))} XP by difficulty; listed with list_projects`,
    feature: 'projects',
  },
  { link: '/almanac', name: 'Almanac', about: 'short reads on the history of computing' },
  {
    link: '/laniakea',
    name: 'Laniakea',
    about:
      'a space game: each Python lesson finished is a planet, conquered with a 10-question test on it and kept with recaps after 1 to 64 days; opens once the first six Python lessons are done, which make one planet, First steps',
  },
  {
    link: '/forum',
    name: 'Forum',
    about: 'ask and answer questions with other students',
    feature: 'forum',
  },
  {
    link: '/messages',
    name: 'Messages',
    about: 'direct messages with other students',
    feature: 'messaging',
  },
  {
    link: '/connections',
    name: 'Connections',
    about: 'the people the student is connected with',
    feature: 'connections',
  },
  {
    link: '/leaderboard',
    name: 'Leaderboard',
    about: 'students ranked by XP',
    feature: 'leaderboard',
  },
  { link: '/profile', name: 'Profile', about: 'level, XP, badges and activity' },
  {
    link: '/settings',
    name: 'Settings',
    about: 'profile details, password, language and privacy',
  },
  {
    link: '/usage',
    name: 'Usage',
    about: 'how many Show Solution reveals and tutor messages are left',
  },
  { link: '/rules', name: 'Rules', about: 'community rules and how the app uses data' },
  { link: '/support', name: 'Support', about: 'open a ticket to get help from the team' },
  { link: '/admin', name: 'Admin', about: 'platform statistics', adminOnly: true },
];

interface CourseInfo {
  title: string;
  link: string;
  lessons: number;
  about: string;
}

interface AppMap {
  pages: PageInfo[];
  courses: CourseInfo[];
}

// Every course a student can take, with what it teaches here, so the tutor
// recommends one by what CyberStars covers and not by what the language is
// known for elsewhere
export function listCourses(): CourseInfo[] {
  return openCourses.map((c) => ({
    title: c.title,
    link: c.key.startsWith('algo-')
      ? `/algorithms/${c.key.replace('algo-', '')}`
      : `/courses/${c.key}`,
    lessons: lessons.filter((l) => l.courseKey === c.key).length,
    about: c.description,
  }));
}

// Pages this student can open, the same rules the sidebar uses: a preview page
// only for those let in, the Admin page only for admins. The space explorer is
// left out, as everywhere in the UI.
export function listPages(role: UserRole | undefined, isProd: boolean): AppMap {
  const pages = PAGES.filter(
    (p) =>
      (!p.feature || canAccessFeature(p.feature, role, isProd)) && (!p.adminOnly || isAdmin(role)),
  ).map(({ link, name, about }) => ({ link, name, about }));
  return { pages, courses: listCourses() };
}

// A project students build in Projects (packages/shared/projects.ts), in the
// student's language when the project has it (packages/shared/projects-ro.ts)
interface ProjectInfo {
  title: string;
  language: string;
  difficulty: ProjectDifficulty;
  link: string;
  about: string;
}

// Longer than a lesson's: a project's story, input and output come whole
const PROJECT_MAX_CHARS = 12_000;

function projectInfo(project: (typeof PROJECTS)[number], lang: Lang): ProjectInfo {
  const p = localizeProject(project, lang);
  return {
    title: p.title,
    language: p.language,
    difficulty: p.difficulty,
    link: `/projects/${p.language}/${p.slug}`,
    about: p.summary,
  };
}

// The model may write "Python" or " c"
function projectLanguage(language: string): ProjectLanguage | null {
  const key = language.trim().toLowerCase();
  return (PROJECT_LANGUAGES as readonly string[]).includes(key) ? (key as ProjectLanguage) : null;
}

// The projects, a language's only when one is given, in the order the page
// lists them, so the tutor suggests one that fits what the student knows. No
// steps here: read_project gives them for the one picked. Null for a language
// with no projects, so the tutor hears so instead of an empty list.
export function listProjects(language?: string, lang: Lang = 'en'): ProjectInfo[] | null {
  const info = (p: (typeof PROJECTS)[number]) => projectInfo(p, lang);
  if (!language?.trim()) return PROJECTS.map(info);
  const key = projectLanguage(language);
  return key ? PROJECTS.filter((p) => p.language === key).map(info) : null;
}

// Only a project the catalog lists can be read, so a made-up slug never
// reaches the disk. Reads <slug>.md alone: no solution, no tests.
export function readProject(
  language: string,
  slug: string,
  lang: Lang = 'en',
): (ProjectInfo & { steps: string[]; statement: string }) | null {
  const key = projectLanguage(language);
  const project = key && findProject(key, slug);
  if (!project) return null;
  const statement = readLocalized(
    path.join(PROJECTS_DIR, project.language),
    `${project.slug}.md`,
    projectLang(project, lang),
  );
  return {
    ...projectInfo(project, lang),
    steps: localizeProject(project, lang).steps.map((step) => step.title),
    statement: statement.slice(0, PROJECT_MAX_CHARS),
  };
}
