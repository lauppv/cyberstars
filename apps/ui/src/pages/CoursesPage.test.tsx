import { afterEach, describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';

const mockNavigate = vi.fn();
vi.mock('react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router')>();
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(() => ({ isLoggedIn: false, isLoading: false })),
}));
vi.mock('../context/CurriculumContext', () => ({
  useCurriculum: vi.fn(),
}));
vi.mock('../context/ProgressContext', () => ({
  useAllProgress: vi.fn(() => ({ progressMap: {}, failedCourses: new Set(), isLoading: false })),
}));
vi.mock('../hooks/useGamification', () => ({
  useGamification: vi.fn(() => ({
    totalCompleted: 0,
    totalLessons: 0,
    badges: [],
    perCourse: {},
    isLoading: false,
    refresh: vi.fn(),
  })),
}));
vi.mock('../components/layout/Topbar', () => ({
  Topbar: () => <nav data-testid="topbar">Topbar</nav>,
}));
// The web courses under Web Development: one, as today, or more, as a test sets
const web = vi.hoisted(() => ({ keys: ['web-dev'] as readonly string[] }));
vi.mock('@cyberstars/shared/constants', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@cyberstars/shared/constants')>()),
  get WEB_COURSE_KEYS() {
    return web.keys;
  },
}));

const { useCurriculum } = await import('../context/CurriculumContext');
const mockUseCurriculum = vi.mocked(useCurriculum);

const { useAuth } = await import('../context/AuthContext');
const mockUseAuth = vi.mocked(useAuth);

const { useAllProgress } = await import('../context/ProgressContext');
const mockUseAllProgress = vi.mocked(useAllProgress);

const { CoursesPage } = await import('./CoursesPage');

const { PREVIEW_FEATURES } = await import('@cyberstars/shared/features');

// Web Development back in preview for one test
function inPreview(fn: () => void) {
  const original = PREVIEW_FEATURES.webDevelopment;
  PREVIEW_FEATURES.webDevelopment = true;
  try {
    fn();
  } finally {
    PREVIEW_FEATURES.webDevelopment = original;
  }
}

function signedInAs(role?: 'USER' | 'ADMIN' | 'FOUNDER') {
  mockUseAuth.mockReturnValue(
    (role
      ? { isLoggedIn: true, isLoading: false, user: { role } }
      : { isLoggedIn: false, isLoading: false }) as unknown as ReturnType<typeof useAuth>,
  );
}

function renderPage(path = '/courses') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:course" element={<CoursesPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

const pythonCourse = {
  key: 'python',
  title: 'Python',
  description: 'Learn Python',
  lessons: [
    { slug: 'intro', title: 'Intro', sortOrder: 1 },
    { slug: 'booleans', title: 'Booleans', sortOrder: 2 },
  ],
};

const javaCourse = {
  key: 'java',
  title: 'Java',
  description: 'Learn Java',
  lessons: [{ slug: 'intro', title: 'Intro', sortOrder: 1 }],
};

const treesCourse = {
  key: 'trees-graphs',
  title: 'Trees and Graphs',
  description: 'Trees and graphs in any language',
  lessons: [{ slug: 'trees', title: 'Trees', sortOrder: 1 }],
};

const gitCourse = {
  key: 'git',
  title: 'Git',
  description: 'Learn Git',
  lessons: [{ slug: 'meet-git', title: 'Meet Git', sortOrder: 1 }],
};

const linuxCourse = {
  key: 'linux',
  title: 'Linux',
  description: 'Learn the terminal',
  lessons: [{ slug: 'what-is-terminal', title: 'What Is a Terminal', sortOrder: 1 }],
};

const embeddedCourse = {
  key: 'embedded',
  title: 'Embedded Programming',
  description: 'Drive a rover on Mars',
  lessons: [{ slug: 'first-light', title: 'First Light', sortOrder: 1 }],
};

const webCourse = {
  key: 'web-dev',
  title: 'Web Development',
  description: 'Build a website of your own',
  lessons: [{ slug: 'first-page', title: 'Your First Tag', sortOrder: 1 }],
};

const jsCourse = {
  key: 'javascript',
  title: 'JavaScript',
  description: 'Learn JavaScript',
  lessons: [{ slug: 'console-log', title: 'console.log', sortOrder: 1 }],
};

const cssCourse = {
  key: 'css',
  title: 'CSS',
  description: 'Learn CSS',
  lessons: [{ slug: 'selectors', title: 'Selectors', sortOrder: 1 }],
};

// A set in its place in the row, found by its title. Every set is drawn in
// the middle and as the half circles beside it, the ones not showing hidden
// from screen readers, so the title alone is found more than once
const setCard = (title: string | RegExp) =>
  screen
    .getAllByTestId('set-slot')
    .find((slot) =>
      within(slot).queryByRole('heading', { name: title, hidden: true }),
    ) as HTMLElement;

describe('CoursesPage', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('shows a multi-language course without its languages, no longer Beta', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse, treesCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(screen.queryByText('Python · Java · C')).toBeNull();
    expect(screen.queryByText('Beta')).toBeNull();

    renderPage('/courses/trees-graphs');
    expect(screen.getByRole('link', { name: /Trees/ })).toBeInTheDocument();
    expect(screen.queryByText('Beta')).toBeNull();
  });

  it('shows the one web course as Web Development, with no mark, and opens its lessons at once', () => {
    vi.stubEnv('PROD', true);
    signedInAs('USER');
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse, webCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockNavigate.mockClear();
    const { unmount } = renderPage();
    const card = setCard('Web Development');
    expect(within(card).queryByText('HTML · CSS · JavaScript')).toBeNull();
    expect(within(card).queryByText('New')).toBeNull();
    expect(within(card).queryByText('Coming soon')).toBeNull();
    fireEvent.click(within(card).getByRole('button', { name: /View Syllabus/, hidden: true }));
    expect(mockNavigate).toHaveBeenCalledWith('/courses/web-dev');
    unmount();

    // Its lessons open over the other courses, and close back to them
    mockNavigate.mockClear();
    const opened = renderPage('/courses/web-dev');
    expect(screen.getByRole('link', { name: /Your First Tag/ })).toHaveAttribute(
      'href',
      '/lesson/web-dev/first-page',
    );
    expect(setCard('Python')).toBeDefined();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(mockNavigate).toHaveBeenCalledWith('/courses');
    opened.unmount();

    // The card's old address opens them too
    renderPage('/courses/web');
    expect(screen.getByRole('link', { name: /Your First Tag/ })).toBeInTheDocument();
    signedInAs();
  });

  it('in preview shows Web Development as coming soon in production, opening for admins and the founder only', () => {
    inPreview(() => {
      vi.stubEnv('PROD', true);
      mockUseCurriculum.mockReturnValue({
        courses: [pythonCourse, webCourse],
        isLoading: false,
        refresh: vi.fn(),
      });
      for (const role of [undefined, 'USER', 'ADMIN', 'FOUNDER'] as const) {
        signedInAs(role);
        mockNavigate.mockClear();
        const opens = role === 'ADMIN' || role === 'FOUNDER';
        const { unmount } = renderPage();
        const card = setCard('Web Development');
        expect(within(card).getByText('Coming soon')).toBeInTheDocument();
        expect(within(card).queryByText('New')).toBeNull();
        // Its title opens it only for those let in
        const title = within(card).queryByRole('button', { name: 'Web Development', hidden: true });
        expect(title !== null).toBe(opens);
        if (title) fireEvent.click(title);
        expect(mockNavigate).toHaveBeenCalledTimes(opens ? 1 : 0);
        unmount();

        const inside = renderPage('/courses/web-dev');
        expect(screen.queryByRole('link', { name: /Your First Tag/ }) !== null).toBe(opens);
        inside.unmount();
      }
      signedInAs();
    });
  });

  it('in preview shows Git as coming soon to everyone in production, opening for admins and the founder only', () => {
    const original = PREVIEW_FEATURES.gitCourse;
    PREVIEW_FEATURES.gitCourse = true;
    try {
      vi.stubEnv('PROD', true);
      mockUseCurriculum.mockReturnValue({
        courses: [pythonCourse, gitCourse],
        isLoading: false,
        refresh: vi.fn(),
      });
      for (const role of [undefined, 'USER', 'ADMIN', 'FOUNDER'] as const) {
        signedInAs(role);
        mockNavigate.mockClear();
        const opens = role === 'ADMIN' || role === 'FOUNDER';
        const { unmount } = renderPage();
        const card = setCard('Git');
        expect(within(card).getByText('Coming soon')).toBeInTheDocument();
        // Its title opens it only for those let in
        const title = within(card).queryByRole('button', { name: 'Git', hidden: true });
        expect(title !== null).toBe(opens);
        if (title) fireEvent.click(title);
        expect(mockNavigate).toHaveBeenCalledTimes(opens ? 1 : 0);
        unmount();

        // Its own address opens the syllabus only for them too
        const inside = renderPage('/courses/git');
        expect(screen.queryByRole('link', { name: /Meet Git/ }) !== null).toBe(opens);
        inside.unmount();
      }
    } finally {
      PREVIEW_FEATURES.gitCourse = original;
      signedInAs();
    }
  });

  it('once launched shows Git like any other course, marked New', () => {
    const original = PREVIEW_FEATURES.gitCourse;
    PREVIEW_FEATURES.gitCourse = false;
    try {
      vi.stubEnv('PROD', true);
      signedInAs('USER');
      mockUseCurriculum.mockReturnValue({
        courses: [pythonCourse, gitCourse],
        isLoading: false,
        refresh: vi.fn(),
      });
      renderPage('/courses/git');
      expect(within(setCard('Git')).queryByText('Coming soon')).toBeNull();
      expect(within(setCard('Git')).getByText('New')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Meet Git/ })).toBeInTheDocument();
    } finally {
      PREVIEW_FEATURES.gitCourse = original;
      signedInAs();
    }
  });

  it('marks Linux with New lessons, and no other course', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse, linuxCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(within(setCard('Linux')).getByText('New lessons')).toBeInTheDocument();
    expect(within(setCard('Python')).queryByText('New lessons')).toBeNull();
  });

  it('in preview shows Embedded Programming as coming soon to everyone in production, opening for admins and the founder only', () => {
    const original = PREVIEW_FEATURES.embeddedCourse;
    PREVIEW_FEATURES.embeddedCourse = true;
    vi.stubEnv('PROD', true);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse, gitCourse, embeddedCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    try {
      for (const role of [undefined, 'USER', 'ADMIN', 'FOUNDER'] as const) {
        signedInAs(role);
        mockNavigate.mockClear();
        const opens = role === 'ADMIN' || role === 'FOUNDER';
        const { unmount } = renderPage();
        const card = setCard('Embedded Programming');
        expect(within(card).getByText('Coming soon')).toBeInTheDocument();
        const title = within(card).queryByRole('button', {
          name: 'Embedded Programming',
          hidden: true,
        });
        expect(title !== null).toBe(opens);
        if (title) fireEvent.click(title);
        expect(mockNavigate).toHaveBeenCalledTimes(opens ? 1 : 0);
        unmount();

        const inside = renderPage('/courses/embedded');
        expect(screen.queryByRole('dialog') !== null).toBe(opens);
        inside.unmount();
      }
    } finally {
      PREVIEW_FEATURES.embeddedCourse = original;
      signedInAs();
    }
  });

  it('once launched shows Embedded Programming like any other course, marked New', () => {
    vi.stubEnv('PROD', true);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse, embeddedCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    try {
      for (const role of [undefined, 'USER'] as const) {
        signedInAs(role);
        const { unmount } = renderPage('/courses/embedded');
        const card = setCard('Embedded Programming');
        expect(within(card).queryByText('Coming soon')).toBeNull();
        expect(within(card).getByText('New')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /First Light/ })).toBeInTheDocument();
        unmount();
      }
    } finally {
      signedInAs();
    }
  });

  it('with several web courses lists them inside Web Development, and opens their syllabus over them', () => {
    web.keys = ['javascript', 'css'];
    try {
      mockUseCurriculum.mockReturnValue({
        courses: [pythonCourse, jsCourse, cssCourse],
        isLoading: false,
        refresh: vi.fn(),
      });
      mockNavigate.mockClear();
      const outside = renderPage();
      // A web course has no card of its own next to the others
      expect(screen.queryByText('JavaScript')).toBeNull();
      const card = setCard('Web Development');
      expect(within(card).queryByText('New')).toBeNull();
      fireEvent.click(within(card).getByRole('button', { name: /View Courses/, hidden: true }));
      expect(mockNavigate).toHaveBeenCalledWith('/courses/web');
      outside.unmount();

      mockNavigate.mockClear();
      const { unmount } = renderPage('/courses/web');
      expect(setCard('JavaScript')).toBeDefined();
      expect(setCard('CSS')).toBeDefined();
      expect(screen.queryByText('Python')).toBeNull();
      fireEvent.click(
        within(setCard('JavaScript')).getByRole('button', { name: 'JavaScript', hidden: true }),
      );
      expect(mockNavigate).toHaveBeenCalledWith('/courses/javascript');
      unmount();

      mockNavigate.mockClear();
      renderPage('/courses/javascript');
      expect(screen.getByRole('link', { name: /console\.log/ })).toHaveAttribute(
        'href',
        '/lesson/javascript/console-log',
      );
      expect(screen.queryByText('Python')).toBeNull();
      fireEvent.click(screen.getByRole('button', { name: 'Close' }));
      expect(mockNavigate).toHaveBeenCalledWith('/courses/web');
    } finally {
      web.keys = ['web-dev'];
    }
  });

  it('shows loading state when curriculum is loading', () => {
    mockUseCurriculum.mockReturnValue({ courses: [], isLoading: true, refresh: vi.fn() });
    renderPage();
    expect(screen.getByText('Loading...')).toBeDefined();
  });

  it('shows loading state when logged in and progress is loading', () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
    mockUseCurriculum.mockReturnValue({ courses: [], isLoading: false, refresh: vi.fn() });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: true,
      refresh: vi.fn(),
    });
    renderPage();
    expect(screen.getByText('Loading...')).toBeDefined();
  });

  it('renders course cards when loaded', () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: false, isLoading: false } as ReturnType<
      typeof useAuth
    >);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse, javaCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(setCard('Python')).toBeDefined();
    expect(setCard('Java')).toBeDefined();
  });

  it('shows View Syllabus button when no progress', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(screen.getAllByText(/View Syllabus/).length).toBeGreaterThan(0);
  });

  it('shows Continue button and progress bar when progress > 0', () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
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
              lastAccessedAt: null,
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
    expect(screen.getByText('Continue')).toBeDefined();
    expect(screen.getByText('50% complete')).toBeDefined();
  });

  it('Continue button navigates to the most recently accessed lesson', () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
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
              lastAccessedAt: '2026-07-01T10:00:00.000Z',
            },
            {
              slug: 'booleans',
              title: 'Booleans',
              completed: false,
              completedAt: null,
              lastAccessedAt: '2026-07-02T10:00:00.000Z',
            },
          ],
        },
      },
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    fireEvent.click(screen.getByText('Continue'));
    expect(mockNavigate).toHaveBeenCalledWith('/lesson/python/booleans');
  });

  it('Continue button falls back to the first incomplete lesson when nothing was accessed', () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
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
              lastAccessedAt: null,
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
    fireEvent.click(screen.getByText('Continue'));
    expect(mockNavigate).toHaveBeenCalledWith('/lesson/python/booleans');
  });

  it("clicking a course's title opens its page", () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    fireEvent.click(within(setCard('Python')).getByRole('button', { name: 'Python' }));
    expect(mockNavigate).toHaveBeenCalledWith('/courses/python');
  });

  it("a course's page shows its syllabus", () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage('/courses/python');
    expect(screen.getByText('Chapters')).toBeDefined();
    expect(screen.getByText('Intro')).toBeDefined();
    expect(screen.getByText('Booleans')).toBeDefined();
  });

  it("groups a course's chapters by part, each with its progress, numbered across the course", () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
    mockUseCurriculum.mockReturnValue({
      courses: [
        {
          ...pythonCourse,
          lessons: [...pythonCourse.lessons, { slug: 'lists', title: 'Lists', sortOrder: 3 }],
          parts: [
            { key: 'basics', title: 'The Basics', lessons: ['intro', 'booleans'] },
            { key: 'data', title: 'Data', lessons: ['lists'] },
          ],
        },
      ],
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
          total: 3,
          lessons: [
            {
              slug: 'intro',
              title: 'Intro',
              completed: true,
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
    renderPage('/courses/python');
    const parts = screen.getAllByRole('heading', { level: 4 });
    expect(parts.map((h) => h.textContent)).toEqual(['The Basics', 'Data']);
    const [basics, data] = parts.map((h) => h.closest('section')!);
    expect(basics).toHaveTextContent('1 / 2');
    expect(data).toHaveTextContent('0 / 1');
    expect(within(basics).getByText('✓')).toBeInTheDocument();
    expect(within(basics).getByText('Booleans').closest('a')).toHaveClass('ch-is-next');
    expect(within(data).getByText('3')).toBeInTheDocument();
    expect(within(data).getByText('Lists').closest('a')?.getAttribute('href')).toBe(
      '/lesson/python/lists',
    );
  });

  it("keeps a course without parts as one list, with no part's name over it", () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage('/courses/python');
    expect(screen.queryByRole('heading', { level: 4 })).toBeNull();
    expect(screen.getByText('Intro').closest('a')).toHaveClass('ch-is-next');
    expect(screen.getByText('Booleans').closest('a')).not.toHaveClass('ch-is-next');
  });

  it('the old ?open= address shows the course on its own page', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage('/courses?open=python');
    expect(screen.getByText('Chapters')).toBeDefined();
  });

  it('the View Syllabus button opens the course page', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    fireEvent.click(screen.getByText('View Syllabus'));
    expect(mockNavigate).toHaveBeenCalledWith('/courses/python');
  });

  it('closing the syllabus goes back to the course list', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage('/courses/python');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(mockNavigate).toHaveBeenCalledWith('/courses');
  });

  it('Escape closes the syllabus too', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage('/courses/python');
    expect(screen.getByRole('dialog', { name: /Python/ })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(mockNavigate).toHaveBeenCalledWith('/courses');
  });

  it('each chapter in the syllabus is a link to its lesson', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(),
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage('/courses/python');
    expect(screen.getByText('Booleans').closest('a')?.getAttribute('href')).toBe(
      '/lesson/python/booleans',
    );
  });

  it('shows checkmark for completed chapters', () => {
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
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
              lastAccessedAt: null,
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
    renderPage('/courses/python');
    expect(screen.getByText('✓')).toBeDefined();
  });

  it("says a course's progress didn't load, so its card isn't taken for not started", () => {
    const refresh = vi.fn();
    mockUseAuth.mockReturnValue({ isLoggedIn: true, isLoading: false } as ReturnType<
      typeof useAuth
    >);
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    mockUseAllProgress.mockReturnValue({
      progressMap: {},
      failedCourses: new Set(['python']),
      isLoading: false,
      refresh,
    });
    renderPage();
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent(
      "Your progress couldn't load, so some courses may look not started.",
    );
    fireEvent.click(within(alert).getByRole('button', { name: 'Try again' }));
    expect(refresh).toHaveBeenCalledOnce();
  });

  it('puts no title over the cards, since the sidebar already says where the student is', () => {
    mockUseCurriculum.mockReturnValue({
      courses: [pythonCourse],
      isLoading: false,
      refresh: vi.fn(),
    });
    renderPage();
    expect(screen.queryByRole('heading', { level: 1 })).toBeNull();
  });
});
