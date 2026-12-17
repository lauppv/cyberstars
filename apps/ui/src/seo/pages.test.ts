import { describe, it, expect, vi } from 'vitest';
import '../i18n';
import type { Course } from '@cyberstars/shared/lesson';
import type { AlmanacArticle } from '@cyberstars/shared/almanac';
import { buildPages, summary, type ContentSource, type Page } from './pages';
import { findProject } from '@cyberstars/shared/projects';
import { localizeProject } from '@cyberstars/shared/projects-ro';

const course = (key: string, title: string, slugs: string[]): Course => ({
  key,
  title,
  description: `About ${key}`,
  lessons: slugs.map((slug, i) => ({
    slug,
    title: slug === 'gpa' ? 'Easy · Student GPA' : slug,
    sortOrder: i + 1,
  })),
});

const article: AlmanacArticle = {
  slug: 'ada',
  cat: 'legends',
  title: 'Ada Lovelace',
  excerpt: 'The first programmer',
  fullText: 'One\n\nTwo',
  readTime: '3 min',
  year: '1843',
};

// Python has two lessons, "loops" only in English; Java one challenge
const source: ContentSource = {
  courses: [
    course('python', 'Python', ['print', 'loops']),
    course('algo-java', 'Java Algorithms', ['gpa']),
  ],
  lesson(courseKey, slug, lang) {
    if (lang === 'ro' && slug === 'loops') return null;
    const day = slug === 'loops' ? '2026-10-02' : '2026-10-01';
    return { text: `**${slug}** in ${lang}\n\nMore`, modified: day };
  },
  almanac: () => [{ ...article, fullText: undefined } as unknown as AlmanacArticle],
  article: (slug, lang) => (lang === 'en' ? { article, modified: '2026-09-30' } : null),
  // Two Python projects have their text, League Table in Romanian too, every
  // other project none
  project(language, slug, lang) {
    if (language !== 'python') return null;
    if (slug === 'league-table') {
      return lang === 'ro'
        ? { text: 'Liga\n\n## Citeste', modified: '2026-11-02' }
        : { text: 'League\n\n## Read', modified: '2026-11-01' };
    }
    if (slug === 'month-calendar' && lang === 'en')
      return { text: 'Calendar', modified: '2026-11-03' };
    return null;
  },
};

const pages = buildPages(source);
const page = (path: string) => pages.find((p) => p.path === path) as Page;

describe('the pre-rendered pages', () => {
  it('names a lesson from a template, in each language', () => {
    expect(page('/lesson/python/print').title).toBe(
      'print in Python: free lesson, no card | CyberStars',
    );
    expect(page('/ro/lesson/python/print').title).toBe(
      'print în Python: lecție gratuită, fără card | CyberStars',
    );
    expect(page('/lesson/python/print').description).toBe('Free, no card. print in en');
  });

  it('opens each course and challenge list description on free and no card', () => {
    const python = page('/courses/python');
    expect(python.description).toMatch(/^Free, no card\. The best place to start/);
    expect(python.description.length).toBeLessThanOrEqual(155);
    expect(page('/ro/courses/python').description).toMatch(/^Gratuit, fără card\. /);
    expect(page('/algorithms/java').description).toMatch(/^Free, no card\. /);
    expect(page('/ro/lesson/python/print').description).toBe('Gratuit, fără card. print in ro');
  });

  it('shows a course in its own words on its page and in the list', () => {
    const own = expect.stringMatching(/^The best place to start/);
    expect(page('/courses/python').view).toMatchObject({ description: own });
    expect(page('/courses').view).toMatchObject({ courses: [{ description: own }] });
  });

  it('leaves the difficulty out of a challenge and files it under its language', () => {
    const gpa = page('/lesson/algo-java/gpa');
    expect(gpa.title).toBe('Student GPA in Java: free challenge, no card | CyberStars');
    expect(gpa.breadcrumb.map((l) => l.path)).toEqual([
      '/algorithms',
      '/algorithms/java',
      '/lesson/algo-java/gpa',
    ]);
    expect(page('/algorithms/java').view).toMatchObject({
      kind: 'challenges',
      challenges: [{ path: '/lesson/algo-java/gpa', label: 'Student GPA' }],
    });
  });

  it('gives a page without a translation no Romanian twin', () => {
    expect(page('/lesson/python/loops').alternates).toEqual({ en: '/lesson/python/loops' });
    expect(page('/ro/lesson/python/loops')).toBeUndefined();
    expect(page('/lesson/python/print').alternates).toEqual({
      en: '/lesson/python/print',
      ro: '/ro/lesson/python/print',
    });
  });

  it('links each lesson to the ones beside it, in its own language', () => {
    expect(page('/lesson/python/print').view).toMatchObject({
      next: { path: '/lesson/python/loops' },
    });
    expect(page('/lesson/python/loops').view).toMatchObject({
      previous: { path: '/lesson/python/print' },
    });
    expect(page('/ro/lesson/python/print').view).not.toHaveProperty('next.path');
  });

  it('lists every lesson on its course page, dated by the newest one', () => {
    const python = page('/courses/python');
    expect(python.view).toMatchObject({
      kind: 'course',
      lessons: [{ path: '/lesson/python/print' }, { path: '/lesson/python/loops' }],
    });
    expect(python.lastmod).toBe('2026-10-02');
    expect(python.jsonLd).toMatchObject({ '@type': 'Course', name: 'Python', inLanguage: 'en' });
  });

  it('writes the landing page and the lists in both languages', () => {
    for (const path of ['/', '/courses', '/algorithms', '/almanac']) {
      const ro = path === '/' ? '/ro' : `/ro${path}`;
      expect(page(path).alternates).toEqual({ en: path, ro });
      expect(page(ro).lang).toBe('ro');
    }
    expect(page('/ro').title).toBe('Învață programare gratis, fără card | CyberStars');
  });

  it('gives each Almanac article its own page, only where it is translated', () => {
    expect(page('/almanac/ada')).toMatchObject({
      title: 'Ada Lovelace | CyberStars Almanac',
      description: 'The first programmer',
      lastmod: '2026-09-30',
      alternates: { en: '/almanac/ada' },
    });
    expect(page('/ro/almanac/ada')).toBeUndefined();
    expect(page('/ro/almanac').view).toMatchObject({ articles: [] });
  });

  it('carries a breadcrumb trail as structured data', () => {
    expect(page('/lesson/python/print').jsonLd).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1, item: 'https://cyberstars.app/courses' },
        { position: 2, item: 'https://cyberstars.app/courses/python' },
        { position: 3, name: 'print', item: 'https://cyberstars.app/lesson/python/print' },
      ],
    });
  });

  it('gives each project a page of its own, in each language it has its text in', () => {
    const league = page('/projects/python/league-table');
    expect(league).toMatchObject({
      lang: 'en',
      title: 'League Table: a free Python project, no card | CyberStars',
      alternates: { en: '/projects/python/league-table', ro: '/ro/projects/python/league-table' },
      lastmod: '2026-11-01',
      view: { kind: 'project', text: 'League\n\n## Read', next: { label: 'Wall Calendar' } },
    });
    expect(league.description).toMatch(/^Free, no card\. Read a season of football results/);
    expect(league.description.length).toBeLessThanOrEqual(155);
    expect(league.jsonLd).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { item: 'https://cyberstars.app/projects' },
        { item: 'https://cyberstars.app/projects/python' },
        { item: 'https://cyberstars.app/projects/python/league-table' },
      ],
    });
    const roTitle = localizeProject(findProject('python', 'league-table')!, 'ro').title;
    expect(page('/ro/projects/python/league-table')).toMatchObject({
      lang: 'ro',
      title: `${roTitle}: proiect gratuit de Python, fără card | CyberStars`,
      view: { kind: 'project', title: roTitle, text: 'Liga\n\n## Citeste' },
    });
    expect(page('/projects/python/month-calendar').alternates).toEqual({
      en: '/projects/python/month-calendar',
    });
    expect(page('/ro/projects/python/month-calendar')).toBeUndefined();
  });

  it('lists the projects that have their text, by language', () => {
    expect(page('/projects/python')).toMatchObject({
      title: 'Free Python projects, no card | CyberStars',
      lastmod: '2026-11-03',
      view: {
        kind: 'projectSet',
        name: 'Python Projects',
        projects: [
          { path: '/projects/python/league-table', label: 'League Table' },
          { path: '/projects/python/month-calendar', label: 'Wall Calendar' },
        ],
      },
    });
    expect(page('/projects/c')).toBeUndefined();
    expect(page('/projects')).toMatchObject({
      alternates: { en: '/projects', ro: '/ro/projects' },
      view: { kind: 'projects', languages: [{ path: '/projects/python' }] },
    });
    expect(page('/projects').description.length).toBeLessThanOrEqual(155);
    // The Romanian list holds only the project there in Romanian
    expect(page('/ro/projects/python')).toMatchObject({
      title: 'Proiecte gratuite de Python, fără card | CyberStars',
      view: { projects: [{ path: '/ro/projects/python/league-table' }] },
    });
    expect(page('/ro/projects').description.length).toBeLessThanOrEqual(155);
  });
});

describe('summary', () => {
  it('takes the first paragraph of prose as plain text', () => {
    const md = '## Title\n\n```py\nprint(1)\n```\n\nThe **first** [real](x) :green[line]';
    expect(summary(md)).toBe('The first real line');
  });

  it('cuts a long paragraph at a word', () => {
    expect(summary('one two three four', 12)).toBe('one two…');
    expect(summary('abcdefghijklmnop', 6)).toBe('abcde…');
  });

  it('is empty when there is no prose', () => {
    expect(summary('```c\nint x;\n```')).toBe('');
  });
});

// The pages with the Embedded Programming course open or closed: the shared
// flags are read once, when the course lists are made, so each case loads
// them again with the flag set
async function pagesWithEmbedded(open: boolean) {
  vi.resetModules();
  vi.doMock('@cyberstars/shared/features', async (original) => {
    const real = await original<typeof import('@cyberstars/shared/features')>();
    return { ...real, PREVIEW_FEATURES: { ...real.PREVIEW_FEATURES, embeddedCourse: !open } };
  });
  await import('../i18n');
  const fresh = await import('./pages');
  vi.doUnmock('@cyberstars/shared/features');
  const built = fresh.buildPages({
    ...source,
    courses: [...source.courses, course('embedded', 'Embedded Programming', ['blink'])],
  });
  return built.map((p) => p.path);
}

describe('the Embedded Programming course in the pre-rendered pages (#763)', () => {
  it('has no page while the course is closed', async () => {
    const paths = await pagesWithEmbedded(false);
    expect(paths).not.toContain('/courses/embedded');
    expect(paths).not.toContain('/lesson/embedded/blink');
    expect(paths).toContain('/courses/python');
  });

  it('has its course page and its lessons, in both languages, once it is open', async () => {
    const paths = await pagesWithEmbedded(true);
    for (const path of ['/courses/embedded', '/lesson/embedded/blink']) {
      expect(paths).toContain(path);
      expect(paths).toContain(`/ro${path}`);
    }
  });
});
