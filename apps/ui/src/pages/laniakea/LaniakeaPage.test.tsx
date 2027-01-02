import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import type { LaniakeaState } from '@cyberstars/shared/laniakea';
import { testPlanet } from './testPlanets';
import type { ExplorerEvents } from './scene/explorer';

const h = vi.hoisted(() => ({
  getLaniakea: vi.fn(),
  startQuiz: vi.fn(),
  answerQuiz: vi.fn(),
  startRecap: vi.fn(),
  answerRecap: vi.fn(),
  markSeen: vi.fn(),
  loadThree: vi.fn(),
  engine: {
    setMarks: vi.fn(),
    setLevels: vi.fn(),
    setLines: vi.fn(),
    setTarget: vi.fn(),
    jumpTo: vi.fn(),
    setActive: vi.fn(),
    dispose: vi.fn(),
  },
  events: null as ExplorerEvents | null,
  createExplorer: vi.fn(),
}));

vi.mock('../../services/laniakeaService', () => ({
  getLaniakea: h.getLaniakea,
  startQuiz: h.startQuiz,
  answerQuiz: h.answerQuiz,
  startRecap: h.startRecap,
  answerRecap: h.answerRecap,
  markSeen: h.markSeen,
}));
vi.mock('./scene/loadThree', () => ({ loadThree: h.loadThree }));
vi.mock('../../context/NotificationContext', () => ({
  useNotifications: () => ({
    sections: { support: [], connections: 0, laniakea: 0 },
    clearSection: vi.fn(),
  }),
}));
vi.mock('./scene/explorer', () => ({ createExplorer: h.createExplorer }));
vi.mock('../../context/CurriculumContext', () => ({
  useCurriculum: () => ({
    courses: [
      {
        key: 'python',
        title: 'Python',
        lessons: [
          { slug: 'print', title: 'Print' },
          { slug: 'variables-str', title: 'Variables (Strings)' },
          { slug: 'variables-int', title: 'Variables (Integers)' },
          { slug: 'print-f', title: 'Print F-strings' },
          { slug: 'recap-variables', title: 'Recap: Player Card' },
          { slug: 'comment', title: 'Comments' },
          { slug: 'lists', title: 'Lists' },
          { slug: 'for', title: 'For Loops' },
        ],
      },
    ],
  }),
}));

import { LaniakeaPage } from './LaniakeaPage';

const NOW = '2026-10-24T12:00:00.000Z';

function state(over: Partial<LaniakeaState> = {}): LaniakeaState {
  return {
    courseKey: 'python',
    unlocked: true,
    lessonsDone: 6,
    unlockAt: 6,
    nextLesson: null,
    serverNow: NOW,
    planets: [
      testPlanet({ slug: 'print' }),
      testPlanet({ slug: 'lists', level: 2, nextRecapAt: '2026-10-25T12:00:00.000Z' }),
      testPlanet({ slug: 'for', lessonDone: false }),
    ],
    ...over,
  };
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/laniakea']}>
      <Routes>
        <Route path="/laniakea" element={<LaniakeaPage />} />
        <Route path="/" element={<div>Dashboard</div>} />
        <Route path="/lesson/:course/:slug" element={<div>A lesson</div>} />
      </Routes>
    </MemoryRouter>,
  );
}

const key = (code: string) => fireEvent.keyDown(document, { code });

// The page with the game open and the ship flying
async function flying() {
  renderPage();
  fireEvent.click(await screen.findByRole('button', { name: /Take the helm/ }));
  await waitFor(() => expect(h.createExplorer).toHaveBeenCalled());
}

beforeEach(() => {
  vi.clearAllMocks();
  h.events = null;
  h.getLaniakea.mockResolvedValue(state());
  h.markSeen.mockResolvedValue(undefined);
  h.loadThree.mockResolvedValue({});
  h.createExplorer.mockImplementation((_t, _m, _s, _touch, events: ExplorerEvents) => {
    h.events = events;
    return h.engine;
  });
});

describe('LaniakeaPage', () => {
  it('says what opens the game before First steps, and leads to the lesson left', async () => {
    h.getLaniakea.mockResolvedValue(
      state({
        unlocked: false,
        lessonsDone: 5,
        nextLesson: 'variables-int',
        planets: [testPlanet({ lessonDone: false }), testPlanet({ slug: 'lists' })],
      }),
    );
    renderPage();
    expect(
      await screen.findByText('Laniakea opens after the first 6 Python lessons'),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/^The first 6 lessons make one planet, First steps/),
    ).toBeInTheDocument();
    expect(screen.getByText('5 of 6 done')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    const next = screen.getByRole('link', { name: 'Continue with Python' });
    expect(next).toHaveAttribute('href', '/lesson/python/variables-int');
    fireEvent.click(next);
    expect(screen.getByText('A lesson')).toBeInTheDocument();
    expect(h.loadThree).not.toHaveBeenCalled();
    expect(h.markSeen).not.toHaveBeenCalled();
  });

  it('tells the server the game is open, so the bell drops its recaps', async () => {
    renderPage();
    await screen.findByRole('button', { name: /Take the helm/ });
    await waitFor(() => expect(h.markSeen).toHaveBeenCalledTimes(1));
  });

  it('offers to try again when the game cannot be read, and tells the server only once it shows', async () => {
    h.getLaniakea.mockRejectedValueOnce(new Error('down'));
    renderPage();
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(h.markSeen).not.toHaveBeenCalled();
    expect(await screen.findByRole('button', { name: /Take the helm/ })).toBeInTheDocument();
    await waitFor(() => expect(h.markSeen).toHaveBeenCalledTimes(1));
  });

  it('greets a student with no planet yet as a cadet and says what the game is', async () => {
    h.getLaniakea.mockResolvedValue(
      state({ planets: [testPlanet(), testPlanet({ slug: 'lists' })] }),
    );
    renderPage();
    expect(await screen.findByRole('heading', { name: 'Welcome aboard, cadet.' })).toBeVisible();
    expect(screen.getByText(/nothing is ever lost/)).toBeInTheDocument();
  });

  it('leads a student with no planet yet to the first one, then to landing on it', async () => {
    h.getLaniakea.mockResolvedValue(
      state({ planets: [testPlanet(), testPlanet({ slug: 'lists' })] }),
    );
    await flying();
    await waitFor(() => expect(h.engine.setTarget).toHaveBeenLastCalledWith('print'));
    act(() => h.events!.onPose({ position: [0, 0, 0], quaternion: [0, 0, 0, 1] }, 0));
    expect(screen.getByText('Hold W to fly to First steps, straight ahead.')).toBeInTheDocument();
    act(() => h.events!.onPose({ position: [0, 0, -1300], quaternion: [0, 0, 0, 1] }, 0));
    expect(screen.getByText("You're close enough. Press E to land.")).toBeInTheDocument();
    expect(screen.queryByText(/Hold W to fly/)).toBeNull();

    // another target is the student's own choice, so the guide steps aside
    fireEvent.click(screen.getByRole('button', { name: /^Lists/ }));
    expect(screen.queryByText(/close enough/)).toBeNull();
  });

  it('keeps the guide quiet while a failed test holds the first planet', async () => {
    h.getLaniakea.mockResolvedValue(
      state({ planets: [testPlanet({ retryAt: '2026-10-24T12:04:00.000Z' })] }),
    );
    await flying();
    await waitFor(() => expect(h.engine.setTarget).toHaveBeenLastCalledWith('print'));
    act(() => h.events!.onPose({ position: [0, 0, -1300], quaternion: [0, 0, 0, 1] }, 0));
    expect(screen.getByText("You're there")).toBeInTheDocument();
    expect(screen.queryByText(/close enough/)).toBeNull();
  });

  it('starts a first visit from the keyboard the same way', async () => {
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet()] }));
    renderPage();
    await screen.findByRole('button', { name: /Take the helm/ });
    // The page hears keys from an effect that can run after the button shows
    await waitFor(() => expect(h.markSeen).toHaveBeenCalled());
    key('Enter');
    await waitFor(() => expect(h.engine.setTarget).toHaveBeenLastCalledWith('print'));
  });

  it('welcomes a student back by rank and says what waits, with no guide', async () => {
    h.getLaniakea.mockResolvedValue(
      state({
        planets: [
          testPlanet(),
          testPlanet({ slug: 'lists', level: 2, nextRecapAt: '2026-10-24T11:00:00.000Z' }),
          testPlanet({ slug: 'for', level: 1, nextRecapAt: '2026-10-24T11:30:00.000Z' }),
        ],
      }),
    );
    renderPage();
    expect(await screen.findByRole('heading', { name: 'Welcome back, pilot.' })).toBeVisible();
    expect(screen.getByText('2 planets are ready to grow.')).toBeInTheDocument();
    expect(screen.getByText('1 planet is ready to conquer.')).toBeInTheDocument();
    expect(screen.queryByText(/Nothing waits/)).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Take the helm/ }));
    await waitFor(() => expect(h.createExplorer).toHaveBeenCalled());
    expect(h.engine.setTarget).not.toHaveBeenCalledWith('print');
  });

  it('says that nothing waits when every planet is conquered and its recap still closed', async () => {
    h.getLaniakea.mockResolvedValue(
      state({
        planets: [testPlanet({ slug: 'lists', level: 2, nextRecapAt: '2026-10-25T12:00:00.000Z' })],
      }),
    );
    renderPage();
    expect(
      await screen.findByText('Nothing waits for you. Your planets are safe.'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/ready to/)).toBeNull();
  });

  it('starts the ship from the intro and hands the scene the planets, their marks and the controls', async () => {
    await flying();
    const [, , spots, touch] = h.createExplorer.mock.calls[0];
    expect(spots.map((s: { slug: string }) => s.slug)).toEqual(['print', 'lists', 'for']);
    expect(touch).toBeNull();
    await waitFor(() =>
      expect(h.engine.setMarks).toHaveBeenLastCalledWith({
        print: 'open',
        lists: 'owned',
        for: 'locked',
      }),
    );
    expect(h.engine.setLevels).toHaveBeenLastCalledWith({ print: 0, lists: 2, for: 0 });
    expect(h.engine.setActive).toHaveBeenLastCalledWith(true);
  });

  it('takes Enter for the helm too', async () => {
    renderPage();
    await screen.findByRole('button', { name: /Take the helm/ });
    expect(screen.queryByRole('note')).toBeNull();
    // The page hears keys from an effect of the render that shows the intro,
    // the same one that tells the server, which can run after the button shows
    await waitFor(() => expect(h.markSeen).toHaveBeenCalled());
    key('Enter');
    await waitFor(() => expect(screen.queryByRole('button', { name: /Take the helm/ })).toBeNull());
  });

  it('pauses with Escape and stops the ship meanwhile', async () => {
    await flying();
    key('Escape');
    expect(screen.getByText('Paused')).toBeInTheDocument();
    expect(h.engine.setActive).toHaveBeenLastCalledWith(false);
    fireEvent.click(screen.getByRole('button', { name: /Resume/ }));
    expect(h.engine.setActive).toHaveBeenLastCalledWith(true);
  });

  it('opens and closes the board with B, and makes a planet the target', async () => {
    await flying();
    expect(screen.getByRole('region', { name: 'Board' })).toBeInTheDocument();
    key('KeyB');
    expect(screen.queryByRole('region', { name: 'Board' })).toBeNull();
    key('KeyB');
    fireEvent.click(screen.getByRole('button', { name: /^First steps · Lessons 1–6/ }));
    expect(h.engine.setTarget).toHaveBeenLastCalledWith('print');
    act(() => h.events!.onPose({ position: [0, 0, 0], quaternion: [0, 0, 0, 1] }, 0));
    expect(screen.getByText('Target')).toBeInTheDocument();
  });

  it('lands on the planet ahead with E once it is in reach, and opens its test', async () => {
    h.startQuiz.mockReturnValue(new Promise(() => {}));
    await flying();
    act(() => h.events!.onAim({ slug: 'print', distance: 2000, inReach: false }));
    key('KeyE');
    expect(h.startQuiz).not.toHaveBeenCalled();
    act(() => h.events!.onAim({ slug: 'print', distance: 300, inReach: true }));
    key('KeyE');
    expect(await screen.findByRole('dialog', { name: 'First steps' })).toBeInTheDocument();
    expect(h.startQuiz).toHaveBeenCalledWith('print', 'en');
    expect(h.engine.setActive).toHaveBeenLastCalledWith(false);
  });

  it('never opens a test on a planet out of reach of the student', async () => {
    await flying();
    act(() => h.events!.onAim({ slug: 'for', distance: 300, inReach: true }));
    key('KeyE');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  // A recap over Lists alone, one of its two questions answered
  const READY = testPlanet({ slug: 'lists', level: 7, nextRecapAt: '2026-10-24T11:00:00.000Z' });
  const recapOfLists = () => ({
    key: 'k1',
    planets: ['lists'],
    grown: [],
    questions: Array.from({ length: 2 }, () => ({
      planet: 'lists',
      form: 'choose',
      text: 'Q?',
      code: null,
      output: null,
      options: ['a', 'b', 'c', 'd'],
    })),
    answers: [{ reply: 0, correct: true, right: 0 }],
  });

  it('opens the recap by landing on a planet ready to grow, with that planet', async () => {
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet(), READY] }));
    h.startRecap.mockReturnValue(new Promise(() => {}));
    await flying();
    act(() => h.events!.onAim({ slug: 'lists', distance: 300, inReach: true }));
    key('KeyE');

    expect(await screen.findByRole('dialog', { name: 'Recap' })).toBeInTheDocument();
    expect(h.startRecap).toHaveBeenCalledWith('en', 'lists');
    expect(h.startQuiz).not.toHaveBeenCalled();
    expect(h.engine.setActive).toHaveBeenLastCalledWith(false);
    // the keys fly no ship under the recap
    key('KeyB');
    expect(screen.getByRole('button', { name: 'Close the board' })).toBeInTheDocument();
  });

  it('opens the recap from the board, with no planet asked for', async () => {
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet(), READY] }));
    h.startRecap.mockReturnValue(new Promise(() => {}));
    await flying();
    fireEvent.click(screen.getByRole('button', { name: 'Grow 1 planet' }));

    expect(await screen.findByRole('dialog', { name: 'Recap' })).toBeInTheDocument();
    expect(h.startRecap).toHaveBeenCalledWith('en', null);
  });

  it('takes in a planet the recap grew at once, and celebrates one kept for good', async () => {
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet(), READY] }));
    h.startRecap.mockResolvedValue(recapOfLists());
    const kept = testPlanet({ slug: 'lists', level: 8 });
    h.answerRecap.mockResolvedValue({
      reply: 0,
      correct: true,
      right: 0,
      status: 'done',
      planet: kept,
      grew: true,
    });
    await flying();
    act(() => h.events!.onAim({ slug: 'lists', distance: 300, inReach: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Land' }));
    fireEvent.click((await screen.findAllByRole('button', { name: /a$/ }))[0]);

    expect(await screen.findByText('Lists is yours for good')).toBeInTheDocument();
    expect(h.answerRecap).toHaveBeenCalledWith('k1', 1, 0);
    // the sky shows it while the recap is still open
    await waitFor(() =>
      expect(h.engine.setMarks).toHaveBeenLastCalledWith(
        expect.objectContaining({ lists: 'forever' }),
      ),
    );
    fireEvent.click(screen.getByRole('button', { name: 'See the result' }));
    expect(screen.queryByRole('button', { name: 'Another test' })).toBeNull();
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet(), kept] }));
    fireEvent.click(screen.getByRole('button', { name: 'Back to the ship' }));

    expect(await screen.findByText('Achievement: Lists is yours for good')).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('keeps a planet ready when the recap did not grow it, and offers another test', async () => {
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet(), READY] }));
    h.startRecap.mockResolvedValue({
      ...recapOfLists(),
      answers: [{ reply: 1, correct: false, right: 0 }],
    });
    h.answerRecap.mockResolvedValue({
      reply: 0,
      correct: true,
      right: 0,
      status: 'done',
      planet: READY,
      grew: false,
    });
    await flying();
    act(() => h.events!.onAim({ slug: 'lists', distance: 300, inReach: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Land' }));
    fireEvent.click((await screen.findAllByRole('button', { name: /a$/ }))[0]);
    fireEvent.click(await screen.findByRole('button', { name: 'See the result' }));

    expect(screen.getByText('No planet grew this time')).toBeInTheDocument();
    h.startRecap.mockReturnValue(new Promise(() => {}));
    fireEvent.click(screen.getByRole('button', { name: 'Another test' }));
    expect(h.startRecap).toHaveBeenLastCalledWith('en', null);
    expect(screen.queryByText(/Achievement/)).toBeNull();
  });

  it('draws the constellations and celebrates the conquest that completes one', async () => {
    const first = testPlanet({ level: 1, nextRecapAt: '2026-10-25T12:00:00.000Z' });
    h.getLaniakea.mockResolvedValue(
      state({ planets: [first, testPlanet({ slug: 'recap-variables' })] }),
    );
    h.startQuiz.mockResolvedValue({
      slug: 'recap-variables',
      mode: 'conquer',
      questions: Array.from({ length: 10 }, () => ({
        form: 'choose',
        text: 'Q?',
        code: null,
        output: null,
        options: ['a', 'b', 'c', 'd'],
      })),
      answers: Array(9).fill({ reply: 0, correct: true, right: 0 }),
    });
    const won = testPlanet({ slug: 'recap-variables', level: 1 });
    h.answerQuiz.mockResolvedValue({
      reply: 0,
      correct: true,
      right: 0,
      status: 'passed',
      planet: won,
      leveledUp: true,
    });
    await flying();
    await waitFor(() =>
      expect(h.engine.setLines).toHaveBeenLastCalledWith([
        { from: 'print', to: 'recap-variables', kind: 'path' },
      ]),
    );
    act(() => h.events!.onAim({ slug: 'recap-variables', distance: 300, inReach: true }));
    expect(screen.getByText('Constellation Player Card · 1 of 2')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Land' }));
    fireEvent.click((await screen.findAllByRole('button', { name: /a$/ }))[0]);
    fireEvent.click(await screen.findByRole('button', { name: 'See the result' }));
    h.getLaniakea.mockResolvedValue(state({ planets: [first, won] }));
    fireEvent.click(screen.getByRole('button', { name: 'Back to the ship' }));

    expect(await screen.findByText('Constellation complete: Player Card')).toBeInTheDocument();
    await waitFor(() =>
      expect(h.engine.setLines).toHaveBeenLastCalledWith([
        { from: 'print', to: 'recap-variables', kind: 'complete' },
      ]),
    );
  });

  it('shows the pose the scene reports on the map and the speed panel', async () => {
    await flying();
    act(() => h.events!.onPose({ position: [0, 0, 0], quaternion: [0, 0, 0, 1] }, 2));
    expect(screen.getByText('Velocity').nextSibling).toHaveTextContent('1,200');
  });

  it('asks before Q goes back to the dashboard, and a second Q leaves', async () => {
    await flying();
    key('KeyQ');
    expect(screen.getByRole('alertdialog', { name: 'Leave Laniakea?' })).toBeInTheDocument();
    expect(h.engine.setActive).toHaveBeenLastCalledWith(false);
    key('KeyQ');
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
  });

  it('keeps flying when the student stays', async () => {
    await flying();
    key('KeyQ');
    key('Escape');
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect(screen.queryByText('Paused')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Exit' }));
    fireEvent.click(screen.getByRole('button', { name: 'Keep flying' }));
    expect(screen.queryByRole('alertdialog')).toBeNull();
    expect(screen.queryByText('Dashboard')).toBeNull();
  });

  it("jumps to the target with J or its button, only to a planet of the student's", async () => {
    await flying();
    act(() => h.events!.onPose({ position: [0, 0, 0], quaternion: [0, 0, 0, 1] }, 0));
    fireEvent.click(screen.getByRole('button', { name: /^First steps/ }));
    expect(screen.queryByRole('button', { name: 'Jump here' })).toBeNull();
    key('KeyJ');
    expect(h.engine.jumpTo).not.toHaveBeenCalled();
    expect(document.querySelector('.lnk-flash')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /^Lists/ }));
    key('KeyJ');
    expect(h.engine.jumpTo).toHaveBeenLastCalledWith('lists');
    expect(document.querySelector('.lnk-flash')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Jump here' }));
    expect(h.engine.jumpTo).toHaveBeenCalledTimes(2);
  });

  it('says so when the 3D engine cannot load', async () => {
    h.loadThree.mockRejectedValue(new Error('offline'));
    renderPage();
    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't start/);
  });

  it('lets the scene go when the page closes', async () => {
    renderPage();
    fireEvent.click(await screen.findByRole('button', { name: /Take the helm/ }));
    await waitFor(() => expect(h.createExplorer).toHaveBeenCalled());
    fireEvent.click(screen.getByRole('button', { name: 'Exit' }));
    fireEvent.click(screen.getByRole('button', { name: 'Back to the dashboard' }));
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(h.engine.dispose).toHaveBeenCalled();
  });

  it('flies with the stick and the throttle on a touch screen', async () => {
    const matchMedia = vi.fn(() => ({ matches: true }));
    vi.stubGlobal('matchMedia', matchMedia);
    renderPage();
    expect(await screen.findByRole('note')).toHaveTextContent('Built for PC and laptop');
    fireEvent.click(await screen.findByRole('button', { name: /Take the helm/ }));
    await waitFor(() => expect(h.createExplorer).toHaveBeenCalled());
    expect(h.createExplorer.mock.calls[0][3]).toMatchObject({
      stick: expect.any(HTMLElement),
      throttleUp: expect.any(HTMLElement),
    });
    expect(screen.getByRole('button', { name: 'Fly forward' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Board/ }));
    const innerWidth = window.innerWidth;
    window.innerWidth = 400;
    fireEvent.click(screen.getByRole('button', { name: /^First steps/ }));
    window.innerWidth = innerWidth;
    expect(screen.queryByRole('region', { name: 'Board' })).toBeNull();
    expect(h.engine.setTarget).toHaveBeenLastCalledWith('print');
    expect(screen.queryByText('Velocity')).toBeNull();
    vi.unstubAllGlobals();
  });

  it('leads a first visit on a touch screen with its own controls', async () => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: true })),
    );
    h.getLaniakea.mockResolvedValue(state({ planets: [testPlanet()] }));
    await flying();
    act(() => h.events!.onPose({ position: [0, 0, 0], quaternion: [0, 0, 0, 1] }, 0));
    expect(
      screen.getByText('Hold the up arrow to fly to First steps, straight ahead.'),
    ).toBeInTheDocument();
    act(() => h.events!.onPose({ position: [0, 0, -1300], quaternion: [0, 0, 0, 1] }, 0));
    expect(screen.getByText("You're close enough. Tap Land.")).toBeInTheDocument();
    vi.unstubAllGlobals();
  });
});
