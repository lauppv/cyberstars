import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

const lessons = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ slug: `l${i}`, title: `L${i}`, sortOrder: i + 1 }));
vi.mock('../../context/CurriculumContext', () => ({
  useCurriculum: () => ({
    courses: [
      { key: 'python', title: 'Python', description: '', lessons: lessons(60) },
      { key: 'linux', title: 'Linux', description: '', lessons: lessons(55) },
      { key: 'trees-graphs', title: 'Trees and Graphs', description: '', lessons: lessons(12) },
      { key: 'algo-c', title: 'C Algorithms', description: '', lessons: lessons(32) },
    ],
    isLoading: false,
    refresh: vi.fn(),
  }),
}));

import { FeaturesSection } from './FeaturesSection';

// On a wide screen the pinned layout shows the parts, below 1024px the
// stacked list does; jsdom applies no media query, so both render. Read the list.
const parts = () => within(document.querySelector('ol')!);

function renderSection() {
  render(
    <MemoryRouter>
      <FeaturesSection />
    </MemoryRouter>,
  );
}

describe('FeaturesSection', () => {
  it('tells each part with its name, a sentence and a picture, and no links', () => {
    renderSection();
    const items = Array.from(document.querySelector('ol')!.children) as HTMLElement[];
    expect(items.map((r) => within(r).getByRole('heading', { level: 3 }).textContent)).toEqual([
      'Courses',
      'Web Development',
      'Git',
      'Embedded Programming',
      'Projects',
      'Programming books',
      'Algorithm challenges',
      'Linux terminal',
      'An AI tutor',
      'Laniakea',
    ]);
    for (const r of items) {
      expect(within(r).getAllByRole('img')).toHaveLength(1);
      expect(r.querySelector('p')?.textContent).toMatch(/\w+/);
    }
    expect(screen.queryByRole('link')).toBeNull();
  });

  it("pins the first part's picture on a wide screen, each part's words where the chapters scroll to", () => {
    renderSection();
    const pinned = Array.from(document.querySelectorAll('[data-picture]'));
    expect(pinned.map((p) => p.getAttribute('aria-hidden'))).toEqual([
      'false',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
      'true',
    ]);
    expect(document.getElementById('feature-tutor')).toHaveTextContent('An AI tutor');
  });

  it('never says free: only the hero and the free band do', () => {
    renderSection();
    expect(document.body.textContent).not.toMatch(/free/i);
  });

  it('draws the courses from the curriculum, with their real lesson counts', () => {
    renderSection();
    const picture = parts().getByRole('img', { name: /Each course with its number of lessons/ });
    expect(picture).toHaveTextContent('Python60 lessons');
    expect(picture).toHaveTextContent('Linux55 lessons');
    expect(picture).not.toHaveTextContent('C Algorithms');
  });

  it('lists Trees and Graphs among the courses, no longer Beta', () => {
    renderSection();
    expect(parts().getByText(/then Trees and Graphs in Python, Java and C/)).toBeDefined();
    const picture = parts().getByRole('img', { name: /Each course with its number of lessons/ });
    expect(picture).toHaveTextContent('Trees and Graphs12 lessons');
  });

  it('lists real challenges from easy to hard, the first ones solved', () => {
    renderSection();
    const picture = parts().getByRole('img', { name: /Five Python challenges/ });
    expect(picture).toHaveTextContent('✓Reverse a Stringeasy');
    expect(picture).toHaveTextContent('5Group Anagramshard');
  });

  it("shows the Linux course's story: grep, a pipe and a script on the bank's server", () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Linux terminal' }).closest('li')!;
    expect(row).toHaveTextContent(/server of a bank that hides something/);
    const picture = within(row).getByRole('img', { name: /A terminal on the bank's server/ });
    expect(picture).toHaveTextContent(
      'student@sandbox:~/halvenor$ grep -c HX- data/ledger/transfers.log36',
    );
    expect(picture).toHaveTextContent("| cut -d ' ' -f 5 | sort -uHX-2208 HX-4471 HX-9035");
    expect(picture).toHaveTextContent(
      'student@sandbox:~/halvenor$ bash ops/tools/check-disk.shdone',
    );
  });

  it('shows Git without a mark, its picture a merge and the graph it draws', () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Git' }).closest('li')!;
    expect(within(row).queryByText('New')).toBeNull();
    expect(within(row).queryByText('Coming soon')).toBeNull();
    const picture = within(row).getByRole('img', { name: /A Git lesson: git merge/ });
    expect(picture).toHaveTextContent(
      "student@sandbox:~/cyberstars$ git merge leaderboard-colorsMerge made by the 'ort' strategy.",
    );
    expect(picture).toHaveTextContent("Merge branch 'leaderboard-colors'");
    expect(picture).toHaveTextContent('Colour the top three');
    expect(within(picture).getByTitle('leaderboard-colors')).toBeDefined();
    expect(within(picture).getByText('HEAD →')).toBeDefined();
    expect(within(picture).getByTitle('main')).toBeDefined();
  });

  it("shows Embedded Programming without a mark, its picture a lesson text's sketch and the rover", () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Embedded Programming' }).closest('li')!;
    expect(within(row).queryByText('New')).toBeNull();
    expect(within(row).queryByText('Coming soon')).toBeNull();
    expect(row).toHaveTextContent(/drive a rover on Mars/);
    const picture = within(row).getByRole('img', { name: /An embedded lesson: a sketch/ });
    expect(picture).toHaveTextContent('sketch.ino');
    expect(picture).toHaveTextContent('return pulseIn(ECHO, HIGH) / 58;');
    expect(picture).toHaveTextContent('if (distance() < 100) {');
    // A still of the 3D scene, sized before it loads, so no three.js and no jump
    const rover = picture.querySelector('img')!;
    expect(rover).toHaveAttribute('src', '/landing/embedded-rover.webp');
    expect(rover).toHaveAttribute('width', '960');
    expect(rover).toHaveAttribute('height', '540');
    expect(rover).toHaveAttribute('loading', 'lazy');
    // The landing page grows by the still alone, which stays light
    const file = path.join(import.meta.dirname, '../../../public/landing/embedded-rover.webp');
    expect(statSync(file).size).toBeLessThan(20_000);
  });

  it("shows the tutor's chat before a conversation starts, its questions leading nowhere", () => {
    renderSection();
    const picture = parts().getByRole('img', { name: /before a conversation starts/ });
    expect(picture.querySelector('.tutor-orbit')).not.toBeNull();
    expect(within(picture).getByLabelText('How can I help?')).toBeDefined();
    expect(picture).toHaveTextContent('The tutor helps you get there on your own.');
    expect(picture).toHaveTextContent('Explain the task to me');
    expect(picture).toHaveTextContent("Why doesn't my code work?");
    expect(picture).toHaveTextContent('Give me a nudge');
    expect(within(picture).queryByRole('button')).toBeNull();
    expect(within(picture).queryByRole('heading')).toBeNull();
  });

  it('shows Web Development without a mark, its picture a page and the site it draws', () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Web Development' }).closest('li')!;
    expect(within(row).queryByText('New')).toBeNull();
    expect(within(row).queryByText('Coming soon')).toBeNull();
    const picture = within(row).getByRole('img', { name: /A web lesson as the student has it/ });
    expect(picture).toHaveTextContent('index.htmlstyle.cssscript.js');
    expect(picture).toHaveTextContent('openDoors.addEventListener("click"');
    expect(picture).toHaveTextContent('Welcome aboard');
    expect(picture).toHaveTextContent('Doors openOpen the doors');
  });

  it('shows Projects without a mark, its picture a real project with its steps, the first three ticked', () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Projects' }).closest('li')!;
    expect(within(row).queryByText('New')).toBeNull();
    expect(within(row).queryByText('Coming soon')).toBeNull();
    const picture = within(row).getByRole('img', { name: /The League Table project/ });
    expect(picture).toHaveTextContent('League Tableeasy');
    expect(picture).toHaveTextContent('3 / 7');
    expect(picture).toHaveTextContent('1. Read all the lines');
    expect(picture).toHaveTextContent('7. Season facts');
    expect(picture.querySelectorAll('svg')).toHaveLength(3);
  });

  it('shows the books without a mark, its picture three covers as their book.json has them', () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Programming books' }).closest('li')!;
    expect(within(row).queryByText('New')).toBeNull();
    expect(within(row).queryByText('Coming soon')).toBeNull();
    const picture = within(row).getByRole('img', { name: /Three book covers/ });
    const covers = Array.from(picture.querySelectorAll('.book-cover'));
    expect(covers).toHaveLength(3);
    ['think-python', 'pro-git', 'eloquent-javascript'].forEach((name, i) => {
      const file = path.join(
        import.meta.dirname,
        `../../../../../packages/content/books/${name}/book.json`,
      );
      const book = JSON.parse(readFileSync(file, 'utf8')) as { title: string; authors: string[] };
      expect(covers[i]).toHaveTextContent(book.title);
      expect(covers[i]).toHaveTextContent(book.authors.join(', '));
    });
  });

  it('ends with Laniakea, marked Beta, its picture a light still of the game', () => {
    renderSection();
    const row = parts().getByRole('heading', { name: 'Laniakea' }).closest('li')!;
    expect(within(row).getByText('Beta')).toBeDefined();
    expect(row).toHaveTextContent('for now those of Python');
    expect(row).toHaveTextContent('You need an account.');
    const still = within(row)
      .getByRole('img', { name: /a planet ahead/ })
      .querySelector('img')!;
    expect(still).toHaveAttribute('src', '/landing/laniakea-planet.webp');
    expect(still).toHaveAttribute('width', '960');
    expect(still).toHaveAttribute('height', '600');
    expect(still).toHaveAttribute('loading', 'lazy');
    const file = path.join(import.meta.dirname, '../../../public/landing/laniakea-planet.webp');
    expect(statSync(file).size).toBeLessThan(20_000);
  });

  it('presents none of the preview features', () => {
    renderSection();
    // the words only: Git's picture has a branch named leaderboard-colors
    const words = Array.from(document.querySelectorAll('ol h3, ol li > div > p'));
    expect(words.length).toBeGreaterThan(0);
    for (const w of words) expect(w.textContent).not.toMatch(/messag|connection|leaderboard/i);
  });

  it('does not name the forum', () => {
    renderSection();
    expect(document.body.textContent).not.toMatch(/forum/i);
  });
});
