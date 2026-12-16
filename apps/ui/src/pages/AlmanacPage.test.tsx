import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router';
import i18n from 'i18next';

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: null, logout: vi.fn() }),
}));

vi.mock('../context/CurriculumContext', () => ({
  useCurriculum: () => ({ curriculum: [] }),
}));

vi.mock('../context/MessagesContext', () => ({
  useMessages: () => ({ enabled: false, totalUnread: 0 }),
}));

vi.mock('../context/UsageContext', () => ({
  useUsage: () => ({ summary: null, loading: false, refresh: vi.fn(), applySummary: vi.fn() }),
}));

vi.mock('../context/ProgressContext', () => ({
  useProgress: () => ({ completedLessons: [] }),
}));

vi.mock('../hooks/useGamification', () => ({
  useGamification: () => ({
    xp: { earnedXp: 0, totalXp: 0, level: 1, titleKey: 'level.title.1' },
  }),
}));

const { MOCK_INDEX, MOCK_EXTRAS } = vi.hoisted(() => {
  const hero = {
    slug: 'hero-story',
    cat: 'oss',
    title: 'Hero Story',
    excerpt: 'Hero excerpt',
    readTime: '8 min',
    photo: {
      src: '/almanac/photos/hero.webp',
      alt: 'A penguin on a rock',
      credit: 'Ana Pop',
      source: 'https://example.org/penguin',
      license: 'CC BY 4.0',
      licenseUrl: 'https://example.org/by',
    },
  };
  const articles = Array.from({ length: 65 }, (_, i) => ({
    slug: `art-${i}`,
    cat: i === 0 ? 'security' : 'history',
    year: `${1990 + i}`,
    title: `Article ${i}`,
    excerpt: `Excerpt ${i}`,
    readTime: '5 min',
  }));
  return {
    MOCK_INDEX: [hero, ...articles],
    MOCK_EXTRAS: {
      funFacts: [
        { text: 'Fact one', src: 'Src1' },
        { text: 'Fact two', src: 'Src2' },
      ],
      quotes: [
        { text: 'Quote one', author: 'Author1' },
        { text: 'Quote two', author: 'Author2', context: 'ctx' },
      ],
    },
  };
});

vi.mock('../services/almanacService', () => ({
  fetchAlmanacIndex: vi.fn(() => Promise.resolve(MOCK_INDEX)),
  fetchAlmanacExtras: vi.fn(() => Promise.resolve(MOCK_EXTRAS)),
  fetchAlmanacArticle: vi.fn((slug: string) =>
    Promise.resolve({
      ...MOCK_INDEX.find((c) => c.slug === slug)!,
      fullText: 'Body A\n\nBody B',
    }),
  ),
}));

// jsdom has neither: a page of the list scrolls to its top, an article to its own
Element.prototype.scrollIntoView = vi.fn();
window.scrollTo = vi.fn();

import { AlmanacPage } from './AlmanacPage';
import { AlmanacArticlePage } from './AlmanacArticlePage';
import {
  fetchAlmanacIndex,
  fetchAlmanacExtras,
  fetchAlmanacArticle,
} from '../services/almanacService';

function renderAt(path = '/almanac') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/almanac" element={<AlmanacPage />} />
        <Route path="/almanac/:slug" element={<AlmanacArticlePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('AlmanacPage', () => {
  // The language is a global i18n singleton; reset it so the ro test can't leak.
  afterEach(async () => {
    vi.unstubAllGlobals();
    await i18n.changeLanguage('en');
  });

  it('requests Romanian content when the UI language is ro', async () => {
    await i18n.changeLanguage('ro');
    renderAt();
    await screen.findByText('Article 0');
    expect(vi.mocked(fetchAlmanacIndex)).toHaveBeenCalledWith('ro');
    expect(vi.mocked(fetchAlmanacExtras)).toHaveBeenCalledWith('ro');
  });

  it('opens on the read of the day, with only a filter button for the topics', async () => {
    renderAt();
    const button = await screen.findByRole('button', { name: 'Filter by topic' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('Read of the day')).toBeInTheDocument();
    expect(screen.queryByText('History')).not.toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('renders the featured read on "all" filter', async () => {
    renderAt();
    expect(await screen.findByText('Read of the day')).toBeInTheDocument();
  });

  it('renders without crashing when the data fails to load', async () => {
    vi.mocked(fetchAlmanacIndex).mockRejectedValueOnce(new Error('boom'));
    vi.mocked(fetchAlmanacExtras).mockRejectedValueOnce(new Error('boom'));
    renderAt();
    expect(await screen.findByRole('button', { name: 'Filter by topic' })).toBeInTheDocument();
    expect(screen.queryByText('Read of the day')).not.toBeInTheDocument();
  });

  it('renders fun facts and quotes sidebar', async () => {
    renderAt();
    expect(await screen.findByText(/Fun Fact/)).toBeInTheDocument();
    expect(screen.getByText(/Quotes/)).toBeInTheDocument();
  });

  it('filters by a topic in two clicks, and gets back to All', async () => {
    renderAt();
    fireEvent.click(await screen.findByRole('button', { name: 'Filter by topic' }));
    const items = screen.getAllByRole('menuitemradio');
    expect(items.map((item) => item.textContent)).toEqual([
      'All',
      'History',
      'Open Source',
      'Legends',
      'Security',
      'Hardware',
      'Internet',
      'Space',
      'AI',
    ]);
    expect(screen.getByRole('menuitemradio', { name: 'All' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Security' }));

    // The read of the day goes, the button stays by the list, saying the topic
    expect(screen.queryByText('Read of the day')).not.toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    const button = screen.getByRole('button', { name: 'Filter by topic: Security' });
    expect(button).toHaveTextContent('Security');
    expect(button).toHaveFocus();

    fireEvent.click(button);
    expect(screen.getByRole('menuitemradio', { name: 'Security' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'All' }));
    expect(screen.getByText('Read of the day')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Filter by topic' })).toHaveFocus();
  });

  it('works the menu with the keyboard', async () => {
    renderAt();
    const button = await screen.findByRole('button', { name: 'Filter by topic' });
    fireEvent.keyDown(button, { key: 'ArrowDown' });
    const all = screen.getByRole('menuitemradio', { name: 'All' });
    expect(all).toHaveFocus();
    fireEvent.keyDown(all, { key: 'ArrowDown' });
    expect(screen.getByRole('menuitemradio', { name: 'History' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    expect(screen.getByRole('menuitemradio', { name: 'AI' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(all).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(screen.getByRole('menuitemradio', { name: 'AI' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it('closes the menu on a click outside it', async () => {
    renderAt();
    fireEvent.click(await screen.findByRole('button', { name: 'Filter by topic' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByText('Latest reads'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('paginates articles', async () => {
    renderAt();
    await screen.findByText('Read of the day');
    expect(screen.getByText('Article 0')).toBeInTheDocument();
    expect(screen.queryByText('Article 10')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '2' }));
    expect(screen.getByText('Article 10')).toBeInTheDocument();
    expect(screen.queryByText('Article 0')).not.toBeInTheDocument();
    // Jump to the last page, which covers the ellipsis and the disabled "next" arrow.
    fireEvent.click(screen.getByRole('button', { name: '7' }));
    expect(screen.getByText('Article 64')).toBeInTheDocument();
  });

  it('navigates fun facts with arrows', async () => {
    renderAt();
    const nextBtn = await screen.findByLabelText('Next fun fact');
    const prevBtn = screen.getByLabelText('Previous fun fact');
    const counterBefore = screen.getAllByText(/\/ /)[0].textContent;
    fireEvent.click(nextBtn);
    const counterAfter = screen.getAllByText(/\/ /)[0].textContent;
    expect(counterBefore).not.toBe(counterAfter);
    fireEvent.click(prevBtn);
  });

  it('navigates quotes with arrows', async () => {
    renderAt();
    const nextBtn = await screen.findByLabelText('Next quote');
    fireEvent.click(nextBtn);
    fireEvent.click(screen.getByLabelText('Previous quote'));
  });

  it('picks the read of the day among the articles with a photo', async () => {
    renderAt();
    const hero = (await screen.findByText('Read of the day')).closest('.almanac-hero')!;
    expect(hero).toHaveTextContent('Hero Story');
    expect(hero.querySelector('img')).toHaveAttribute('src', '/almanac/photos/hero.webp');
  });

  it('opens on the topic and the page in the address', async () => {
    renderAt('/almanac?topic=history&page=2');
    expect(await screen.findByText('Article 11')).toBeInTheDocument();
    expect(screen.queryByText('Article 1')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Filter by topic: History' })).toBeInTheDocument();
  });

  it('opens on everything when the address names no such topic or page', async () => {
    renderAt('/almanac?topic=nothing&page=99');
    expect(await screen.findByText('Read of the day')).toBeInTheDocument();
    expect(screen.getByText('Article 64')).toBeInTheDocument();
  });

  it('leads to an article and back to the same place in the list', async () => {
    renderAt('/almanac?topic=history&page=2');
    fireEvent.click(await screen.findByRole('link', { name: 'Article 11' }));
    expect(await screen.findByText('Body A')).toBeInTheDocument();
    expect(screen.getByText('Body B')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Back to the Almanac' }));
    expect(await screen.findByText('Article 11')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Filter by topic: History' })).toBeInTheDocument();
  });

  it.each(['Back to the Almanac', 'Almanac'])(
    'comes back through "%s" to the card the reader left',
    async (link) => {
      renderAt('/almanac?topic=history&page=2');
      const card = await screen.findByRole('link', { name: 'Article 11' });
      vi.stubGlobal('scrollY', 700);
      fireEvent.click(card);
      await screen.findByText('Body A');
      vi.mocked(window.scrollTo).mockClear();
      fireEvent.click(
        within(screen.getByRole(link === 'Almanac' ? 'banner' : 'main')).getByRole('link', {
          name: link,
        }),
      );
      await screen.findByText('Article 11');
      expect(window.scrollTo).toHaveBeenCalledExactlyOnceWith(0, 700);
    },
  );

  it('starts at the top when the Almanac is opened anew', async () => {
    const { unmount } = renderAt();
    await screen.findByText('Article 0');
    vi.stubGlobal('scrollY', 700);
    unmount();
    vi.mocked(window.scrollTo).mockClear();
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Link to="/almanac">Open</Link>} />
          <Route path="/almanac" element={<AlmanacPage />} />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.click(screen.getByRole('link', { name: 'Open' }));
    await screen.findByText('Article 0');
    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});

describe('AlmanacArticlePage', () => {
  it('shows the photo with its author and licence', async () => {
    renderAt('/almanac/hero-story');
    expect(await screen.findByRole('heading', { name: 'Hero Story' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'A penguin on a rock' })).toHaveAttribute(
      'src',
      '/almanac/photos/hero.webp',
    );
    expect(screen.getByRole('link', { name: 'Ana Pop' })).toHaveAttribute(
      'href',
      'https://example.org/penguin',
    );
    expect(screen.getByRole('link', { name: 'CC BY 4.0' })).toHaveAttribute(
      'href',
      'https://example.org/by',
    );
  });

  it('says so when there is no such article', async () => {
    vi.mocked(fetchAlmanacArticle).mockRejectedValueOnce(new Error('404'));
    renderAt('/almanac/no-such-article');
    expect(await screen.findByText('This article is not in the Almanac.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the Almanac' })).toHaveAttribute(
      'href',
      '/almanac',
    );
  });
});
