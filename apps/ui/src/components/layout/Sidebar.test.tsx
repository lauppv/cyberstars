import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

const h = vi.hoisted(() => ({
  navigate: vi.fn(),
  logout: vi.fn(),
  canAccess: vi.fn((..._a: unknown[]) => true),
  // Launched (false) or still in preview (true)
  preview: { webDevelopment: false, projects: false, books: false } as Record<string, boolean>,
  // Whether a course's card on Courses says New or New lessons
  coursesNew: false,
  auth: {
    user: null as null | { name: string; email: string; role: string; avatarUrl: string | null },
  },
  messages: { enabled: true, totalUnread: 0 },
  sections: {
    support: [] as { entityId: number; title: string }[],
    connections: 0,
    laniakea: 0,
  },
  tutor: { open: false, toggle: vi.fn() },
  progress: { progressMap: {} as Record<string, unknown>, isLoading: false },
}));

vi.mock('react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router')>();
  return { ...actual, useNavigate: () => h.navigate };
});
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ ...h.auth, logout: h.logout }),
}));
vi.mock('../../context/MessagesContext', () => ({ useMessages: () => h.messages }));
vi.mock('../../context/NotificationContext', () => ({
  useNotifications: () => ({ sections: h.sections }),
}));
vi.mock('../../context/TutorContext', () => ({ useTutor: () => h.tutor }));
vi.mock('../../context/ProgressContext', () => ({ useAllProgress: () => h.progress }));
vi.mock('../../hooks/useGamification', () => ({
  useGamification: () => ({
    xp: { level: 3, xpIntoLevel: 40, xpForLevelSpan: 500, titleKey: 'level.title.3' },
  }),
}));
vi.mock('@cyberstars/shared/features', () => ({
  canAccessFeature: (...a: unknown[]) => h.canAccess(...a),
  PREVIEW_FEATURES: h.preview,
}));

vi.mock('../../constants/newMarks', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../constants/newMarks')>()),
  coursesHaveNews: () => h.coursesNew,
}));

import { Sidebar } from './Sidebar';

const USER = { name: 'Ada', email: 'ada@example.com', role: 'USER', avatarUrl: null };

function renderSidebar(path = '/', onNavigate = vi.fn()) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Sidebar state="open" onNavigate={onNavigate} />
    </MemoryRouter>,
  );
  return onNavigate;
}

beforeEach(() => {
  vi.clearAllMocks();
  h.canAccess.mockReturnValue(true);
  h.preview.webDevelopment = false;
  h.preview.projects = false;
  h.preview.books = false;
  h.coursesNew = false;
  h.auth = { user: null };
  h.messages = { enabled: true, totalUnread: 0 };
  h.sections = { support: [], connections: 0, laniakea: 0 };
  h.tutor = { open: false, toggle: vi.fn() };
  h.progress = { progressMap: {}, isLoading: false };
  h.logout.mockResolvedValue(undefined);
});

describe('Sidebar', () => {
  it('shows a guest only Courses, Algorithms, Projects, the Almanac, the Books and a sign in link', () => {
    renderSidebar();
    const links = screen
      .getAllByRole('link')
      .map((link) => link.textContent || link.getAttribute('aria-label'));
    expect(links).toEqual([
      'CyberStars',
      'Source code on GitHub',
      'Courses',
      'Algorithms',
      'Projects',
      'Almanac',
      'BooksNew',
      'Sign in',
    ]);
  });

  it('opens the code on GitHub in a new tab, next to the logo that leads home', () => {
    renderSidebar();
    expect(screen.getByRole('link', { name: 'CyberStars' })).toHaveAttribute('href', '/');
    const github = screen.getByRole('link', { name: 'Source code on GitHub' });
    expect(github).toHaveAttribute('href', 'https://github.com/lauppv/cyberstars');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it("groups a student's rows by lines, with the tutor last", () => {
    h.auth = { user: USER };
    h.progress = { progressMap: {}, isLoading: true };
    renderSidebar();
    const nav = screen.getByRole('navigation');
    const groups = Array.from(nav.children).map((group) =>
      Array.from(group.children).map((row) => row.textContent),
    );
    expect(groups).toEqual([
      ['Dashboard', 'Courses', 'Algorithms', 'Projects', 'Progress'],
      ['Almanac', 'BooksNew', 'LaniakeaBeta', 'Leaderboard'],
      ['Messages', 'Connections'],
      ['Tutor'],
    ]);
    expect(screen.queryByText('Community')).toBeNull();
  });

  it('leads a student to Laniakea, saying how many of the first Python lessons still open it', () => {
    h.auth = { user: USER };
    // Four of the first six done; the seventh and eighth count for nothing
    const completed = [true, false, true, true, false, true, true, true];
    h.progress = {
      progressMap: {
        python: { lessons: completed.map((c, i) => ({ slug: `l${i}`, completed: c })) },
      },
      isLoading: false,
    };
    renderSidebar();
    const row = screen.getByRole('link', { name: /Laniakea/ });
    expect(row).toHaveAttribute('href', '/laniakea');
    expect(within(row).getByText('Beta')).toHaveAttribute(
      'title',
      expect.stringMatching(/^Still being built/),
    );
    expect(row).toHaveTextContent('2 lessons to go');
    // Under the name, with the Beta tag at the end of the row
    const note = within(row).getByText('2 lessons to go');
    expect(note.previousElementSibling).toHaveTextContent(/^Laniakea$/);
    expect(row.lastElementChild).toHaveTextContent(/^Beta$/);
  });

  it('drops the note once the game is open', () => {
    h.auth = { user: USER };
    h.progress = {
      progressMap: {
        python: {
          lessons: [1, 2, 3, 4, 5, 6].map((i) => ({ slug: `l${i}`, completed: true })),
        },
      },
      isLoading: false,
    };
    renderSidebar();
    expect(screen.getByRole('link', { name: /Laniakea/ })).toHaveTextContent(/^LaniakeaBeta$/);
  });

  it('says nothing about lessons left before progress has loaded', () => {
    h.auth = { user: USER };
    h.progress = { progressMap: {}, isLoading: true };
    renderSidebar();
    expect(screen.getByRole('link', { name: /Laniakea/ })).toHaveTextContent(/^LaniakeaBeta$/);
  });

  it('keeps Laniakea from guests', () => {
    renderSidebar();
    expect(screen.queryByText(/Laniakea/)).toBeNull();
  });

  it('marks the current section', () => {
    h.auth = { user: USER };
    renderSidebar('/courses');
    expect(screen.getByRole('link', { name: /^Courses/ })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute('aria-current');
  });

  it('counts an algorithm lesson as Algorithms and a course lesson as Courses', () => {
    renderSidebar('/lesson/algo-python/sum');
    expect(screen.getByRole('link', { name: 'Algorithms' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: /^Courses/ })).not.toHaveAttribute('aria-current');
  });

  it('counts a main course lesson as Courses', () => {
    renderSidebar('/lesson/python/booleans');
    expect(screen.getByRole('link', { name: /^Courses/ })).toHaveAttribute('aria-current', 'page');
  });

  it('reports navigation so the drawer can close', () => {
    const onNavigate = renderSidebar();
    fireEvent.click(screen.getByRole('link', { name: /^Courses/ }));
    expect(onNavigate).toHaveBeenCalled();
  });

  it('shows community features and the unread count to a signed in user', () => {
    h.auth = { user: USER };
    h.messages = { enabled: true, totalUnread: 12 };
    renderSidebar();
    expect(screen.getByRole('link', { name: /Messages/ })).toHaveTextContent('9+');
    expect(screen.getByRole('link', { name: 'Leaderboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Connections' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Settings' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Support' })).toBeInTheDocument();
  });

  it('counts on each row what it has unread, never announcements or polls', () => {
    h.auth = { user: USER };
    h.sections = {
      support: [{ entityId: 3, title: 'Login' }],
      connections: 12,
      laniakea: 4,
    };
    renderSidebar();
    expect(screen.getByRole('link', { name: /Support/ })).toHaveTextContent(/^Support1$/);
    expect(screen.getByRole('link', { name: /Connections/ })).toHaveTextContent('9+');
    expect(screen.getByRole('link', { name: /Laniakea/ })).toHaveTextContent(/4$/);
  });

  it('shows no count on a row with nothing unread', () => {
    h.auth = { user: USER };
    renderSidebar();
    expect(screen.getByRole('link', { name: 'Support' })).toHaveTextContent(/^Support$/);
    expect(screen.getByRole('link', { name: 'Connections' })).toHaveTextContent(/^Connections$/);
  });

  it('keeps gated features in place but leads nowhere', () => {
    h.auth = { user: USER };
    h.messages = { enabled: false, totalUnread: 0 };
    h.canAccess.mockReturnValue(false);
    renderSidebar();
    expect(
      screen.queryByRole('link', { name: /Messages|Leaderboard|Connections|Books/ }),
    ).toBeNull();
    expect(screen.queryByRole('button', { name: 'Tutor' })).toBeNull();
    expect(screen.getAllByText('Coming soon')).toHaveLength(6);
  });

  it.each([
    ['a student', USER],
    ['a guest', null],
  ])('lists Projects as coming soon to %s the feature rule keeps out', (_who, user) => {
    h.auth = { user };
    h.canAccess.mockImplementation((key) => key !== 'projects');
    renderSidebar();
    expect(h.canAccess).toHaveBeenCalledWith('projects', user?.role, expect.any(Boolean));
    expect(screen.queryByRole('link', { name: /Projects/ })).toBeNull();
    expect(screen.getByText('Projects').parentElement).toHaveAttribute('aria-disabled', 'true');
  });

  it.each([
    ['a student', USER],
    ['a guest', null],
  ])('lists the Books as coming soon to %s the feature rule keeps out', (_who, user) => {
    h.auth = { user };
    h.canAccess.mockImplementation((key) => key !== 'books');
    renderSidebar();
    expect(h.canAccess).toHaveBeenCalledWith('books', user?.role, expect.any(Boolean));
    expect(screen.queryByRole('link', { name: /Books/ })).toBeNull();
    const row = screen.getByText('Books').parentElement;
    expect(row).toHaveAttribute('aria-disabled', 'true');
    expect(row).toHaveTextContent(/^BooksComing soon$/);
  });

  it('opens the Books, still coming soon in preview, to whoever the feature rule lets in', () => {
    h.preview.books = true;
    h.auth = { user: { ...USER, role: 'ADMIN' } };
    renderSidebar();
    const link = screen.getByRole('link', { name: /Books/ });
    expect(link).toHaveAttribute('href', '/books');
    expect(link).toHaveTextContent(/^BooksComing soon$/);
  });

  it.each([
    ['a student', USER],
    ['a guest', null],
  ])('leads %s to the Books, marked New, once they launch', (_who, user) => {
    h.auth = { user };
    renderSidebar();
    const link = screen.getByRole('link', { name: /Books/ });
    expect(link).toHaveAttribute('href', '/books');
    expect(link).toHaveTextContent(/^BooksNew$/);
  });

  it('opens Projects, still coming soon in preview, to whoever the feature rule lets in', () => {
    h.preview.projects = true;
    h.auth = { user: { ...USER, role: 'ADMIN' } };
    renderSidebar();
    const link = screen.getByRole('link', { name: /Projects/ });
    expect(link).toHaveAttribute('href', '/projects');
    expect(link).toHaveTextContent(/^ProjectsComing soon$/);
  });

  it('shows Courses and Projects without a New mark once Web Development and Projects launch', () => {
    h.auth = { user: USER };
    renderSidebar();
    for (const name of ['Courses', 'Projects']) {
      const link = screen.getByRole('link', { name: new RegExp(name) });
      expect(link).toHaveTextContent(new RegExp(`^${name}$`));
    }
  });

  it('marks Courses New while a course on it says New or New lessons', () => {
    h.coursesNew = true;
    renderSidebar();
    expect(screen.getByRole('link', { name: /Courses/ })).toHaveTextContent(/^CoursesNew$/);
  });

  it("toggles the tutor's panel", () => {
    h.auth = { user: USER };
    const onNavigate = renderSidebar();
    const tutor = screen.getByRole('button', { name: 'Tutor' });
    expect(tutor).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(tutor);
    expect(h.tutor.toggle).toHaveBeenCalled();
    expect(onNavigate).toHaveBeenCalled();
  });

  it('marks the tutor while its panel is open', () => {
    h.auth = { user: USER };
    h.tutor = { open: true, toggle: vi.fn() };
    renderSidebar();
    expect(screen.getByRole('button', { name: 'Tutor' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('opens the account menu and navigates from it', () => {
    h.auth = { user: USER };
    const onNavigate = renderSidebar();
    fireEvent.click(screen.getByRole('button', { name: /Ada/ }));
    const menu = screen.getByRole('menu');
    expect(within(menu).getByText('ada@example.com')).toBeInTheDocument();
    expect(within(menu).queryByText('Admin Dashboard')).toBeNull();
    fireEvent.click(within(menu).getByText('Profile'));
    expect(h.navigate).toHaveBeenCalledWith('/profile');
    expect(onNavigate).toHaveBeenCalled();
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('shows the admin entry to admins', () => {
    h.auth = { user: { ...USER, role: 'ADMIN' } };
    renderSidebar();
    fireEvent.click(screen.getByRole('button', { name: /Ada/ }));
    fireEvent.click(screen.getByText('Admin Dashboard'));
    expect(h.navigate).toHaveBeenCalledWith('/admin');
  });

  it('signs out and returns to the sign in page', async () => {
    h.auth = { user: USER };
    renderSidebar();
    fireEvent.click(screen.getByRole('button', { name: /Ada/ }));
    fireEvent.click(screen.getByText('Sign out'));
    await Promise.resolve();
    expect(h.logout).toHaveBeenCalled();
    expect(h.navigate).toHaveBeenCalledWith('/getstarted');
  });

  it('closes the account menu on Escape and on an outside click', () => {
    h.auth = { user: USER };
    renderSidebar();
    const trigger = screen.getByRole('button', { name: /Ada/ });
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'a' });
    expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();

    fireEvent.click(trigger);
    fireEvent.mouseDown(screen.getByRole('menu'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menu')).toBeNull();
  });
});
