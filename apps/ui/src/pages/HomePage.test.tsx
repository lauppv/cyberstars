import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import i18n from 'i18next';
import { fetchDaily } from '../services/dailyService';
import { getActivity } from '../services/profileService';

const mockNavigate = vi.fn();
vi.mock('react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router')>();
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(),
  wasSignedIn: vi.fn(() => false),
}));
vi.mock('../context/CurriculumContext', () => ({
  useCurriculum: vi.fn(() => ({ courses: [], isLoading: false })),
}));
vi.mock('../context/ProgressContext', () => ({
  useAllProgress: vi.fn(() => ({
    progressMap: {},
    failedCourses: new Set(),
    isLoading: false,
    refresh: vi.fn(),
  })),
}));
vi.mock('../hooks/useGamification', () => ({
  useGamification: vi.fn(() => ({
    totalCompleted: 10,
    totalLessons: 50,
    xp: {
      earnedXp: 40,
      totalXp: 1000,
      level: 1,
      titleKey: 'level.title.1',
      xpIntoLevel: 40,
      xpForLevelSpan: 100,
      xpPct: 40,
    },
    badges: [],
    perCourse: {},
    isLoading: false,
    refresh: vi.fn(),
  })),
}));
vi.mock('../components/layout/Topbar', () => ({
  Topbar: () => <nav data-testid="topbar">Topbar</nav>,
}));
vi.mock('./LandingPage', () => ({
  LandingPage: () => <div data-testid="landing" />,
}));
vi.mock('../components/ui/LoadingSpinner', () => ({
  LoadingSpinner: () => <div>Loading...</div>,
}));
vi.mock('../components/updates/UpdateChips', () => ({
  UpdateChips: () => <button>Update chip</button>,
}));
vi.mock('../hooks/useCodePreview', () => ({
  useCodePreview: vi.fn(() => null),
}));
vi.mock('../components/notifications/DashboardNotices', () => ({
  DashboardNotices: () => <div data-testid="notices" />,
}));
vi.mock('../services/dailyService', () => ({
  fetchDaily: vi.fn(() => Promise.resolve(null)),
}));
// No web course exists yet, so web-js plays a closed course here
vi.mock('@cyberstars/shared/constants', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@cyberstars/shared/constants')>()),
  isClosedCourse: (courseKey: string) => courseKey === 'web-js',
}));
vi.mock('../services/profileService', () => ({
  getActivity: vi.fn(() => Promise.resolve({ streak: 0, lastActiveAt: null, activity: [] })),
}));
const { useAuth, wasSignedIn } = await import('../context/AuthContext');
const mockUseAuth = vi.mocked(useAuth);
const mockWasSignedIn = vi.mocked(wasSignedIn);

const { useCurriculum } = await import('../context/CurriculumContext');
const mockUseCurriculum = vi.mocked(useCurriculum);

const { useAllProgress } = await import('../context/ProgressContext');
const mockUseAllProgress = vi.mocked(useAllProgress);

const { useCodePreview } = await import('../hooks/useCodePreview');
const mockUseCodePreview = vi.mocked(useCodePreview);

const { HomePage } = await import('./HomePage');

const loggedInAuth = {
  isLoggedIn: true,
  isLoading: false,
  user: {
    id: 1,
    name: 'Alice',
    email: 'a@t.com',
    role: 'USER' as const,
    avatarUrl: null,
    bio: null,
    status: null,
    statusExpiresAt: null,
    pendingEmail: null,
    emailConfirmed: true,
    confirmLinkSent: false,
    createdAt: '2024-01-01T00:00:00Z',
    showBio: true,
    showStats: true,
    showProgress: true,
    showConnections: true,
    onboardedAt: '2024-01-01T00:00:00Z',
    placementLevel: null,
    interests: ['python'],
    codeLanguage: null,
    showEmoji: true,
  },
  sessionEnded: false,
  dismissSessionEnded: vi.fn(),
  login: vi.fn(),
  signup: vi.fn(),
  logout: vi.fn(),
  refreshUser: vi.fn(),
} as ReturnType<typeof useAuth>;

const loggedOutAuth = {
  isLoggedIn: false,
  isLoading: false,
  user: null,
  sessionEnded: false,
  dismissSessionEnded: vi.fn(),
  login: vi.fn(),
  signup: vi.fn(),
  logout: vi.fn(),
  refreshUser: vi.fn(),
} as ReturnType<typeof useAuth>;

const pythonCourse = {
  key: 'python',
  title: 'Python',
  description: 'Learn Python',
  lessons: [
    { slug: 'intro', title: 'Intro', sortOrder: 1 },
    { slug: 'booleans', title: 'Booleans', sortOrder: 2 },
  ],
};

function renderPage() {
  return render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mockUseAllProgress.mockReturnValue({
    progressMap: {},
    failedCourses: new Set(),
    isLoading: false,
    refresh: vi.fn(),
  });
  mockUseCurriculum.mockReturnValue({ courses: [], isLoading: false, refresh: vi.fn() });
  mockUseCodePreview.mockReturnValue(null);
});

// The language is a global i18n singleton; reset it so the ro test can't leak.
afterEach(async () => {
  await i18n.changeLanguage('en');
});

describe('HomePage', () => {
  it('shows the spinner while auth loads in a browser that last saw a student', () => {
    mockWasSignedIn.mockReturnValueOnce(true);
    mockUseAuth.mockReturnValue({ ...loggedOutAuth, isLoading: true });
    renderPage();
    expect(screen.getByText('Loading...')).toBeDefined();
    expect(screen.queryByTestId('landing')).toBeNull();
  });

  it('keeps the landing page up while auth loads for anyone else', () => {
    mockUseAuth.mockReturnValue({ ...loggedOutAuth, isLoading: true });
    renderPage();
    expect(screen.getByTestId('landing')).toBeDefined();
    expect(screen.queryByText('Loading...')).toBeNull();
  });

  it('shows a visitor the landing page instead of the dashboard', () => {
    mockUseAuth.mockReturnValue(loggedOutAuth);
    renderPage();
    expect(screen.getByTestId('landing')).toBeDefined();
    expect(screen.queryByTestId('topbar')).toBeNull();
  });

  it('renders dashboard when logged in', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    renderPage();
    expect(screen.getByTestId('topbar')).toBeDefined();
    expect(screen.queryByTestId('landing')).toBeNull();
  });

  it('shows the spinner, not the first lesson, until the progress is in', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: true,
      refresh: vi.fn(),
    });
    const { rerender } = renderPage();
    expect(screen.getByText('Loading...')).toBeDefined();
    expect(screen.queryByText('Continue where you left off')).toBeNull();
    expect(screen.queryByText('Intro')).toBeNull();

    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: {
          courseKey: 'python',
          earnedXp: 0,
          totalXp: 0,
          completed: 1,
          total: 2,
          lessons: [
            {
              slug: 'intro',
              title: 'Intro',
              completed: true,
              completedAt: null,
              lastAccessedAt: null,
            },
            {
              slug: 'booleans',
              title: 'Booleans',
              completed: false,
              completedAt: null,
              lastAccessedAt: '2025-01-01T00:00:00Z',
            },
          ],
        },
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    rerender(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );
    expect(screen.queryByText('Loading...')).toBeNull();
    const card = screen.getByText('Continue where you left off').closest('.glass') as HTMLElement;
    expect(within(card).getByText('Booleans')).toBeInTheDocument();
    expect(within(card).queryByText('Intro')).toBeNull();
    expect(screen.getByRole('img', { name: 'Level 1, 40%' })).toBeInTheDocument();
  });

  it('shows continue where you left off section', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: {
          courseKey: 'python',
          earnedXp: 0,
          totalXp: 0,
          completed: 1,
          total: 2,
          lessons: [
            {
              slug: 'intro',
              title: 'Intro',
              completed: true,
              completedAt: null,
              lastAccessedAt: '2025-01-01T00:00:00Z',
            },
            {
              slug: 'booleans',
              title: 'Booleans',
              completed: false,
              completedAt: null,
              lastAccessedAt: null,
            },
          ],
        },
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(screen.getByText('Continue where you left off')).toBeDefined();
    expect(screen.getAllByText('Intro').length).toBeGreaterThanOrEqual(1);
  });

  it('renders the recently accessed list with formatted timestamps for each entry', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    const now = Date.now();
    const iso = (msAgo: number) => new Date(now - msAgo).toISOString();
    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: {
          courseKey: 'python',
          earnedXp: 0,
          totalXp: 0,
          completed: 0,
          total: 2,
          lessons: [
            {
              slug: 'intro',
              title: 'Intro',
              completed: false,
              completedAt: null,
              lastAccessedAt: iso(5 * 60_000), // 5 min ago → minAgo
            },
            {
              slug: 'booleans',
              title: 'Booleans',
              completed: false,
              completedAt: null,
              lastAccessedAt: iso(3 * 60 * 60_000), // 3 hours ago → hourAgo
            },
          ],
        },
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    const recent = screen.getByRole('navigation', { name: 'Recently accessed' });
    // Each entry is a link to its lesson, with how long ago it was opened
    const links = within(recent).getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link.getAttribute('href')).toMatch(/^\/lesson\/python\//);
      expect(link.textContent).toMatch(/ago$/i);
    }
  });

  it('lists no recent lesson of a closed course', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    const lesson = (slug: string, title: string) => ({
      slug,
      title,
      completed: false,
      completedAt: null,
      lastAccessedAt: new Date(Date.now() - 60_000).toISOString(),
    });
    const course = (courseKey: string, lessons: ReturnType<typeof lesson>[]) => ({
      courseKey,
      earnedXp: 0,
      totalXp: 0,
      completed: 0,
      total: lessons.length,
      lessons,
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: course('python', [lesson('intro', 'Intro')]),
        'web-js': course('web-js', [lesson('arrays', 'Arrays')]),
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(screen.getAllByText('Intro').length).toBeGreaterThan(0);
    expect(screen.queryByText('Arrays')).not.toBeInTheDocument();
  });

  it('keeps the challenge opened last in Recently accessed and leaves out the Continue lesson', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    const lesson = (slug: string, title: string, minutesAgo: number) => ({
      slug,
      title,
      completed: false,
      completedAt: null,
      lastAccessedAt: new Date(Date.now() - minutesAgo * 60_000).toISOString(),
    });
    const course = (courseKey: string, lessons: ReturnType<typeof lesson>[]) => ({
      courseKey,
      earnedXp: 0,
      totalXp: 0,
      completed: 0,
      total: lessons.length,
      lessons,
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: course('python', [lesson('intro', 'Intro', 2), lesson('booleans', 'Booleans', 9)]),
        'algo-python': course('algo-python', [lesson('two-sum', 'Two Sum', 1)]),
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    const recent = screen.getByRole('navigation', { name: 'Recently accessed' });
    expect(within(recent).getByText('Two Sum')).toBeInTheDocument();
    expect(within(recent).getByText('Booleans')).toBeInTheDocument();
    expect(within(recent).queryByText('Intro')).not.toBeInTheDocument();
  });

  it('makes the whole continue card a link to the lesson', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: {
          courseKey: 'python',
          earnedXp: 0,
          totalXp: 0,
          completed: 0,
          total: 2,
          lessons: [
            {
              slug: 'intro',
              title: 'Intro',
              completed: false,
              completedAt: null,
              lastAccessedAt: '2025-01-01T00:00:00Z',
            },
          ],
        },
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    const card = screen.getByText('Continue where you left off').closest('.glass') as HTMLElement;
    // One link, named by the lesson: the Continue pill is only its picture
    const links = within(card).getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAccessibleName('Intro');
    expect(links[0]).toHaveAttribute('href', '/lesson/python/intro');
    expect(within(card).getByText('Continue')).toHaveAttribute('aria-hidden', 'true');
    expect(within(card).getByText('0% complete')).toBeInTheDocument();
    // Nothing is shown of the code until it is read
    expect(card.querySelector('pre')).toBeNull();
    expect(mockUseCodePreview).toHaveBeenCalledWith('python', 'intro');
  });

  it("shows the top of the lesson's code in the continue window", () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseCodePreview.mockReturnValue('names = ["Ada"]\nprint(names)');
    renderPage();
    const code = screen
      .getByText('Continue where you left off')
      .closest('.glass')!
      .querySelector('pre')!;
    expect(code.textContent).toContain('names = ["Ada"]');
    // A picture of the code: readers get the lesson's link, not its lines
    expect(code.parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('opens Progress from the pane with the level, the streak, the lessons done and the badges', async () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    vi.mocked(getActivity).mockResolvedValueOnce({
      streak: 4,
      lastActiveAt: new Date().toISOString(),
      activity: [{ at: new Date().toISOString(), kind: 'lesson' }],
    });
    renderPage();
    const pane = screen.getByRole('link', { name: /Progress/ });
    expect(pane).toHaveAttribute('href', '/progress');
    expect(within(pane).getByText('40 / 100 XP to level 2')).toBeInTheDocument();
    expect(within(pane).getByText('Lessons Done').parentElement).toHaveTextContent('10');
    expect(within(pane).getByText('Badges').parentElement).toHaveTextContent('0');
    // The streak shows a dash until the activity is in
    expect(within(pane).getByText('Day Streak').parentElement).toHaveTextContent('-');
    await waitFor(() =>
      expect(within(pane).getByText('Day Streak').parentElement).toHaveTextContent('4'),
    );
    // This week's seven days as dots, today's lit
    const dots = pane.querySelectorAll('[aria-hidden="true"] > .rounded-full.w-2');
    expect(dots).toHaveLength(7);
    expect([...dots].filter((d) => d.className.includes('accent-light'))).toHaveLength(1);
  });

  it('shows activity heatmap when logged in', () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    renderPage();
    expect(screen.getByText('Activity')).toBeDefined();
  });

  it("shows a student what's new", () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    renderPage();
    expect(screen.getByText('Update chip')).toBeDefined();
  });

  it("opens the admins' announcements and polls on the dashboard", () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    renderPage();
    expect(screen.getByTestId('notices')).toBeInTheDocument();
  });

  it('opens no announcements on the landing page', () => {
    mockUseAuth.mockReturnValue(loggedOutAuth);
    renderPage();
    expect(screen.queryByTestId('notices')).toBeNull();
  });

  it("counts the day's lessons, algorithms and recaps from the server on the heatmap", async () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    const now = new Date().toISOString();
    vi.mocked(getActivity).mockResolvedValueOnce({
      streak: 1,
      lastActiveAt: now,
      activity: [
        { at: now, kind: 'lesson' },
        { at: now, kind: 'lesson' },
        { at: now, kind: 'algo' },
        { at: now, kind: 'recap' },
      ],
    });
    renderPage();
    expect(await screen.findByTitle(/: 2 lessons · 1 algorithm · 1 recap$/)).toBeDefined();
  });

  it('renders the lesson- and algo-of-the-day cards with XP and bonus', async () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    vi.mocked(fetchDaily).mockResolvedValueOnce({
      lesson: { courseKey: 'python', slug: 'intro', title: 'Intro', kind: 'lesson' },
      algo: { courseKey: 'python', slug: 'booleans', title: 'Booleans', kind: 'algo' },
      bonusRatio: 0.2,
    } as never);
    renderPage();
    const heading = await screen.findByText('Lesson of the Day');
    expect(screen.getByText('Algorithm of the Day')).toBeInTheDocument();
    // each names its course under the heading and offers the day's bonus
    const card = heading.closest('.glass') as HTMLElement;
    expect(within(card).getByText('Python')).toBeInTheDocument();
    expect(within(card).getByText(/\+20% today/)).toBeInTheDocument();
    expect(screen.queryByText('Recommended')).toBeNull();
  });

  it('shows the completed state for a done daily pick, the whole card opening it', async () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {
        python: {
          courseKey: 'python',
          earnedXp: 0,
          totalXp: 0,
          completed: 1,
          total: 2,
          lessons: [
            {
              slug: 'intro',
              title: 'Intro',
              completed: true,
              completedAt: '2025-01-01T00:00:00Z',
              lastAccessedAt: '2025-01-01T00:00:00Z',
            },
          ],
        },
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    vi.mocked(fetchDaily).mockResolvedValueOnce({
      lesson: { courseKey: 'python', slug: 'intro', title: 'Intro', kind: 'lesson' },
      algo: null,
      bonusRatio: 0,
    } as never);
    renderPage();
    const heading = await screen.findByText('Lesson of the Day');
    const card = heading.closest('a');
    expect(card).toHaveAttribute('href', '/lesson/python/intro');
    expect(within(card!).getByRole('img', { name: 'Completed' })).toBeInTheDocument();
    expect(within(card!).getByText("You've completed today's lesson.")).toBeInTheDocument();
  });

  it('keeps the daily section empty when the fetch fails', async () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    vi.mocked(fetchDaily).mockRejectedValueOnce(new Error('boom'));
    renderPage();
    await waitFor(() => expect(screen.queryByText('Lesson of the Day')).not.toBeInTheDocument());
  });

  it('falls back to the raw course key when the daily pick course is unknown', async () => {
    mockUseAuth.mockReturnValue(loggedInAuth);
    mockUseCurriculum.mockReturnValue({ courses: [], isLoading: false, refresh: vi.fn() });
    vi.mocked(fetchDaily).mockResolvedValueOnce({
      lesson: { courseKey: 'ghost-course', slug: 'x', title: 'Ghost Lesson', kind: 'lesson' },
      algo: null,
      bonusRatio: 0,
    } as never);
    renderPage();
    expect(await screen.findByText('Ghost Lesson')).toBeInTheDocument();
  });
});
