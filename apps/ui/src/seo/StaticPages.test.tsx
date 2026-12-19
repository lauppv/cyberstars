import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { GIT_COURSE_KEY } from '@cyberstars/shared/constants';
import { lessons } from '@cyberstars/content/curriculum';
import { courseDir } from '@cyberstars/content/paths';
import '../i18n';
import { StaticPage } from './StaticPages';
import type { Page, View } from './pages';

const draw = (view: View, extra: Partial<Page> = {}) =>
  renderToString(
    <StaticPage
      page={{
        path: '/x',
        lang: 'en',
        title: '',
        description: '',
        alternates: { en: '/x' },
        breadcrumb: [],
        view,
        ...extra,
      }}
    />,
  );

describe('the static pages', () => {
  it('draws a lesson with plain code, its trail and the lessons beside it', () => {
    const html = draw(
      {
        kind: 'lesson',
        title: 'Booleans',
        text: 'Use **True**\n\n```py\nprint(True)\n```',
        previous: { path: '/lesson/python/if', label: 'If' },
        next: { path: '/lesson/python/loops', label: 'Loops' },
      },
      {
        breadcrumb: [
          { path: '/courses', label: 'Courses' },
          { path: '/courses/python', label: 'Python' },
          { path: '/lesson/python/booleans', label: 'Booleans' },
        ],
        alternates: { en: '/lesson/python/booleans', ro: '/ro/lesson/python/booleans' },
      },
    );
    expect(html).toContain('<h1>Booleans</h1>');
    expect(html).toContain('<code class="language-py">print(True)');
    expect(html).toContain('<a href="/courses/python">Python</a>');
    expect(html).not.toContain('<a href="/lesson/python/booleans">Booleans</a>');
    expect(html).toContain('href="/lesson/python/if" rel="prev"');
    expect(html).toContain('href="/lesson/python/loops" rel="next"');
    expect(html).toContain('href="/ro/lesson/python/booleans"');
  });

  it('draws the lists as links, in the page language', () => {
    const link = { path: '/courses/python', label: 'Python', description: 'Start here' };
    expect(draw({ kind: 'courses', courses: [link] })).toContain(
      '<a href="/courses/python">Python</a><p>Start here</p>',
    );
    const ro = draw({ kind: 'algorithms', courses: [] }, { lang: 'ro' });
    expect(ro).toContain('<h1>Algoritmi</h1>');
    expect(ro).toContain('<a href="/ro/courses">');
    expect(draw({ kind: 'almanac', articles: [link] })).toContain('<h1>Almanac</h1>');
  });

  it('draws a course and a challenge list with every entry', () => {
    const lessons = [{ path: '/lesson/c/print', label: 'Print' }];
    expect(draw({ kind: 'course', name: 'C', description: 'Low level', lessons })).toContain(
      '<ol><li><a href="/lesson/c/print">Print</a></li></ol>',
    );
    expect(
      draw({ kind: 'challenges', name: 'C Algorithms', description: '', challenges: lessons }),
    ).toContain('<h1>C Algorithms</h1>');
  });

  it('draws an article paragraph by paragraph', () => {
    const html = draw({
      kind: 'article',
      article: {
        slug: 'ada',
        cat: '',
        title: 'Ada',
        excerpt: '',
        fullText: 'One\n\nTwo',
        readTime: '',
      },
    });
    expect(html).toContain('<article><h1>Ada</h1><p>One</p><p>Two</p></article>');
  });

  it("draws an article's photo with its author and licence", () => {
    const html = draw({
      kind: 'article',
      article: {
        slug: 'ada',
        cat: 'legends',
        title: 'Ada',
        excerpt: '',
        fullText: 'One',
        readTime: '',
        photo: {
          src: '/almanac/photos/ada.webp',
          alt: 'Ada at her desk',
          credit: 'Ana Pop',
          source: 'https://example.org/ada',
          license: 'Public domain',
        },
      },
    });
    expect(html).toContain('<img src="/almanac/photos/ada.webp" alt="Ada at her desk"/>');
    expect(html).toContain('<a href="https://example.org/ada">Ana Pop</a>, Public domain');
  });

  it('draws a project with its steps and the projects beside it', () => {
    const html = draw(
      {
        kind: 'project',
        title: 'League Table',
        text: 'Read the results.\n\n## Read all the lines\n\n```text\nA 2-1 B\n```',
        next: { path: '/projects/python/month-calendar', label: 'Wall Calendar' },
      },
      {
        breadcrumb: [
          { path: '/projects', label: 'Projects' },
          { path: '/projects/python', label: 'Python Projects' },
          { path: '/projects/python/league-table', label: 'League Table' },
        ],
      },
    );
    expect(html).toContain('<h1>League Table</h1>');
    expect(html).toContain('<h2>Read all the lines</h2>');
    expect(html).toContain('<a href="/projects/python">Python Projects</a>');
    expect(html).toContain('href="/projects/python/month-calendar" rel="next"');
    expect(html).not.toContain('rel="prev"');
  });

  it('draws the project lists as links', () => {
    const link = { path: '/projects/c', label: 'C Projects', description: 'Close to the machine' };
    expect(draw({ kind: 'projects', languages: [link] })).toContain(
      '<h1>Projects</h1><ul><li><a href="/projects/c">C Projects</a><p>Close to the machine</p>',
    );
    expect(
      draw({ kind: 'projectSet', name: 'C Projects', description: 'Bytes', projects: [link] }),
    ).toContain('<h1>C Projects</h1><p>Bytes</p>');
  });

  it('lists the projects in the header, in each language', () => {
    expect(draw({ kind: 'courses', courses: [] })).toContain('<a href="/projects">Projects</a>');
    expect(draw({ kind: 'courses', courses: [] }, { lang: 'ro' })).toContain(
      '<a href="/ro/projects">Proiecte</a>',
    );
  });

  it('leaves the landing page to the app', () => {
    expect(draw({ kind: 'landing' })).not.toContain('<h1>');
  });
});

// A Git lesson's page, drawn from its text alone, without the empty comments
// renderToString puts between two pieces of text
const gitLesson = (text: string, lang: Page['lang'] = 'en') =>
  draw({ kind: 'lesson', title: 'Git', text }, { lang }).replaceAll('<!-- -->', '');

const picture = (subject: string) => ({
  commits: [{ id: 'c1', parents: [], subject }],
  branches: { main: 'c1' },
  head: 'main',
});

describe("the static pages of the Git course's fences (#737)", () => {
  it('draws a film as its captions in order, each with the command that made it', () => {
    const repo = JSON.stringify({
      steps: [
        { caption: 'One commit on `main`.', ...picture('Start') },
        { command: 'git commit', caption: 'A second one.', ...picture('More') },
      ],
    });
    const html = gitLesson('```repo\n' + repo + '\n```');
    expect(html).toContain(
      '<ol><li>One commit on <code>main</code>.</li><li><code>git commit</code>: A second one.</li></ol>',
    );
    expect(html).not.toMatch(/"caption"|"commits"|<pre/);
  });

  it('draws the three places step by step the same way', () => {
    const places = JSON.stringify({
      steps: [
        { caption: 'You changed it.', folder: ['a.txt'], staged: [], history: [] },
        {
          command: 'git add a.txt',
          caption: 'Staged.',
          folder: [],
          staged: ['a.txt'],
          history: [],
        },
      ],
    });
    expect(gitLesson('```places\n' + places + '\n```')).toContain(
      '<ol><li>You changed it.</li><li><code>git add a.txt</code>: Staged.</li></ol>',
    );
  });

  it('draws a guess as its command and why, without the choices', () => {
    const guess = JSON.stringify({
      command: 'git merge feature',
      choices: [picture('One'), picture('Two'), picture('Three')],
      answer: 1,
      why: 'Both branches moved on, so the merge makes a commit with `two` parents.',
    });
    const html = gitLesson('```guess\n' + guess + '\n```');
    expect(html).toContain(
      '<p><code>git merge feature</code></p><p>Both branches moved on, so the merge makes a commit with <code>two</code> parents.</p>',
    );
    expect(html).not.toMatch(/Three|"choices"/);
  });

  it("draws the team's chat as a quote by name, the student as You, Tu in Romanian", () => {
    const chat = '```message\nMaya: Can you fix `index.html`?\nYou: On it.\n```';
    expect(gitLesson(chat)).toContain(
      '<blockquote><p><strong>Maya</strong>: Can you fix <code>index.html</code>?</p><p><strong>You</strong>: On it.</p></blockquote>',
    );
    expect(gitLesson(chat, 'ro')).toContain('<p><strong>Tu</strong>: On it.</p>');
  });

  it('draws the team as its names and roles, in the page language', () => {
    const fence = '```team\n```';
    expect(gitLesson(fence)).toContain('<li>Maya Thompson, Team lead</li>');
    expect(gitLesson(fence, 'ro')).toContain('<li>Maya Thompson, Șefa echipei</li>');
    expect(gitLesson(fence)).toContain('<li>Diego Herrera, ');
  });

  it('keeps any other fence, and one that does not read, a plain code block', () => {
    expect(gitLesson('```bash\ngit status\n```')).toContain(
      '<pre><code class="language-bash">git status\n</code></pre>',
    );
    expect(gitLesson('```message\nBob: hi\n```')).toContain(
      '<pre><code class="language-message">Bob: hi\n</code></pre>',
    );
  });

  it("leaves no JSON on any Git lesson's page, in English or Romanian", () => {
    const left: string[] = [];
    for (const { courseKey, slug } of lessons.filter((l) => l.courseKey === GIT_COURSE_KEY)) {
      for (const lang of ['en', 'ro'] as const) {
        const file = path.join(courseDir(courseKey), lang === 'ro' ? 'ro' : '', `${slug}.md`);
        const html = gitLesson(fs.readFileSync(file, 'utf8'), lang);
        if (
          /language-(repo|places|guess|message|team)|&quot;(caption|commits|choices)&quot;/.test(
            html,
          )
        ) {
          left.push(`${lang}/${slug}`);
        }
      }
    }
    expect(left).toEqual([]);
  });
});

describe("the static pages of the Embedded course's fences (#756)", () => {
  it('draws the wiring as its wires, the parts named in the page language', () => {
    const fence = '```wiring\n9 -> TRIG\n10 <- ECHO\n```';
    expect(gitLesson(fence)).toContain(
      '<ul><li>Pin 9 → TRIG (Distance sensor)</li><li>Pin 10 ← ECHO (Distance sensor)</li></ul>',
    );
    expect(gitLesson(fence, 'ro')).toContain('<li>Pinul 9 → TRIG (Senzor de distanță)</li>');
  });

  it('draws signals as their caption and each line in words, step by step', () => {
    expect(
      gitLesson(
        '```signal\ncaption: Uses `pulseIn`.\nTRIG: LOW 100us, HIGH [10us], LOW 890us\n```',
      ),
    ).toContain(
      '<p>Uses <code>pulseIn</code>.</p><ul><li><code>TRIG</code>: LOW 100 µs, HIGH 10 µs, LOW 890 µs</li></ul>',
    );
    expect(
      gitLesson('```signal\nstep: Slow.\nA: (HIGH 1ms, LOW 3ms) x2\nstep: Fast.\nA: HIGH 8ms\n```'),
    ).toContain(
      '<ol><li>Slow.<ul><li><code>A</code>: (HIGH 1 ms, LOW 3 ms) × 2</li></ul></li><li>Fast.<ul><li><code>A</code>: HIGH 8 ms</li></ul></li></ol>',
    );
  });

  it('draws the chip as what it shows, in the page language', () => {
    expect(gitLesson('```chip\n```')).toContain(
      '<p>A small black chip with 14 metal legs along each long side.',
    );
    expect(gitLesson('```chip\n```', 'ro')).toContain('<p>Un cip mic și negru');
  });

  it('draws the card that ends the lesson as its title, words and uses, in the page language', () => {
    const fence =
      '```found-in\nIn machines.\n- car: Parking sensors.\n- drone: Keeps its height.\n```';
    expect(gitLesson(fence)).toContain(
      '<p><strong>Where you find this</strong></p><p>In machines.</p><ul><li>Parking sensors.</li><li>Keeps its height.</li></ul>',
    );
    expect(gitLesson(fence, 'ro')).toContain('<p><strong>Unde se folosește</strong></p>');
  });

  it('keeps a fence that does not read a plain code block', () => {
    expect(gitLesson('```wiring\n11 -> OUT\n```')).toContain(
      '<pre><code class="language-wiring">11 -&gt; OUT\n</code></pre>',
    );
    expect(gitLesson('```signal\nLED: HIGH\n```')).toContain(
      '<pre><code class="language-signal">LED: HIGH\n</code></pre>',
    );
    expect(gitLesson('```found-in\nIn machines.\n```')).toContain(
      '<pre><code class="language-found-in">In machines.\n</code></pre>',
    );
  });
});
