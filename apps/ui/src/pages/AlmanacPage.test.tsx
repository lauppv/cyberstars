import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import i18n from 'i18next';
import type { AlmanacArticle } from '@cyberstars/shared/almanac';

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
    catLabel: 'OPEN SOURCE',
    tag: 'OPEN SOURCE',
    title: 'Hero Story',
    excerpt: 'Hero excerpt',
    emoji: '🐧',
    date: 'May 2026',
    readTime: '8 min',
    author: 'Team',
    isHero: true,
  };
  const articles = Array.from({ length: 65 }, (_, i) => ({
    slug: `art-${i}`,
    cat: i === 0 ? 'security' : 'history',
    tag: i === 0 ? 'SECURITY' : 'HISTORY',
    year: `${1990 + i}`,
    emoji: '📦',
    grad: 'linear-gradient(135deg,#111,#222)',
    title: `Article ${i}`,
    excerpt: `Excerpt ${i}`,
    readTime: '5 min',
    author: 'Bot',
  }));
  return {
    MOCK_INDEX: [hero, ...articles],
    MOCK_EXTRAS: {
      funFacts: [
        { em: '🎲', text: 'Fact one', src: 'Src1' },
        { em: '🎯', text: 'Fact two', src: 'Src2' },
      ],
      quotes: [
        { text: 'Quote one', author: 'Author1' },
        { text: 'Quote two', author: 'Author2', context: 'ctx' },
      ],
      timeline: [{ emoji: '⏳', year: '1990', title: 'Moment', text: 'Timeline text', tag: 'TAG' }],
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

// jsdom has no scrollIntoView; handlePage calls it on page change.
Element.prototype.scrollIntoView = vi.fn();

import { AlmanacPage } from './AlmanacPage';
import { StoryModal } from './StoryModal';
import {
  fetchAlmanacIndex,
  fetchAlmanacExtras,
  fetchAlmanacArticle,
} from '../services/almanacService';

function renderWithRouter(ui: React.ReactElement, path = '/almanac') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/almanac" element={ui} />
        <Route path="/almanac/:slug" element={ui} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('AlmanacPage', () => {
  // The featured read is a deterministic per-day pick; pin the date so it lands
  // on the first card (index 0) and the article list/pagination stay stable.
  // Only Date is faked so testing-library's async polling keeps real timers.
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 3, 14, 12, 0, 0));
  });

  // The language is a global i18n singleton; reset it so the ro test can't leak.
  afterEach(async () => {
    vi.useRealTimers();
    await i18n.changeLanguage('en');
  });

  it('requests Romanian content when the UI language is ro', async () => {
    await i18n.changeLanguage('ro');
    renderWithRouter(<AlmanacPage />);
    await screen.findByText('Article 0');
    expect(vi.mocked(fetchAlmanacIndex)).toHaveBeenCalledWith('ro');
    expect(vi.mocked(fetchAlmanacExtras)).toHaveBeenCalledWith('ro');
  });

  it('opens on the read of the day, with only a filter button for the topics', async () => {
    renderWithRouter(<AlmanacPage />);
    const button = await screen.findByRole('button', { name: 'Filter by topic' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText('Read of the day')).toBeInTheDocument();
    expect(screen.queryByText('History')).not.toBeInTheDocument();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('renders the featured read on "all" filter', async () => {
    renderWithRouter(<AlmanacPage />);
    expect(await screen.findByText('Read of the day')).toBeInTheDocument();
  });

  it('renders without crashing when the data fails to load', async () => {
    vi.mocked(fetchAlmanacIndex).mockRejectedValueOnce(new Error('boom'));
    vi.mocked(fetchAlmanacExtras).mockRejectedValueOnce(new Error('boom'));
    renderWithRouter(<AlmanacPage />);
    expect(await screen.findByRole('button', { name: 'Filter by topic' })).toBeInTheDocument();
    expect(screen.queryByText('Read of the day')).not.toBeInTheDocument();
  });

  it('renders fun facts and quotes sidebar', async () => {
    renderWithRouter(<AlmanacPage />);
    expect(await screen.findByText(/Fun Fact/)).toBeInTheDocument();
    expect(screen.getByText(/Quotes/)).toBeInTheDocument();
  });

  it('leaves the emoji from the data off the page', async () => {
    renderWithRouter(<AlmanacPage />);
    await screen.findByText('Read of the day');
    // featured, card and fun fact emoji all come from the data
    for (const em of ['🐧', '📦', '🎲']) {
      expect(screen.queryByText(em)).not.toBeInTheDocument();
    }
  });

  it('filters by a topic in two clicks, and gets back to All', async () => {
    renderWithRouter(<AlmanacPage />);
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
      'AI & Future',
      'Claude',
      'Gemini',
      'ChatGPT',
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
    renderWithRouter(<AlmanacPage />);
    const button = await screen.findByRole('button', { name: 'Filter by topic' });
    fireEvent.keyDown(button, { key: 'ArrowDown' });
    const all = screen.getByRole('menuitemradio', { name: 'All' });
    expect(all).toHaveFocus();
    fireEvent.keyDown(all, { key: 'ArrowDown' });
    expect(screen.getByRole('menuitemradio', { name: 'History' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    expect(screen.getByRole('menuitemradio', { name: 'ChatGPT' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(all).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(screen.getByRole('menuitemradio', { name: 'ChatGPT' })).toHaveFocus();
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it('closes the menu on a click outside it', async () => {
    renderWithRouter(<AlmanacPage />);
    fireEvent.click(await screen.findByRole('button', { name: 'Filter by topic' }));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByText('Latest reads'));
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('paginates articles', async () => {
    renderWithRouter(<AlmanacPage />);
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
    renderWithRouter(<AlmanacPage />);
    const nextBtn = await screen.findByLabelText('Next fun fact');
    const prevBtn = screen.getByLabelText('Previous fun fact');
    const counterBefore = screen.getAllByText(/\/ /)[0].textContent;
    fireEvent.click(nextBtn);
    const counterAfter = screen.getAllByText(/\/ /)[0].textContent;
    expect(counterBefore).not.toBe(counterAfter);
    fireEvent.click(prevBtn);
  });

  it('navigates quotes with arrows', async () => {
    renderWithRouter(<AlmanacPage />);
    const nextBtn = await screen.findByLabelText('Next quote');
    fireEvent.click(nextBtn);
    fireEvent.click(screen.getByLabelText('Previous quote'));
  });

  it('opens story modal when an article is clicked', async () => {
    renderWithRouter(<AlmanacPage />);
    await screen.findByText('Read of the day');
    const articles = document.querySelectorAll('.almanac-article');
    expect(articles.length).toBeGreaterThan(0);
    fireEvent.click(articles[0]);
    expect(await screen.findByText('✕')).toBeInTheDocument();
  });

  it('opens story modal when the featured read is clicked', async () => {
    renderWithRouter(<AlmanacPage />);
    const featured = await screen.findByText('Read of the day');
    fireEvent.click(featured.closest('.almanac-hero')!);
    expect(await screen.findByText('✕')).toBeInTheDocument();
  });

  it('opens an article from its own address and closes it back to the list', async () => {
    renderWithRouter(<AlmanacPage />, `/almanac/${MOCK_INDEX[0].slug}`);
    fireEvent.click(await screen.findByText('✕'));
    await waitFor(() => expect(screen.queryByText('✕')).toBeNull());
  });

  it('opens nothing for an article that does not exist', async () => {
    vi.mocked(fetchAlmanacArticle).mockRejectedValueOnce(new Error('404'));
    renderWithRouter(<AlmanacPage />, '/almanac/no-such-article');
    await screen.findByText('Read of the day');
    expect(screen.queryByText('✕')).toBeNull();
  });
});

describe('StoryModal', () => {
  const story: AlmanacArticle = {
    slug: 'test-story',
    cat: 'test',
    emoji: '🧪',
    tag: 'TEST',
    year: '2024',
    grad: 'linear-gradient(135deg,#000,#333)',
    title: 'Test Story',
    excerpt: 'A test',
    fullText: 'First paragraph\n\nSecond paragraph',
    author: 'Tester',
    readTime: '3 min',
  };

  it('renders story content', () => {
    render(<StoryModal story={story} onClose={vi.fn()} />);
    expect(screen.getByText('Test Story')).toBeInTheDocument();
    expect(screen.getByText('First paragraph')).toBeInTheDocument();
    expect(screen.getByText('Second paragraph')).toBeInTheDocument();
    expect(screen.getByText('TEST')).toBeInTheDocument();
    expect(screen.getByText('2024')).toBeInTheDocument();
    expect(screen.queryByText('🧪')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<StoryModal story={story} onClose={onClose} />);
    fireEvent.click(screen.getByText('✕'));
    expect(onClose).toHaveBeenCalled();
  });

  it('calls onClose when overlay is clicked', () => {
    const onClose = vi.fn();
    render(<StoryModal story={story} onClose={onClose} />);
    const overlay = document.querySelector('.story-overlay')!;
    fireEvent.mouseDown(overlay);
    expect(onClose).toHaveBeenCalled();
  });

  it('does not call onClose when modal content is clicked', () => {
    const onClose = vi.fn();
    render(<StoryModal story={story} onClose={onClose} />);
    const modal = document.querySelector('.story-modal')!;
    fireEvent.mouseDown(modal);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('calls onClose on Escape key', () => {
    const onClose = vi.fn();
    render(<StoryModal story={story} onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('ignores other keys', () => {
    const onClose = vi.fn();
    render(<StoryModal story={story} onClose={onClose} />);
    fireEvent.keyDown(document, { key: 'Enter' });
    fireEvent.keyDown(document, { key: 'a' });
    expect(onClose).not.toHaveBeenCalled();
  });
});
