import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { placeRocks } from '@cyberstars/embedded-sim/rover';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { loadThree } from '../../pages/laniakea/scene/loadThree';
import type { LiveRunner } from './liveRun';
import { RoverMap } from './RoverMap';
import type { RoverScene } from './scene/roverScene';
import { tenths } from './tenths';
import { useLive } from './useLiveRun';

// The rover on an embedded lesson (#754): Mars and the rover in 3D, drawn
// from the run's frames, or the map from above (#753) where the scene can't
// start (no WebGL, three.js didn't load, the GPU dropped it), so the lesson
// works the same. three.js and the scene load only here.
// Where the run stands (hud, the panel's run line) and what stopped the rover
// sit over its top corner, so the words are on the picture they speak of.

function canDraw3d(): boolean {
  return typeof window !== 'undefined' && 'WebGLRenderingContext' in window;
}

export function RoverView({
  runner,
  scenario,
  hud,
}: {
  runner: LiveRunner;
  scenario: Scenario;
  hud?: ReactNode;
}) {
  const { t, i18n } = useTranslation();
  const mount = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(() => !canDraw3d());
  const [ready, setReady] = useState(false);
  const rocks = useMemo(() => placeRocks(scenario), [scenario]);
  const crashedInto = useLive(runner, (s) => s.frame?.rover.crashedInto ?? null);
  const done = useLive(runner, (s) => s.status === 'done');
  const emptied = useLive(runner, (s) => s.status === 'done' && s.frame?.battery?.charge === 0);
  // Where it tipped over, in the words the status reads, so a frame redraws it only once
  const tipped = useLive(runner, (s) => {
    const rover = s.frame?.rover;
    return rover?.tipped
      ? t('embeddedRun.tippedAt', {
          x: tenths(rover.x, i18n.language),
          z: tenths(rover.z, i18n.language),
        })
      : null;
  });
  const frame = useLive(runner, (s) => (failed ? s.frame : null));
  const path = useLive(runner, (s) => (failed ? s.path : null));

  useEffect(() => {
    if (failed || !mount.current) return;
    let scene: RoverScene | null = null;
    let unsubscribe = () => {};
    let disposed = false;
    Promise.all([loadThree(), import('./scene/roverScene')])
      .then(([THREE, made]) => {
        if (disposed || !mount.current) return;
        scene = made.createRoverScene(THREE, mount.current, scenario, {
          onLost: () => setFailed(true),
        });
        let status = runner.getState().status;
        const follow = () => {
          const state = runner.getState();
          scene?.show(state.frame, state.path);
          // Run again starts the camera over behind the rover, once it is back at the start
          if (state.status === 'building' && status !== 'building') scene?.resetCamera();
          status = state.status;
        };
        follow();
        unsubscribe = runner.subscribe(follow);
        setReady(true);
      })
      .catch(() => {
        if (!disposed) setFailed(true);
      });
    return () => {
      disposed = true;
      unsubscribe();
      scene?.dispose();
      setReady(false);
    };
  }, [failed, runner, scenario]);

  const rock = crashedInto === null ? null : rocks[crashedInto];
  const stopped = rock
    ? t('embeddedRun.crashedAt', {
        x: tenths(rock.x, i18n.language),
        z: tenths(rock.z, i18n.language),
      })
    : tipped;
  const overlay = (
    <div className="absolute top-2 left-2 right-2 flex pointer-events-none">
      {(hud || stopped) && (
        <div
          data-rover-hud
          className="max-w-full flex flex-col gap-0.5 rounded-[var(--radius-sm)] bg-[rgba(10,12,18,0.72)] px-2.5 py-1.5 [&_p]:text-[#d0d4de]"
        >
          {hud}
          {stopped && (
            <span role="status" className="text-[12px] font-semibold text-[var(--error)]">
              {stopped}
            </span>
          )}
        </div>
      )}
      {/* The run line shows the end but isn't read out, so a screen reader hears it here */}
      {!stopped && done && (
        <span role="status" className="sr-only">
          {t(emptied ? 'embeddedRun.batteryEmpty' : 'embeddedRun.finished')}
        </span>
      )}
    </div>
  );

  if (failed)
    return <RoverMap scenario={scenario} frame={frame} path={path ?? []} overlay={overlay} />;

  return (
    <figure className="m-0 flex-1 min-h-0 flex flex-col">
      <div className="relative w-full flex-1 min-h-[220px] flex flex-col">
        <div
          ref={mount}
          data-rover-scene={ready ? 'ready' : 'loading'}
          role="img"
          aria-label={t('embeddedRun.sceneLabel')}
          className="relative w-full flex-1 overflow-hidden rounded-[var(--radius-sm)] bg-[#d8a47f]"
        />
        {overlay}
      </div>
    </figure>
  );
}
