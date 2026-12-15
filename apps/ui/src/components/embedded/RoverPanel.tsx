import { useTranslation } from 'react-i18next';
import { percentLeft } from '@cyberstars/embedded-sim/battery';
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

/** What the run line says of each way the chip sleeps */
const ASLEEP = {
  idle: 'embeddedRun.asleepIdle',
  light: 'embeddedRun.asleepLight',
  deep: 'embeddedRun.asleepDeep',
} as const;

function RunLine({ runner, scenario }: { runner: LiveRunner; scenario: Scenario }) {
  const { t, i18n } = useTranslation();
  const seconds = (value: number) => tenths(value, i18n.language);
  const status = useLive(runner, (s) => s.status);
  // A tenth at a time, so the line redraws ten times a second, not every frame
  const time = useLive(runner, (s) => seconds(s.frame?.seconds ?? 0));
  const slow = useLive(runner, (s) => s.status === 'running' && (s.frame?.pace ?? 1) < SLOW);
  const asleep = useLive(runner, (s) =>
    s.status === 'running' ? (s.frame?.asleep ?? null) : null,
  );
  // Whole percents and mA, so the line redraws when they change, not every frame
  const battery = useLive(runner, (s) => {
    const b = s.frame?.battery;
    if (!b) return null;
    const mA = Object.values(b.drawing).reduce((sum, value) => sum + value, 0);
    const whole = new Intl.NumberFormat(i18n.language, { maximumFractionDigits: mA < 1 ? 2 : 0 });
    return t('embeddedRun.battery', {
      percent: percentLeft(b.charge),
      mA: whole.format(s.status === 'running' ? mA : 0),
    });
  });
  // An empty battery ends the run before its time, which is not the run going by
  const emptied = useLive(runner, (s) => s.status === 'done' && s.frame?.battery?.charge === 0);
  const words: Record<LiveState['status'], string> = {
    idle: t('embeddedRun.status.idle'),
    building: t('embeddedRun.status.building'),
    running: t('embeddedRun.status.running', { time, total: seconds(scenario.seconds) }),
    paused: t('embeddedRun.status.paused'),
    done: emptied
      ? t('embeddedRun.status.batteryEmpty', { time })
      : t('embeddedRun.status.done', { total: seconds(scenario.seconds) }),
    stopped: t('embeddedRun.status.stopped', { time }),
    failed: t('embeddedRun.status.failed'),
    error: t('embeddedRun.status.error'),
  };
  return (
    <p
      data-run-status={status}
      className="m-0 flex flex-wrap items-baseline gap-x-2 text-[12px] text-[var(--text2)] tabular-nums"
    >
      <span className={emptied ? 'text-[var(--error)]' : undefined}>{words[status]}</span>
      {slow && <span className="text-[var(--text3)]">{t('embeddedRun.slow')}</span>}
      {battery && <span data-battery>{battery}</span>}
      {asleep && (
        <span data-asleep={asleep} className="text-[var(--text3)]">
          {t(ASLEEP[asleep])}
        </span>
      )}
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
