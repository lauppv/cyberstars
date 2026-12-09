import { describe, it, expect, vi, afterEach } from 'vitest';
import i18n from 'i18next';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import type { Course } from '@cyberstars/shared/lesson';

vi.mock('../services/lessonService', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../services/lessonService')>()),
  fetchCurriculum: vi.fn(() => new Promise(() => {})),
}));

import { CurriculumProvider } from '../context/CurriculumContext';
import { LandingPage } from './LandingPage';

const course = (key: string, n: number): Course => ({
  key,
  title: key,
  description: '',
  lessons: Array.from({ length: n }, (_, i) => ({
    slug: `l${i}`,
    title: `L${i}`,
    sortOrder: i + 1,
  })),
});

// What scripts/prerender.tsx writes into dist/index.html at build time, and
// for Romanian into dist/ro.html, under the router's /ro basename
function prerender(lang: 'en' | 'ro' = 'en') {
  const basename = lang === 'ro' ? '/ro' : undefined;
  return renderToString(
    <MemoryRouter basename={basename} initialEntries={[lang === 'ro' ? '/ro' : '/']}>
      <CurriculumProvider initialCourses={[course('python', 60), course('algo-c', 32)]}>
        <LandingPage />
      </CurriculumProvider>
    </MemoryRouter>,
  );
}

describe('the pre-rendered landing page', () => {
  // The language is a global i18n singleton; reset it so the ro test can't leak
  afterEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('carries the headline, every section and the links as plain HTML', () => {
    const html = prerender();
    expect(html).toMatch(/Learn to code <span class="landing-gradient-text">for free<\/span>/);
    for (const heading of [
      'How it works',
      'What&#x27;s inside',
      'Free. Open source.',
      'Not sure where to start?',
    ]) {
      expect(html).toContain(heading);
    }
    expect(html).toContain('href="https://github.com/lauppv/cyberstars"');
  });

  it('draws the proof strip from the curriculum it was given', () => {
    const html = prerender();
    expect(html).toContain('60</span>');
    expect(html).toContain('32</span>');
  });

  it('leaves no block hidden, since no script will ever reveal it', () => {
    const html = prerender();
    expect(html).toContain('data-reveal="visible"');
    expect(html).not.toContain('data-reveal="hidden"');
    expect(html).not.toContain('opacity-0 translate-y-4');
  });

  it("shows the first step's picture in the pinned How it works", () => {
    const html = prerender();
    expect(html).toMatch(/data-picture="read" aria-hidden="false" class="[^"]*opacity-100/);
  });

  it('links its footer to the courses, the challenges, the projects and the almanac', () => {
    const html = prerender();
    for (const href of ['/courses', '/algorithms', '/projects', '/almanac']) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it('links the Romanian page to the Romanian twins, with no projects', async () => {
    await i18n.changeLanguage('ro');
    const html = prerender('ro');
    for (const href of ['/ro/courses', '/ro/algorithms', '/ro/almanac', '/ro/getstarted']) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).not.toContain('href="/ro/projects"');
    expect(html).not.toContain('href="/projects"');
  });
});
