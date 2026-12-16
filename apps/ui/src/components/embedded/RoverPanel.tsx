import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import type { LiveRunner } from './liveRun';
import { LiveBoard } from './LiveBoard';
import { RoverView } from './RoverView';
import { RunLine } from './RunLine';
import { ScopePanel } from './ScopePanel';
import { useLive } from './useLiveRun';

// The Rover side of an embedded lesson (#753): where the run stands, the
// board as the sketch drives it and, once the lesson's world wires the
// motors, the rover in 3D (#754), or the map from above where 3D can't start;
// under the board, the scope when the world names one (#755).
// A lesson with only an LED shows only the board, so nothing distracts from it.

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
