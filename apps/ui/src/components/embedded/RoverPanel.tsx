import { useTranslation } from 'react-i18next';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import type { LiveRunner, LiveState } from './liveRun';
import { LiveBoard } from './LiveBoard';
import { RoverView } from './RoverView';
import { ScopePanel } from './ScopePanel';
import { tenths } from './tenths';
import { useLive } from './useLiveRun';

// The Rover side of an embedded lesson (#753): where the run stands, the
// board as the sketch drives it and, once the lesson's world wires the
// motors, the rover in 3D (#754), or the map from above where 3D can't start;
// under the board, the scope when the world names one (#755).
// A lesson with only an LED shows only the board, so nothing distracts from it.

/** Below this share of real time a frame shows as slow motion */
const SLOW = 0.9;

function RunLine({ runner, scenario }: { runner: LiveRunner; scenario: Scenario }) {
  const { t, i18n } = useTranslation();
  const seconds = (value: number) => tenths(value, i18n.language);
  const status = useLive(runner, (s) => s.status);
  // A tenth at a time, so the line redraws ten times a second, not every frame
  const time = useLive(runner, (s) => seconds(s.frame?.seconds ?? 0));
  const slow = useLive(runner, (s) => s.status === 'running' && (s.frame?.pace ?? 1) < SLOW);
  const words: Record<LiveState['status'], string> = {
    idle: t('embeddedRun.status.idle'),
    building: t('embeddedRun.status.building'),
    running: t('embeddedRun.status.running', { time, total: seconds(scenario.seconds) }),
    paused: t('embeddedRun.status.paused'),
    done: t('embeddedRun.status.done', { total: seconds(scenario.seconds) }),
    stopped: t('embeddedRun.status.stopped', { time }),
    failed: t('embeddedRun.status.failed'),
    error: t('embeddedRun.status.error'),
  };
  return (
    <p
      data-run-status={status}
      className="m-0 flex flex-wrap items-baseline gap-x-2 text-[12px] text-[var(--text2)] tabular-nums"
    >
      <span>{words[status]}</span>
      {slow && <span className="text-[var(--text3)]">{t('embeddedRun.slow')}</span>}
    </p>
  );
}

export function RoverPanel({ runner, scenario }: { runner: LiveRunner; scenario: Scenario }) {
  const frame = useLive(runner, (s) => s.frame);
  const running = useLive(runner, (s) => s.status === 'running');
  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 flex flex-col gap-4">
      <RunLine runner={runner} scenario={scenario} />
      <LiveBoard
        devices={scenario.devices}
        frame={frame}
        onPress={running ? (down) => runner.press(down) : undefined}
      />
      {scenario.scope && (
        // Another lesson's scope starts on its own width, not the one picked here
        <ScopePanel key={JSON.stringify(scenario.scope)} runner={runner} setup={scenario.scope} />
      )}
      {scenario.devices.includes('motors') && <RoverView runner={runner} scenario={scenario} />}
    </div>
  );
}
