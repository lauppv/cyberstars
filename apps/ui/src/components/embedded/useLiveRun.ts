import { useEffect, useId, useState, useSyncExternalStore } from 'react';
import { setRunWait, withRunWait } from '../../hooks/useRunWait';
import { buildSketch } from '../../services/embeddedService';
import { LiveRunner, type LiveState } from './liveRun';

// The page's live runner for an embedded lesson (#753). Its build waits in
// the sandbox's line like any run, so the notice bottom right shows while
// every sandbox is busy, with Try again after one turned it away. The run
// pauses while the tab is in the background and ends with the page, and a build
// still waiting then leaves no notice behind.

export function useLiveRunner(): LiveRunner {
  const runnerId = useId();
  const [runner] = useState(() => {
    const created: LiveRunner = new LiveRunner({
      build: (code, left) =>
        withRunWait(
          runnerId,
          (runId) => buildSketch(code, runId),
          () => void created.retry(),
          left,
        ),
      createWorker: () =>
        new Worker(new URL('./simulation.worker.ts', import.meta.url), { type: 'module' }),
    });
    return created;
  });

  useEffect(() => {
    const onVisibility = () => runner.setHidden(document.visibilityState === 'hidden');
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      runner.dispose();
      setRunWait(runnerId, null);
    };
  }, [runner, runnerId]);

  return runner;
}

/** A part of the run's state; the component renders again only when it changes */
export function useLive<T>(runner: LiveRunner, select: (state: LiveState) => T): T {
  return useSyncExternalStore(runner.subscribe, () => select(runner.getState()));
}
