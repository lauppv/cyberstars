import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { Award, ChevronDown, ChevronUp, LogOut, Pause, PanelRight } from 'lucide-react';
import {
  FOREVER_LEVEL,
  type LaniakeaPlanet,
  type LaniakeaState,
  type QuizAnswerResult,
} from '@cyberstars/shared/laniakea';
import * as laniakeaService from '../../services/laniakeaService';
import { usePlanetNames } from '../../components/laniakea/usePlanetNames';
import { createFeed } from './feed';
import { LOOK_COUNT, layoutPlanets } from './planetLayout';
import { canFly, isOwned, statusOf } from './planetStatus';
import { markOf } from './colors';
import {
  constellationByPlanet,
  constellationName,
  constellationsOf,
  starLines,
} from './constellations';
import { useNow } from './waitText';
import { useRecapsSeen } from './useRecapsSeen';
import type { ShipPose } from './navMath';
import type { Aim, Explorer } from './scene/explorer';
import type { PlanetMark } from './scene/planets';
import { loadThree } from './scene/loadThree';
import { AimCard } from './AimCard';
import { ShipBoard } from './ShipBoard';
import { StarMap } from './StarMap';
import { TargetReadout } from './TargetReadout';
import { ShipStats, SpeedPanel } from './ShipStats';
import { QuizDialog } from './QuizDialog';
import { RecapDialog } from './RecapDialog';
import { IntroScreen, LeaveScreen, LoadingScreen, LockedScreen, PauseScreen } from './Screens';
import './laniakea.css';

// A phone or a tablet, whose main pointer is a finger: it flies with the stick
// and the throttle buttons. A laptop with a touch screen still has its keys.
function touchScreen(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches;
}

const sameAim = (a: Aim | null, b: Aim | null) =>
  a === b ||
  (!!a &&
    !!b &&
    a.slug === b.slug &&
    a.inReach === b.inReach &&
    Math.round(a.distance / 10) === Math.round(b.distance / 10));

// Laniakea, the explorer game: every Python lesson the student finished is a
// planet to fly to and conquer with a test on its lesson. The page holds the
// game's state and the overlays; the 3D scene loads on its own and reports the
// ship's pose and what it aims at through feeds.
export function LaniakeaPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language === 'ro' ? 'ro' : 'en';
  const [isTouch] = useState(touchScreen);

  const [state, setState] = useState<LaniakeaState | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [offset, setOffset] = useState(0);
  const load = useCallback(() => {
    return laniakeaService
      .getLaniakea()
      .then((s) => {
        setState(s);
        setOffset(Date.parse(s.serverNow) - Date.now());
      })
      .catch(() => setLoadFailed(true));
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  useRecapsSeen(state?.unlocked ?? false);

  const now = useNow(offset);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [quizSlug, setQuizSlug] = useState<string | null>(null);
  // The recap over the planets ready to grow, with the planet the student
  // landed on to open it, none from the board
  const [recap, setRecap] = useState<{ landed: string | null } | null>(null);
  // A planet the recap going on kept for good, said once it closes
  const kept = useRef<string | null>(null);
  const testOpen = !!quizSlug || !!recap;
  const [boardOpen, setBoardOpen] = useState(() => !isTouch && window.innerWidth > 900);
  const [target, setTarget] = useState<string | null>(null);
  const [engineFailed, setEngineFailed] = useState(false);
  const [engineReady, setEngineReady] = useState(false);
  // Counts the jumps, so each one flashes anew
  const [jumps, setJumps] = useState(0);
  // What the last test won beyond its planet: a planet kept for good or a
  // constellation complete, said for a few seconds
  const [notice, setNotice] = useState<string | null>(null);

  const feeds = useMemo(
    () => ({
      aim: createFeed<Aim | null>(null, sameAim),
      pose: createFeed<ShipPose | null>(null),
      speed: createFeed(0),
    }),
    [],
  );
  const engine = useRef<Explorer | null>(null);
  const mount = useRef<HTMLDivElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLSpanElement>(null);
  const throttleUp = useRef<HTMLButtonElement>(null);
  const throttleDown = useRef<HTMLButtonElement>(null);

  const { titles, covers } = usePlanetNames(state?.courseKey);

  const slugKey = state?.planets.map((p) => p.slug).join(',') ?? '';
  const spots = useMemo(
    () => (slugKey ? layoutPlanets(slugKey.split(','), LOOK_COUNT) : []),
    [slugKey],
  );
  const planets = useMemo(() => new Map(state?.planets.map((p) => [p.slug, p])), [state]);

  // Marks change with the state and when a recap opens, so a coarse clock does
  const markClock = Math.floor(now / 15000);
  const marks = useMemo(() => {
    const out: Record<string, PlanetMark> = {};
    const at = markClock * 15000;
    for (const p of state?.planets ?? []) out[p.slug] = markOf(p, statusOf(p, at));
    return out;
  }, [state, markClock]);

  const levels = useMemo(
    () => Object.fromEntries((state?.planets ?? []).map((p) => [p.slug, p.level])),
    [state],
  );

  const constellations = useMemo(
    () => constellationByPlanet(constellationsOf(state?.planets ?? [])),
    [state],
  );
  const lines = useMemo(
    () => starLines([...new Set(constellations.values())], state?.planets ?? []),
    [constellations, state],
  );

  const unlocked = state?.unlocked ?? false;
  useEffect(() => {
    if (!unlocked || !spots.length || !mount.current) return;
    let disposed = false;
    const touch =
      isTouch && stick.current && knob.current && throttleUp.current && throttleDown.current
        ? {
            stick: stick.current,
            knob: knob.current,
            throttleUp: throttleUp.current,
            throttleDown: throttleDown.current,
          }
        : null;
    Promise.all([loadThree(), import('./scene/explorer')])
      .then(([THREE, scene]) => {
        if (disposed || !mount.current) return;
        engine.current = scene.createExplorer(THREE, mount.current, spots, touch, {
          onAim: (aim) => feeds.aim.set(aim),
          onPose: (pose, speed) => {
            feeds.pose.set(pose);
            feeds.speed.set(Math.round(speed * 100) / 100);
          },
        });
        setEngineFailed(false);
        setEngineReady(true);
      })
      .catch(() => setEngineFailed(true));
    return () => {
      disposed = true;
      engine.current?.dispose();
      engine.current = null;
      setEngineReady(false);
    };
  }, [unlocked, spots, isTouch, feeds]);

  useEffect(() => engine.current?.setMarks(marks), [marks, engineReady]);
  useEffect(() => engine.current?.setLevels(levels), [levels, engineReady]);
  useEffect(() => engine.current?.setLines(lines), [lines, engineReady]);
  useEffect(() => engine.current?.setTarget(target), [target, engineReady]);
  const flying = started && !paused && !leaving && !testOpen;
  useEffect(() => engine.current?.setActive(flying), [flying, engineReady]);

  const quit = useCallback(() => navigate('/'), [navigate]);

  // A student with no planet yet is led to the first one: it is the target
  // from the start, and the readout says how to fly there and land, but not
  // while a failed test holds the planet, when landing does nothing
  const firstPlanet = state?.planets[0] ?? null;
  const firstVisit = !!state && !state.planets.some(isOwned);
  const guided =
    firstVisit &&
    !!firstPlanet &&
    target === firstPlanet.slug &&
    canFly(statusOf(firstPlanet, now));
  const begin = useCallback(() => {
    setStarted(true);
    if (firstVisit) setTarget((picked) => picked ?? firstPlanet?.slug ?? null);
  }, [firstVisit, firstPlanet]);

  const land = useCallback(
    (slug: string) => {
      const planet = planets.get(slug);
      if (!planet) return;
      const status = statusOf(planet, Date.now() + offset);
      // a planet ready to grow opens the recap, any other its own test
      if (status === 'recap') setRecap({ landed: slug });
      else if (canFly(status)) setQuizSlug(slug);
    },
    [planets, offset],
  );

  // A jump takes the ship to one of the student's own planets; the others are
  // flown to
  const canJump = !!target && !!planets.get(target) && isOwned(planets.get(target)!);
  const jump = useCallback(() => {
    if (!canJump || !engine.current) return;
    engine.current.jumpTo(target);
    setJumps((n) => n + 1);
  }, [canJump, target]);

  useEffect(() => {
    if (!unlocked) return;
    const onKey = (e: KeyboardEvent) => {
      if (testOpen) return;
      if (!started) {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          begin();
        }
        return;
      }
      // Q asks first; a second Q leaves, Esc stays
      if (leaving) {
        if (e.code === 'KeyQ') quit();
        if (e.code === 'Escape') setLeaving(false);
        return;
      }
      if (e.code === 'Escape') {
        setPaused((p) => !p);
        return;
      }
      if (e.code === 'KeyQ') {
        setLeaving(true);
        return;
      }
      if (paused) return;
      if (e.code === 'KeyB') setBoardOpen((o) => !o);
      if (e.code === 'KeyJ') jump();
      if (e.code === 'KeyE') {
        const aim = feeds.aim.get();
        if (aim?.inReach) land(aim.slug);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [unlocked, started, paused, leaving, testOpen, quit, land, jump, begin, feeds]);

  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(null), 7000);
    return () => clearTimeout(id);
  }, [notice]);

  const closeQuiz = (result: QuizAnswerResult | null) => {
    setQuizSlug(null);
    if (result?.planet && state) {
      const moved = result.planet;
      const taken = (list: LaniakeaPlanet[]) =>
        list.map((p) => (p.slug === moved.slug ? moved : p));
      setState((s) => (s ? { ...s, planets: taken(s.planets) } : s));
      // the conquest that takes the last planet of a constellation
      const group = constellationByPlanet(constellationsOf(taken(state.planets))).get(moved.slug);
      if (result.leveledUp && moved.level === 1 && group?.complete) {
        setNotice(
          t('laniakea.constellation.complete', {
            name: constellationName(titles.get(group.slug) ?? group.slug),
          }),
        );
      }
    }
    load();
  };

  // A planet of the recap got its last answer: it shows on the board and in
  // the sky at once, as the test goes on
  const recapPlanet = useCallback((moved: LaniakeaPlanet, grew: boolean) => {
    setState((s) =>
      s ? { ...s, planets: s.planets.map((p) => (p.slug === moved.slug ? moved : p)) } : s,
    );
    if (grew && moved.level >= FOREVER_LEVEL) kept.current = moved.slug;
  }, []);
  const closeRecap = () => {
    setRecap(null);
    if (kept.current) {
      setNotice(t('laniakea.achievement', { planet: titles.get(kept.current) ?? kept.current }));
      kept.current = null;
    }
    load();
  };

  if (!state) {
    return (
      <div className="lnk-root">
        <LoadingScreen
          failed={loadFailed}
          onRetry={() => {
            setLoadFailed(false);
            load();
          }}
        />
      </div>
    );
  }
  if (!state.unlocked) {
    return (
      <div className="lnk-root">
        <LockedScreen state={state} />
      </div>
    );
  }

  const targetSpot = spots.find((s) => s.slug === target) ?? null;

  return (
    <div className={`lnk-root ${isTouch ? 'lnk-touch' : ''}`}>
      <div ref={mount} className="lnk-scene" />
      <div className="lnk-vignette" />
      {jumps > 0 && <div key={jumps} className="lnk-flash" />}

      {engineFailed && <LoadingScreen failed onRetry={() => window.location.reload()} />}

      <ShipStats planets={state.planets} now={now} />
      <div className="lnk-hud lnk-top-right">
        <button
          type="button"
          className="lnk-btn"
          aria-pressed={boardOpen}
          onClick={() => setBoardOpen((o) => !o)}
        >
          <PanelRight size={14} /> {t('laniakea.hud.board')}
        </button>
        <button
          type="button"
          className="lnk-btn"
          onClick={() => setPaused(true)}
          aria-label={t('laniakea.hud.pause')}
        >
          <Pause size={14} />
        </button>
        <button
          type="button"
          className="lnk-btn"
          onClick={() => setLeaving(true)}
          aria-label={t('laniakea.hud.quit')}
        >
          <LogOut size={14} />
        </button>
      </div>

      <AimCard
        aim={feeds.aim}
        planets={planets}
        titles={titles}
        covers={covers}
        constellations={constellations}
        now={now}
        isTouch={isTouch}
        onLand={land}
      />
      {notice && (
        <div className="lnk-hud lnk-panel lnk-aim !top-[120px]" role="status">
          <span className="inline-flex items-center gap-2 lnk-gold font-semibold text-[13px]">
            <Award size={16} /> {notice}
          </span>
        </div>
      )}
      {boardOpen && (
        <ShipBoard
          planets={state.planets}
          titles={titles}
          covers={covers}
          now={now}
          target={target}
          onTarget={(slug) => {
            setTarget(slug);
            // a narrow board covers the sky, so it steps aside for the arrow
            if (window.innerWidth <= 900) setBoardOpen(false);
          }}
          onGrow={() => setRecap({ landed: null })}
          onClose={() => setBoardOpen(false)}
        />
      )}
      {/* with the board open, the board itself asks for a target */}
      {(target || !boardOpen) && (
        <TargetReadout
          pose={feeds.pose}
          spot={targetSpot}
          title={target ? (titles.get(target) ?? target) : null}
          isTouch={isTouch}
          onJump={canJump ? jump : undefined}
          guide={
            guided
              ? {
                  fly: t(isTouch ? 'laniakea.guide.flyTouch' : 'laniakea.guide.fly', {
                    planet: titles.get(firstPlanet.slug) ?? firstPlanet.slug,
                  }),
                  land: t(isTouch ? 'laniakea.guide.landTouch' : 'laniakea.guide.land'),
                }
              : undefined
          }
        />
      )}
      <StarMap pose={feeds.pose} spots={spots} marks={marks} lines={lines} target={target} />
      {!isTouch && <SpeedPanel speed={feeds.speed} />}

      {isTouch && (
        <>
          <div className="lnk-throttle">
            <button ref={throttleUp} type="button" aria-label={t('laniakea.hud.forward')}>
              <ChevronUp size={20} />
            </button>
            <button ref={throttleDown} type="button" aria-label={t('laniakea.hud.back')}>
              <ChevronDown size={20} />
            </button>
          </div>
          <div ref={stick} className="lnk-stick">
            <span ref={knob} />
          </div>
        </>
      )}

      {!started && (
        <IntroScreen planets={state.planets} now={now} isTouch={isTouch} onBegin={begin} />
      )}
      {started && paused && !leaving && !testOpen && (
        <PauseScreen onResume={() => setPaused(false)} onQuit={quit} />
      )}
      {leaving && !testOpen && <LeaveScreen onStay={() => setLeaving(false)} onLeave={quit} />}
      {quizSlug && (
        <QuizDialog
          slug={quizSlug}
          title={titles.get(quizSlug) ?? quizSlug}
          titles={titles}
          lang={lang}
          now={now}
          onClose={closeQuiz}
        />
      )}
      {recap && (
        <RecapDialog
          landed={recap.landed}
          planets={planets}
          titles={titles}
          lang={lang}
          now={now}
          ready={state.planets.filter((p) => statusOf(p, now) === 'recap').length}
          onPlanet={recapPlanet}
          onStale={load}
          onClose={closeRecap}
        />
      )}
    </div>
  );
}
