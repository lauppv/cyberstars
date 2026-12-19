import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act, within } from '@testing-library/react';
import i18n from 'i18next';
import { MemoryRouter, Route, Routes } from 'react-router';
import type React from 'react';

const mockNavigate = vi.fn();
vi.mock('react-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-router')>();
  return { ...actual, useNavigate: () => mockNavigate };
});
vi.mock('@cyberstars/shared/projects', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@cyberstars/shared/projects')>();
  const steps = [
    { id: 'a', title: 'Alpha' },
    { id: 'b', title: 'Beta step' },
  ];
  const projects = [
    { slug: 'shop', language: 'python', title: 'Shop', difficulty: 'easy', summary: '', steps },
    { slug: 'bank', language: 'python', title: 'Bank', difficulty: 'hard', summary: '', steps },
    { slug: 'tidy', language: 'linux', title: 'Tidy', difficulty: 'easy', summary: '', steps },
  ];
  return {
    ...actual,
    PROJECTS: projects,
    findProject: (language: string, slug: string) =>
      projects.find((p) => p.language === language && p.slug === slug),
  };
});
// Shop is in Romanian too, Bank only in English
vi.mock('@cyberstars/shared/projects-ro', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@cyberstars/shared/projects-ro')>();
  actual.PROJECTS_RO['python/shop'] = {
    title: 'Magazin',
    summary: '',
    steps: { a: 'Pasul alfa', b: 'Pasul beta' },
  };
  return actual;
});
vi.mock('../context/AuthContext', () => ({ useAuth: vi.fn() }));
vi.mock('@cyberstars/shared/features', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@cyberstars/shared/features')>()),
  canAccessFeature: vi.fn(),
}));
vi.mock('../services/projectsService', () => ({
  getChecks: vi.fn(),
  setCheck: vi.fn(),
  getProjectText: vi.fn(),
  getCompletions: vi.fn(),
  runTests: vi.fn(),
  checkTerminal: vi.fn(),
  getCode: vi.fn(),
  saveCode: vi.fn(),
  getWorkLangs: vi.fn(),
}));
vi.mock('../context/TutorContext', () => ({ useTutor: vi.fn() }));
vi.mock('../hooks/useRunWait', () => ({
  setRunWait: vi.fn(),
  withRunWait: (_: string, send: (id: string) => Promise<unknown>) => send('run-1'),
}));
vi.mock('../components/judge/ResultPanel', () => ({
  ResultPanel: ({ results, next }: { results: { status: string }; next: React.ReactNode }) => (
    <div>
      <p>Verdict: {results.status}</p>
      {results.status === 'passed' && next}
    </div>
  ),
}));
const execute = vi.fn();
vi.mock('../hooks/useCodeExecution', () => ({
  useCodeExecution: () => ({
    output: '',
    isRunning: false,
    execute,
    stop: vi.fn(),
    sendInput: vi.fn(),
  }),
}));
const useTerminal = vi.fn();
const resetTerminal = vi.fn();
vi.mock('../hooks/useTerminalSession', () => ({
  useTerminalSession: (...a: unknown[]) => {
    useTerminal(...a);
    return {
      lines: [],
      cwd: '/home/student',
      sessionId: 'session-1',
      isReady: true,
      isExecuting: false,
      execute: vi.fn(),
      reset: resetTerminal,
      inTurn: <T,>(work: () => Promise<T>) => work(),
    };
  },
}));
const terminalMounted = vi.fn();
vi.mock('../components/terminal/TerminalPanel', async () => {
  const { useEffect } = await import('react');
  return {
    TerminalPanel: (props: Parameters<typeof TerminalPanelMock>[0]) => {
      useEffect(() => terminalMounted(), []);
      return TerminalPanelMock(props);
    },
  };
});
function TerminalPanelMock({
  onRunTests,
  testResult,
  nextAfterPass,
  onAskTutor,
  onReset,
}: {
  onReset: () => void;
  onRunTests: () => void;
  testResult: { status: string } | null;
  nextAfterPass: React.ReactNode;
  onAskTutor?: () => void;
}) {
  return (
    <div>
      <p>Terminal</p>
      <button onClick={onRunTests}>Check the terminal</button>
      <button onClick={onReset}>Reset the terminal</button>
      {onAskTutor && <button onClick={onAskTutor}>Terminal tutor</button>}
      {testResult?.status === 'passed' && nextAfterPass}
    </div>
  );
}
vi.mock('../components/layout/Topbar', () => ({
  Topbar: ({ breadcrumb }: { breadcrumb: { course: string; lesson: string } }) => (
    <p>
      {breadcrumb.course} / {breadcrumb.lesson}
    </p>
  ),
}));
vi.mock('./NotFoundPage', () => ({ NotFoundPage: () => <p>Not found</p> }));
// ProjectDemo.test.tsx covers the demo itself
vi.mock('../components/projects/ProjectDemo', () => ({
  ProjectDemo: ({
    language,
    slug,
    lang,
    onClose,
  }: {
    language: string;
    slug: string;
    lang: string;
    onClose: () => void;
  }) => (
    <div role="dialog" aria-label="Demo">
      Demo of {language}/{slug} in {lang}
      <button onClick={onClose}>Close the demo</button>
    </div>
  ),
}));
// A phone's window unless a test widens it to dev mode
const devMode = vi.hoisted(() => ({ on: false }));
vi.mock('../hooks/useDevMode', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../hooks/useDevMode')>()),
  useDevMode: () => devMode.on,
}));
const refreshBadges = vi.fn();
vi.mock('../hooks/useGamification', () => ({
  useGamification: () => ({ newBadge: null, dismissNewBadge: vi.fn(), refresh: refreshBadges }),
}));

const { useAuth } = await import('../context/AuthContext');
const { canAccessFeature } = await import('@cyberstars/shared/features');
const { useTutor } = await import('../context/TutorContext');
const projectsService = await import('../services/projectsService');
const { ProjectPage } = await import('./ProjectPage');

const TEXT = 'Intro text\n\n## Alpha\n\nAlpha body\n\n## Beta step\n\nBeta body\n';
const TEXT_RO = 'Text intro\n\n## Pasul alfa\n\nCorp alfa\n\n## Pasul beta\n\nCorp beta\n';

function page(path: string) {
  return (
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/projects/:language/:slug" element={<ProjectPage />} />
      </Routes>
    </MemoryRouter>
  );
}

function renderPage(path = '/projects/python/shop') {
  return render(page(path));
}

function signedIn(signed = true, id?: number) {
  vi.mocked(useAuth).mockReturnValue({
    user: signed ? { id, role: 'ADMIN' } : null,
  } as unknown as ReturnType<typeof useAuth>);
}

const toggleTutor = vi.fn();
const leftPage = vi.fn();
const showPageLang = vi.fn(() => leftPage);
function tutorOn(open = false) {
  vi.mocked(useTutor).mockReturnValue({
    enabled: true,
    open,
    toggle: toggleTutor,
    showPageLang,
  } as unknown as ReturnType<typeof useTutor>);
}

const openMenu = () => fireEvent.click(screen.getByRole('button', { name: 'Actions' }));

const box = (title: string) => screen.getByRole('checkbox', { name: `Mark "${title}" as done` });

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  // Seen already, so the demo opens only where a test wants it to
  for (const slug of ['shop', 'bank'])
    localStorage.setItem(`cyberstars.projectDemo.python.${slug}`, '1');
  devMode.on = false;
  vi.mocked(canAccessFeature).mockReturnValue(true);
  signedIn();
  vi.mocked(projectsService.getProjectText).mockResolvedValue(TEXT);
  vi.mocked(projectsService.getCompletions).mockResolvedValue([]);
  vi.mocked(projectsService.getChecks).mockResolvedValue([
    { language: 'python', slug: 'shop', stepId: 'a' },
    { language: 'python', slug: 'bank', stepId: 'b' },
  ]);
  vi.mocked(projectsService.setCheck).mockResolvedValue(undefined);
  vi.mocked(projectsService.getCode).mockResolvedValue({ code: null, updatedAt: null });
  vi.mocked(projectsService.getWorkLangs).mockResolvedValue({ langs: [] });
  vi.mocked(projectsService.saveCode).mockResolvedValue({ updatedAt: '2026-11-30T09:00:00.000Z' });
  vi.mocked(useTutor).mockReturnValue(null);
});

afterEach(async () => {
  await i18n.changeLanguage('en');
});

describe('ProjectPage', () => {
  it('shows the project in Romanian once the site is, with its own code and tests', async () => {
    vi.mocked(projectsService.getProjectText).mockImplementation(async (_l, _s, lang) =>
      lang === 'ro' ? TEXT_RO : TEXT,
    );
    vi.mocked(projectsService.getCode).mockImplementation(async (_l, _s, lang) => ({
      code: lang === 'ro' ? 'print(2)' : null,
      updatedAt: lang === 'ro' ? '2026-11-30T09:00:00.000Z' : null,
    }));
    vi.mocked(projectsService.getWorkLangs).mockResolvedValue({ langs: ['ro'] });
    vi.mocked(projectsService.runTests).mockResolvedValue({
      status: 'failed',
    } as Awaited<ReturnType<typeof projectsService.runTests>>);
    signedIn(true, 7);
    await i18n.changeLanguage('ro');
    renderPage();
    expect(await screen.findByText('Text intro')).toBeInTheDocument();
    expect(projectsService.getProjectText).toHaveBeenLastCalledWith('python', 'shop', 'ro');
    expect(screen.getByRole('heading', { level: 1, name: 'Magazin' })).toBeInTheDocument();
    expect(screen.getByText('1. Pasul alfa')).toBeInTheDocument();
    expect(screen.queryByText(i18n.t('projects.startedInOther'))).toBeNull();
    await waitFor(() =>
      expect(localStorage.getItem('cyberstars.project.python.shop.ro')).toBe('print(2)'),
    );
    fireEvent.click(screen.getByRole('button', { name: i18n.t('tests.run') }));
    await waitFor(() =>
      expect(projectsService.runTests).toHaveBeenCalledWith(
        'python',
        'shop',
        'print(2)',
        'ro',
        'run-1',
      ),
    );
  });

  it('keeps a project started in English in English, until the student starts it in Romanian', async () => {
    vi.mocked(projectsService.getProjectText).mockImplementation(async (_l, _s, lang) =>
      lang === 'ro' ? TEXT_RO : TEXT,
    );
    vi.mocked(projectsService.getCode).mockImplementation(async (_l, _s, lang) => ({
      code: lang === 'en' ? 'print(1)' : null,
      updatedAt: lang === 'en' ? '2026-11-30T09:00:00.000Z' : null,
    }));
    vi.mocked(projectsService.getWorkLangs).mockResolvedValue({ langs: ['en'] });
    vi.mocked(projectsService.runTests).mockResolvedValue({
      status: 'failed',
    } as Awaited<ReturnType<typeof projectsService.runTests>>);
    signedIn(true, 7);
    renderPage();
    await screen.findByText('Intro text');
    await act(() => i18n.changeLanguage('ro'));
    // Still the English project, with the student's code and its tests
    expect(screen.getByText('Intro text')).toBeInTheDocument();
    expect(screen.getByText(i18n.t('projects.startedInOther'))).toBeInTheDocument();
    await waitFor(() =>
      expect(localStorage.getItem('cyberstars.project.python.shop')).toBe('print(1)'),
    );
    fireEvent.click(screen.getByRole('button', { name: i18n.t('tests.run') }));
    await waitFor(() =>
      expect(projectsService.runTests).toHaveBeenLastCalledWith(
        'python',
        'shop',
        'print(1)',
        'en',
        'run-1',
      ),
    );

    fireEvent.click(screen.getByRole('button', { name: i18n.t('projects.startHere') }));
    expect(await screen.findByText('Text intro')).toBeInTheDocument();
    expect(screen.queryByText(i18n.t('projects.startedInOther'))).toBeNull();
    await waitFor(() =>
      expect(projectsService.getCode).toHaveBeenCalledWith('python', 'shop', 'ro'),
    );
    // The English code stays kept, apart
    expect(localStorage.getItem('cyberstars.project.python.shop')).toBe('print(1)');
    expect(localStorage.getItem('cyberstars.project.python.shop.ro')).toBeNull();
  });

  it('keeps a guest’s project started in English in English', async () => {
    signedIn(false);
    localStorage.setItem('cyberstars.project.python.shop', 'print(1)');
    vi.mocked(projectsService.getProjectText).mockImplementation(async (_l, _s, lang) =>
      lang === 'ro' ? TEXT_RO : TEXT,
    );
    await i18n.changeLanguage('ro');
    renderPage();
    expect(await screen.findByText('Intro text')).toBeInTheDocument();
    expect(screen.getByText(i18n.t('projects.startedInOther'))).toBeInTheDocument();
    expect(projectsService.getWorkLangs).not.toHaveBeenCalled();
  });

  it('tells the tutor the language the project is shown in', async () => {
    tutorOn();
    signedIn(false);
    localStorage.setItem('cyberstars.project.python.shop', 'print(1)');
    vi.mocked(projectsService.getProjectText).mockImplementation(async (_l, _s, lang) =>
      lang === 'ro' ? TEXT_RO : TEXT,
    );
    await i18n.changeLanguage('ro');
    renderPage();
    await screen.findByText('Intro text');
    expect(showPageLang).toHaveBeenLastCalledWith('en');

    fireEvent.click(screen.getByRole('button', { name: i18n.t('projects.startHere') }));
    await screen.findByText('Text intro');
    expect(leftPage).toHaveBeenCalled();
    expect(showPageLang).toHaveBeenLastCalledWith('ro');
  });

  it('opens in the site’s language when the account’s languages can’t be read', async () => {
    vi.mocked(projectsService.getProjectText).mockImplementation(async (_l, _s, lang) =>
      lang === 'ro' ? TEXT_RO : TEXT,
    );
    vi.mocked(projectsService.getWorkLangs).mockRejectedValue(new Error('down'));
    signedIn(true, 7);
    await i18n.changeLanguage('ro');
    renderPage();
    expect(await screen.findByText('Text intro')).toBeInTheDocument();
  });

  it('stays in English on a project not in Romanian yet', async () => {
    await i18n.changeLanguage('ro');
    renderPage('/projects/python/bank');
    await screen.findByText('Intro text');
    expect(projectsService.getProjectText).toHaveBeenCalledWith('python', 'bank', 'en');
    expect(screen.getByRole('heading', { level: 1, name: 'Bank' })).toBeInTheDocument();
  });

  it('lays out over the whole window from a tablet up, with no topbar', async () => {
    devMode.on = true;
    const { container } = renderPage();
    expect(await screen.findByText('Intro text')).toBeInTheDocument();
    expect(screen.queryByText('Python Projects / Shop')).toBeNull();
    expect(container.firstElementChild).toHaveClass('fixed', 'inset-y-0', 'left-0');
    expect(container.firstElementChild).toHaveStyle({ right: '0px' });
  });

  it('lays the project out like a lesson, with the steps ticked and the next one open', async () => {
    renderPage();
    expect(screen.getByText('Python Projects / Shop')).toBeInTheDocument();
    expect(screen.getByText('Project 1 of 2')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Shop' })).toBeInTheDocument();
    expect(await screen.findByText('Intro text')).toBeInTheDocument();
    await waitFor(() => expect(box('Alpha')).toHaveAttribute('aria-checked', 'true'));
    expect(box('Beta step')).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    // The first step still to do is open, the ticked one closed
    expect(screen.getByText('Beta body')).toBeInTheDocument();
    expect(screen.queryByText('Alpha body')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Alpha/ }));
    expect(screen.getByText('Alpha body')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Alpha/ }));
    expect(screen.queryByText('Alpha body')).toBeNull();
  });

  it("opens the language's projects from the contents button, this one shaded", async () => {
    renderPage();
    // On the phone's bar and the wide one, which CSS alone tells apart
    const [contents] = screen.getAllByRole('button', { name: 'Contents' });
    expect(contents).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(contents);
    const drawer = await screen.findByRole('dialog', { name: 'Python Projects' });
    expect(within(drawer).getByRole('link', { current: 'page' })).toHaveTextContent('Shop');
    expect(within(drawer).getByRole('link', { name: /Bank/ })).toHaveAttribute(
      'href',
      '/projects/python/bank',
    );
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps a tick on the account', async () => {
    renderPage();
    await waitFor(() => expect(box('Beta step')).not.toBeDisabled());
    fireEvent.click(box('Beta step'));
    expect(box('Beta step')).toHaveAttribute('aria-checked', 'true');
    expect(projectsService.setCheck).toHaveBeenCalledWith('python', 'shop', 'b', true);
    await waitFor(() => expect(box('Beta step')).not.toBeDisabled());
    fireEvent.click(box('Alpha'));
    expect(projectsService.setCheck).toHaveBeenCalledWith('python', 'shop', 'a', false);
    await waitFor(() => expect(screen.getByText('1 / 2')).toBeInTheDocument());
  });

  it('puts a tick back when the server didn’t keep it', async () => {
    vi.mocked(projectsService.setCheck).mockRejectedValue(new Error('down'));
    renderPage();
    await waitFor(() => expect(box('Beta step')).not.toBeDisabled());
    fireEvent.click(box('Beta step'));
    expect(await screen.findByRole('alert')).toHaveTextContent("That tick couldn't be saved");
    expect(box('Beta step')).toHaveAttribute('aria-checked', 'false');
  });

  it('says when the ticks didn’t load, and tries again', async () => {
    vi.mocked(projectsService.getChecks).mockRejectedValueOnce(new Error('down'));
    renderPage();
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    await waitFor(() => expect(box('Alpha')).toHaveAttribute('aria-checked', 'true'));
  });

  it('opens a project whose steps are all ticked on none', async () => {
    vi.mocked(projectsService.getChecks).mockResolvedValue([
      { language: 'python', slug: 'shop', stepId: 'a' },
      { language: 'python', slug: 'shop', stepId: 'b' },
    ]);
    renderPage();
    await waitFor(() => expect(screen.getByText('2 / 2')).toBeInTheDocument());
    expect(screen.queryByText('Alpha body')).toBeNull();
    expect(screen.queryByText('Beta body')).toBeNull();
  });

  it('shows a guest the steps with the first open and no boxes to tick', async () => {
    signedIn(false);
    renderPage();
    expect(await screen.findByText('Alpha body')).toBeInTheDocument();
    expect(screen.getByText("Sign in to keep track of the steps you've done.")).toBeInTheDocument();
    expect(box('Alpha')).toBeDisabled();
    fireEvent.click(box('Alpha'));
    expect(projectsService.getChecks).not.toHaveBeenCalled();
    expect(projectsService.setCheck).not.toHaveBeenCalled();
  });

  it('says when the text didn’t load, and tries again', async () => {
    vi.mocked(projectsService.getProjectText).mockRejectedValueOnce(new Error('down'));
    renderPage();
    expect(await screen.findByText("This project couldn't load.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Intro text')).toBeInTheDocument();
  });

  it('runs the code in the project’s language and keeps it on the device', async () => {
    localStorage.setItem('cyberstars.project.python.shop', 'print(1)');
    renderPage();
    await screen.findByText('Intro text');
    fireEvent.click(screen.getByRole('button', { name: /^▶ ?Run$|^Run$/ }));
    expect(execute).toHaveBeenCalledWith('print(1)', 'python');
  });

  it('moves to the next and previous project, and the tabs switch on a phone', async () => {
    renderPage();
    await screen.findByText('Intro text');
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(mockNavigate).toHaveBeenCalledWith('/projects/python/bank');
    fireEvent.click(screen.getByRole('tab', { name: 'Code' }));
    expect(screen.getByRole('tab', { name: 'Code' })).toHaveAttribute('aria-selected', 'true');
  });

  it('leaves the last project’s Next off and goes back from it', async () => {
    renderPage('/projects/python/bank');
    await screen.findByText('Intro text');
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(mockNavigate).toHaveBeenCalledWith('/projects/python/shop');
  });

  it('opens a terminal with the project’s files on a Linux project, no editor', async () => {
    renderPage('/projects/linux/tidy');
    expect(await screen.findByText('Terminal')).toBeInTheDocument();
    expect(useTerminal).toHaveBeenCalledWith(
      'linux',
      'tidy',
      expect.any(Function),
      'project',
      'en',
    );
    expect(screen.queryByRole('button', { name: /Run/ })).toBeNull();
  });

  it('starts no terminal on a project in another language', async () => {
    renderPage();
    await screen.findByText('Intro text');
    expect(useTerminal).not.toHaveBeenCalled();
  });

  it('runs the project’s tests, and a pass finishes the project with its XP', async () => {
    vi.mocked(projectsService.runTests).mockResolvedValue({
      status: 'passed',
    } as Awaited<ReturnType<typeof projectsService.runTests>>);
    renderPage();
    await screen.findByText('Intro text');
    expect(screen.queryByText('Finished')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Run Tests' }));
    expect(await screen.findByText('Project finished: +100 XP')).toBeInTheDocument();
    expect(projectsService.runTests).toHaveBeenCalledWith('python', 'shop', '', 'en', 'run-1');
    expect(screen.getByText('Finished')).toBeInTheDocument();
    // The badges are read again, so one the project earns is announced
    expect(refreshBadges).toHaveBeenCalledOnce();
    fireEvent.click(screen.getByRole('button', { name: 'Back to output' }));
    expect(screen.queryByText('Verdict: passed')).toBeNull();
  });

  it('keeps a project unfinished on a failing run', async () => {
    vi.mocked(projectsService.runTests).mockResolvedValueOnce({
      status: 'failed',
    } as Awaited<ReturnType<typeof projectsService.runTests>>);
    renderPage();
    await screen.findByText('Intro text');
    fireEvent.click(screen.getByRole('button', { name: 'Run Tests' }));
    expect(await screen.findByText('Verdict: failed')).toBeInTheDocument();
    expect(screen.queryByText('Finished')).toBeNull();
    expect(refreshBadges).not.toHaveBeenCalled();
  });

  it('tells a guest whose run passes that the project needs an account', async () => {
    signedIn(false);
    vi.mocked(projectsService.runTests).mockResolvedValue({
      status: 'passed',
    } as Awaited<ReturnType<typeof projectsService.runTests>>);
    renderPage();
    await screen.findByText('Intro text');
    fireEvent.click(screen.getByRole('button', { name: 'Run Tests' }));
    expect(
      await screen.findByText('Every test passes. Sign in to keep the project and its XP.'),
    ).toBeInTheDocument();
    expect(projectsService.getCompletions).not.toHaveBeenCalled();
  });

  it('shows a project the student finished before as finished', async () => {
    vi.mocked(projectsService.getCompletions).mockResolvedValue([
      { language: 'python', slug: 'shop', completedAt: '2026-11-08T10:00:00.000Z' },
    ]);
    renderPage();
    expect(await screen.findByText('Finished')).toBeInTheDocument();
  });

  it('checks a Linux project’s terminal session against its checks', async () => {
    vi.mocked(projectsService.checkTerminal).mockResolvedValue({ status: 'passed', checks: [] });
    renderPage('/projects/linux/tidy');
    fireEvent.click(await screen.findByRole('button', { name: 'Check the terminal' }));
    expect(await screen.findByText('Project finished: +100 XP')).toBeInTheDocument();
    expect(projectsService.checkTerminal).toHaveBeenCalledWith('session-1', 'tidy');
    expect(refreshBadges).toHaveBeenCalledOnce();
  });

  it.each([
    ['a project it doesn’t know', '/projects/python/nope', true],
    ['someone the gate keeps out', '/projects/python/shop', false],
  ])('is a page that doesn’t exist for %s', (_, path, allowed) => {
    vi.mocked(canAccessFeature).mockReturnValue(allowed);
    renderPage(path);
    expect(screen.getByText('Not found')).toBeInTheDocument();
  });

  it('opens the account’s code in the editor and saves it from the ⋯ menu', async () => {
    signedIn(true, 7);
    vi.mocked(projectsService.getCode).mockResolvedValue({
      code: 'print(7)',
      updatedAt: '2026-11-30T09:00:00.000Z',
    });
    renderPage();
    await waitFor(() =>
      expect(localStorage.getItem('cyberstars.project.python.shop')).toBe('print(7)'),
    );
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Save' }));
    await waitFor(() =>
      expect(projectsService.saveCode).toHaveBeenCalledWith(
        'python',
        'shop',
        'en',
        'print(7)',
        expect.anything(),
        false,
      ),
    );
    expect(await screen.findByText('Code saved!')).toBeInTheDocument();
  });

  it('offers no Show Solution on a project, and no Save to a guest', async () => {
    signedIn(false);
    renderPage();
    await screen.findByText('Intro text');
    openMenu();
    expect(screen.queryByRole('menuitem', { name: /Solution/ })).toBeNull();
    expect(screen.queryByRole('menuitem', { name: 'Save' })).toBeNull();
    expect(screen.getByRole('menuitem', { name: 'Reset' })).toBeInTheDocument();
  });

  it('clears the editor on Reset once the student says so', async () => {
    localStorage.setItem('cyberstars.project.python.shop', 'print(1)');
    const confirm = vi
      .spyOn(window, 'confirm')
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true);
    renderPage();
    await screen.findByText('Intro text');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Reset' }));
    expect(localStorage.getItem('cyberstars.project.python.shop')).toBe('print(1)');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Reset' }));
    expect(localStorage.getItem('cyberstars.project.python.shop')).toBe('');
    confirm.mockRestore();
  });

  it('says when the saved code didn’t load, and tries again', async () => {
    signedIn(true, 7);
    vi.mocked(projectsService.getCode).mockRejectedValueOnce(new Error('down'));
    renderPage();
    expect(await screen.findByText(/Your saved code couldn't be loaded/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await waitFor(() =>
      expect(screen.queryByText(/Your saved code couldn't be loaded/)).toBeNull(),
    );
    expect(projectsService.getCode).toHaveBeenCalledTimes(2);
  });

  it('opens the demo on its own the first time the project opens, then only from the ⋯ menu', async () => {
    localStorage.removeItem('cyberstars.projectDemo.python.shop');
    const first = renderPage();
    expect(await screen.findByRole('dialog', { name: 'Demo' })).toHaveTextContent(
      'Demo of python/shop in en',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Close the demo' }));
    expect(screen.queryByRole('dialog', { name: 'Demo' })).toBeNull();
    first.unmount();

    renderPage();
    await screen.findByText('Intro text');
    expect(screen.queryByRole('dialog', { name: 'Demo' })).toBeNull();
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: "See what you'll build" }));
    expect(screen.getByRole('dialog', { name: 'Demo' })).toBeInTheDocument();
  });

  it('opens the demo in the language the project is shown in', async () => {
    localStorage.removeItem('cyberstars.projectDemo.python.shop');
    await i18n.changeLanguage('ro');
    renderPage();
    expect(await screen.findByRole('dialog', { name: 'Demo' })).toHaveTextContent(
      'Demo of python/shop in ro',
    );
  });

  it('opens no demo on a Linux project', async () => {
    renderPage('/projects/linux/tidy');
    await screen.findByText('Terminal');
    expect(screen.queryByRole('dialog', { name: 'Demo' })).toBeNull();
  });

  it('opens the tutor from the ⋯ menu', async () => {
    tutorOn();
    renderPage();
    await screen.findByText('Intro text');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ask the tutor' }));
    expect(toggleTutor).toHaveBeenCalledOnce();
  });

  it('leaves a tutor panel already open as it is', async () => {
    tutorOn(true);
    renderPage();
    await screen.findByText('Intro text');
    openMenu();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ask the tutor' }));
    expect(toggleTutor).not.toHaveBeenCalled();
  });

  it('gives a Linux project’s terminal Ask the tutor too', async () => {
    tutorOn();
    renderPage('/projects/linux/tidy');
    fireEvent.click(await screen.findByRole('button', { name: 'Terminal tutor' }));
    expect(toggleTutor).toHaveBeenCalledOnce();
  });

  it('asks a student before a Linux project starts over, since its files are kept', async () => {
    const confirm = vi
      .spyOn(window, 'confirm')
      .mockReturnValueOnce(false)
      .mockReturnValueOnce(true);
    renderPage('/projects/linux/tidy');
    fireEvent.click(await screen.findByRole('button', { name: 'Reset the terminal' }));
    expect(resetTerminal).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Reset the terminal' }));
    expect(resetTerminal).toHaveBeenCalledOnce();
    expect(confirm).toHaveBeenCalledWith(expect.stringMatching(/first files/));
    confirm.mockRestore();
  });

  it('starts the terminal again as the student who signs in while it is open', async () => {
    signedIn(false);
    const { rerender } = renderPage('/projects/linux/tidy');
    await screen.findByRole('button', { name: 'Reset the terminal' });
    expect(terminalMounted).toHaveBeenCalledOnce();
    signedIn(true, 7);
    rerender(page('/projects/linux/tidy'));
    await waitFor(() => expect(terminalMounted).toHaveBeenCalledTimes(2));
  });

  it('starts a guest’s Linux project over without asking, since nothing is kept', async () => {
    signedIn(false);
    const confirm = vi.spyOn(window, 'confirm');
    renderPage('/projects/linux/tidy');
    fireEvent.click(await screen.findByRole('button', { name: 'Reset the terminal' }));
    expect(resetTerminal).toHaveBeenCalledOnce();
    expect(confirm).not.toHaveBeenCalled();
    confirm.mockRestore();
  });
});
