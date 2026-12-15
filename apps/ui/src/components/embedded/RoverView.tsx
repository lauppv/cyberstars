import { useEffect, useMemo, useRef, useState } from 'react';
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

function canDraw3d(): boolean {
  return typeof window !== 'undefined' && 'WebGLRenderingContext' in window;
}

export function RoverView({ runner, scenario }: { runner: LiveRunner; scenario: Scenario }) {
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

  if (failed) return <RoverMap scenario={scenario} frame={frame} path={path ?? []} />;

  const rock = crashedInto === null ? null : rocks[crashedInto];
  return (
    <figure className="m-0 flex-1 min-h-0 flex flex-col gap-2">
      <figcaption className="flex items-baseline justify-between gap-2">
        <span className="section-label">{t('embeddedRun.map')}</span>
        {rock ? (
          <span role="status" className="text-[12px] font-semibold text-[var(--error)]">
            {t('embeddedRun.crashedAt', {
              x: tenths(rock.x, i18n.language),
              z: tenths(rock.z, i18n.language),
            })}
          </span>
        ) : tipped ? (
          <span role="status" className="text-[12px] font-semibold text-[var(--error)]">
            {tipped}
          </span>
        ) : emptied ? (
          <span role="status" className="text-[12px] font-semibold text-[var(--error)]">
            {t('embeddedRun.batteryEmpty')}
          </span>
        ) : (
          done && (
            <span role="status" className="text-[12px] font-semibold text-[var(--success)]">
              {t('embeddedRun.finished')}
            </span>
          )
        )}
      </figcaption>
      <div
        ref={mount}
        data-rover-scene={ready ? 'ready' : 'loading'}
        role="img"
        aria-label={t('embeddedRun.sceneLabel')}
        className="relative w-full flex-1 min-h-[220px] overflow-hidden rounded-[var(--radius-sm)] bg-[#d8a47f]"
      />
    </figure>
  );
}
