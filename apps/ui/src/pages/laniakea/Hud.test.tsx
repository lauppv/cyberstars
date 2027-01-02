import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within, act } from '@testing-library/react';
import { createFeed } from './feed';
import { testPlanet } from './testPlanets';
import { ShipBoard } from './ShipBoard';
import { AimCard } from './AimCard';
import { TargetReadout } from './TargetReadout';
import { StarMap } from './StarMap';
import { ShipStats, SpeedPanel } from './ShipStats';
import { withCode } from './codeText';
import type { ShipPose } from './navMath';
import type { Aim } from './scene/explorer';
import type { Constellation } from './constellations';

const NOW = Date.parse('2026-10-24T12:00:00Z');
const later = (ms: number) => new Date(NOW + ms).toISOString();
const TITLES = new Map([
  ['print', 'Print'],
  ['variables-str', 'Variables (Strings)'],
  ['if-else', 'If/Else'],
  ['lists', 'Lists'],
]);
const START: ShipPose = { position: [0, 0, 0], quaternion: [0, 0, 0, 1] };

beforeEach(() => localStorage.clear());

describe('ShipBoard', () => {
  const planets = [
    testPlanet({ slug: 'print', level: 2, nextRecapAt: later(3600_000) }),
    testPlanet({ slug: 'variables-str' }),
    testPlanet({ slug: 'if-else', level: 1, nextRecapAt: later(-1) }),
    testPlanet({ slug: 'lists', lessonDone: false }),
  ];
  const board = (over = {}) => {
    const props = {
      planets,
      titles: TITLES,
      covers: new Map<string, string>(),
      now: NOW,
      target: null as string | null,
      onTarget: vi.fn(),
      onGrow: vi.fn(),
      onClose: vi.fn(),
      ...over,
    };
    render(<ShipBoard {...props} />);
    return props;
  };
  const rows = () =>
    screen.getAllByRole('listitem').map((li) => within(li).getByRole('button').textContent);

  it('asks for a target in purple until one is picked', () => {
    board();
    expect(screen.getByText('Pick a planet to fly to')).toHaveClass('lnk-accent');
  });

  it('stops asking once a planet is the target', () => {
    board({ target: 'print' });
    expect(screen.queryByText('Pick a planet to fly to')).toBeNull();
  });

  it('lists the reachable planets, what is open now first, with their countdowns', () => {
    board();
    expect(rows()).toEqual([
      'If/ElseReady to grow',
      'Variables (Strings)Ready to conquer',
      'PrintCan grow again in 1h 0m',
    ]);
    expect(screen.getByText('1 more planet waits for its lesson')).toBeInTheDocument();
  });

  it('sorts by lesson order or by how far planets moved, and remembers the choice', () => {
    board();
    fireEvent.change(screen.getByLabelText('Sort the planets'), { target: { value: 'order' } });
    expect(rows()[0]).toMatch(/^Print/);
    fireEvent.change(screen.getByLabelText('Sort the planets'), { target: { value: 'level' } });
    expect(rows()[0]).toMatch(/^Print/);
    expect(localStorage.getItem('cyberstars.laniakea.sort')).toBe('level');
  });

  it('opens on the sort chosen last time', () => {
    localStorage.setItem('cyberstars.laniakea.sort', 'order');
    board();
    expect(screen.getByLabelText('Sort the planets')).toHaveValue('order');
  });

  it('makes a planet the target, and a second click lets it go', () => {
    const props = board({ target: 'print' });
    fireEvent.click(screen.getByRole('button', { name: /Variables/ }));
    expect(props.onTarget).toHaveBeenCalledWith('variables-str');
    fireEvent.click(screen.getByRole('button', { name: /^Print/ }));
    expect(props.onTarget).toHaveBeenCalledWith(null);
    expect(screen.getByRole('button', { name: /^Print/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('opens the recap over the planets ready to grow', () => {
    const props = board();
    fireEvent.click(screen.getByRole('button', { name: 'Grow 1 planet' }));
    expect(props.onGrow).toHaveBeenCalled();
    expect(screen.queryByText(/for the next test/)).toBeNull();
  });

  it('has no recap to open while no planet is ready', () => {
    board({ planets: planets.filter((p) => p.slug !== 'if-else') });
    expect(screen.queryByRole('button', { name: /^Grow/ })).toBeNull();
  });

  it('says how many planets wait for the next recap when one cannot take them all', () => {
    const ready = Array.from({ length: 7 }, (_, i) =>
      testPlanet({ slug: `p${i}`, level: 1, nextRecapAt: later(-1) }),
    );
    board({ planets: ready });
    expect(screen.getByRole('button', { name: 'Grow 5 planets' })).toBeInTheDocument();
    expect(screen.getByText('2 more wait for the next test')).toBeInTheDocument();
  });

  it('closes', () => {
    const props = board();
    fireEvent.click(screen.getByRole('button', { name: 'Close the board' }));
    expect(props.onClose).toHaveBeenCalled();
  });

  it('says which lessons a planet covers beside its name', () => {
    board({ covers: new Map([['print', 'Lessons 1–6']]) });
    expect(rows()).toContain('Print · Lessons 1–6Can grow again in 1h 0m');
  });

  it('says how to fill an empty board', () => {
    board({ planets: [testPlanet({ lessonDone: false })] });
    expect(screen.getByText(/Finish a Python lesson/)).toBeInTheDocument();
  });
});

describe('AimCard', () => {
  const planets = new Map([
    ['print', testPlanet()],
    ['lists', testPlanet({ slug: 'lists', lessonDone: false })],
  ]);
  const card = (
    aim: Aim | null,
    isTouch = false,
    covers = new Map<string, string>(),
    constellations = new Map<string, Constellation>(),
  ) => {
    const feed = createFeed<Aim | null>(aim);
    const onLand = vi.fn();
    render(
      <AimCard
        aim={feed}
        planets={planets}
        titles={TITLES}
        covers={covers}
        constellations={constellations}
        now={NOW}
        isTouch={isTouch}
        onLand={onLand}
      />,
    );
    return { feed, onLand };
  };

  it('shows nothing while no planet is ahead', () => {
    const { container } = render(
      <AimCard
        aim={createFeed<Aim | null>(null)}
        planets={planets}
        titles={TITLES}
        covers={new Map()}
        constellations={new Map()}
        now={NOW}
        isTouch={false}
        onLand={vi.fn()}
      />,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('names the constellation of the planet ahead and how much of it is conquered', () => {
    const group = { slug: 'if-else', planets: ['print', 'if-else'], owned: 1, complete: false };
    const aim = { slug: 'print', distance: 1434, inReach: false };
    card(aim, false, new Map(), new Map([['print', group]]));
    const line = screen.getByText('Constellation If/Else · 1 of 2');
    expect(line).toHaveClass('lnk-dim');
  });

  it('shows a complete constellation in blue, and no line for a planet in none', () => {
    const group = { slug: 'if-else', planets: ['print', 'if-else'], owned: 2, complete: true };
    const aim = { slug: 'print', distance: 1434, inReach: false };
    card(aim, false, new Map(), new Map([['print', group]]));
    expect(screen.getByText('Constellation If/Else · 2 of 2')).toHaveClass('lnk-blue');
    card(aim);
    expect(screen.getAllByText(/^Constellation/)).toHaveLength(1);
  });

  it('asks to fly closer, then offers to land', () => {
    const { feed, onLand } = card({ slug: 'print', distance: 1434, inReach: false });
    expect(screen.getByText(/Fly closer to land/)).toBeInTheDocument();
    act(() => feed.set({ slug: 'print', distance: 300, inReach: true }));
    fireEvent.click(screen.getByRole('button', { name: 'Land' }));
    expect(onLand).toHaveBeenCalledWith('print');
    expect(screen.getByText('E to land')).toBeInTheDocument();
  });

  it('says which lessons the planet ahead covers', () => {
    card(
      { slug: 'print', distance: 300, inReach: true },
      false,
      new Map([['print', 'Lessons 1–6']]),
    );
    expect(screen.getByText('Lessons 1–6')).toBeInTheDocument();
  });

  it('leaves the key out on a touch screen', () => {
    card({ slug: 'print', distance: 300, inReach: true }, true);
    expect(screen.queryByText('E to land')).toBeNull();
  });

  it('offers no landing on a planet out of reach', () => {
    card({ slug: 'lists', distance: 100, inReach: true });
    expect(screen.getByText('Finish its lesson to reach it')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Land' })).toBeNull();
  });
});

describe('TargetReadout', () => {
  const spot = {
    slug: 'print',
    position: [0, 0, -1600] as [number, number, number],
    radius: 100,
    look: 0,
  };

  it('asks for a target while there is none', () => {
    render(<TargetReadout pose={createFeed<ShipPose | null>(START)} spot={null} title={null} />);
    expect(screen.getByText(/Pick a planet on the board/)).toBeInTheDocument();
  });

  it('says how far the target is and that it is straight ahead', () => {
    render(<TargetReadout pose={createFeed<ShipPose | null>(START)} spot={spot} title="Print" />);
    expect(screen.getByText('Straight ahead')).toBeInTheDocument();
    expect(screen.getByText(`${(15000).toLocaleString()} km`)).toBeInTheDocument();
  });

  it('says which way to turn and climb', () => {
    const off = { ...spot, position: [-1000, -400, -1000] as [number, number, number] };
    render(<TargetReadout pose={createFeed<ShipPose | null>(START)} spot={off} title="Print" />);
    expect(screen.getByText('45° left')).toBeInTheDocument();
    expect(screen.getByText(/° down$/)).toBeInTheDocument();
    const right = { ...spot, position: [1000, 400, -1000] as [number, number, number] };
    render(<TargetReadout pose={createFeed<ShipPose | null>(START)} spot={right} title="Print" />);
    expect(screen.getByText('45° right')).toBeInTheDocument();
    expect(screen.getByText(/° up$/)).toBeInTheDocument();
  });

  it("offers a jump to a planet of the student's, with its key on a keyboard", () => {
    const onJump = vi.fn();
    const pose = createFeed<ShipPose | null>(START);
    const { unmount } = render(
      <TargetReadout pose={pose} spot={spot} title="Print" onJump={onJump} />,
    );
    expect(screen.getByText('J to jump')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Jump here' }));
    expect(onJump).toHaveBeenCalledTimes(1);
    unmount();
    render(<TargetReadout pose={pose} spot={spot} title="Print" isTouch onJump={onJump} />);
    expect(screen.getByRole('button', { name: 'Jump here' })).toBeInTheDocument();
    expect(screen.queryByText('J to jump')).toBeNull();
  });

  it('offers no jump to another planet, nor once the ship is there', () => {
    const pose = createFeed<ShipPose | null>(START);
    render(<TargetReadout pose={pose} spot={spot} title="Print" />);
    expect(screen.queryByRole('button', { name: 'Jump here' })).toBeNull();
    const near = { ...spot, position: [0, 0, -500] as [number, number, number] };
    render(<TargetReadout pose={pose} spot={near} title="Print" onJump={vi.fn()} />);
    expect(screen.queryByRole('button', { name: 'Jump here' })).toBeNull();
  });

  it('says when the ship has arrived', () => {
    const near = { ...spot, position: [0, 0, -500] as [number, number, number] };
    render(<TargetReadout pose={createFeed<ShipPose | null>(START)} spot={near} title="Print" />);
    expect(screen.getByText("You're there")).toBeInTheDocument();
  });
});

describe('StarMap', () => {
  it('draws the map as a picture with a name', () => {
    const pose = createFeed<ShipPose | null>(null);
    render(
      <StarMap
        pose={pose}
        spots={[{ slug: 'print', position: [0, 0, -1600], radius: 100, look: 0 }]}
        marks={{ print: 'owned' }}
        lines={[]}
        target="print"
      />,
    );
    act(() => pose.set(START));
    expect(screen.getByRole('img', { name: 'Star map' })).toBeInTheDocument();
  });

  it('draws planets, the target and the ship when the canvas can', () => {
    const ctx = {
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      beginPath: vi.fn(),
      arc: vi.fn(),
      stroke: vi.fn(),
      fill: vi.fn(),
      moveTo: vi.fn(),
      lineTo: vi.fn(),
      closePath: vi.fn(),
    };
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
    render(
      <StarMap
        pose={createFeed<ShipPose | null>(START)}
        spots={[
          { slug: 'print', position: [0, 0, -1600], radius: 100, look: 0 },
          { slug: 'lists', position: [0, 0, -90000], radius: 100, look: 0 },
          { slug: 'far', position: [90000, 0, 0], radius: 100, look: 0 },
        ]}
        marks={{ print: 'owned' }}
        lines={[
          { from: 'print', to: 'lists', kind: 'path' },
          { from: 'lists', to: 'far', kind: 'held' },
          { from: 'print', to: 'gone', kind: 'held' },
        ]}
        target="print"
      />,
    );
    // three planets, the target's ring and the two rings of the map itself
    expect(ctx.arc).toHaveBeenCalledTimes(6);
    expect(ctx.closePath).toHaveBeenCalledTimes(1);
    // the ship's two sides, and the one line with an end on the map: not the
    // one between two planets past the rim, nor the one to a planet not there
    expect(ctx.lineTo).toHaveBeenCalledTimes(3);
    getContext.mockRestore();
  });
});

describe('ShipStats', () => {
  it('counts the planets that are the student’s, those for good and the open recaps', () => {
    render(
      <ShipStats
        now={NOW}
        planets={[
          testPlanet({ level: 8 }),
          testPlanet({ slug: 'a', level: 2, nextRecapAt: later(-1) }),
          testPlanet({ slug: 'b' }),
        ]}
      />,
    );
    expect(screen.getByText('Planets').nextSibling).toHaveTextContent('2/3');
    expect(screen.getByText('For good').nextSibling).toHaveTextContent('1');
    expect(screen.getByText('Ready to grow').nextSibling).toHaveTextContent('1');
  });

  it('says the rank and how many planets the next one takes', () => {
    const { unmount } = render(
      <ShipStats now={NOW} planets={[testPlanet({ level: 8 }), testPlanet({ slug: 'a' })]} />,
    );
    expect(screen.getByText('Pilot')).toBeInTheDocument();
    expect(screen.getByText('4 more planets to Captain')).toBeInTheDocument();
    unmount();
    render(<ShipStats now={NOW} planets={[testPlanet()]} />);
    expect(screen.getByText('Cadet')).toBeInTheDocument();
    expect(screen.getByText('1 more planet to Pilot')).toBeInTheDocument();
  });

  it('says nothing of a next rank to an admiral', () => {
    const planets = Array.from({ length: 30 }, (_, i) => testPlanet({ slug: `p${i}`, level: 1 }));
    render(<ShipStats now={NOW} planets={planets} />);
    expect(screen.getByText('Admiral')).toBeInTheDocument();
    expect(screen.queryByText(/more planet/)).toBeNull();
  });

  it('shows the speed', () => {
    const speed = createFeed(0);
    render(<SpeedPanel speed={speed} />);
    act(() => speed.set(2));
    expect(screen.getByText('Velocity').nextSibling).toHaveTextContent('1,200');
  });
});

describe('withCode', () => {
  it('shows the words between backticks as code', () => {
    render(<p>{withCode('Which line uses `print()` here?')}</p>);
    expect(screen.getByText('print()').tagName).toBe('CODE');
  });
});
