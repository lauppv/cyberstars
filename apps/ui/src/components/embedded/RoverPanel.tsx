import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import type { LiveRunner } from './liveRun';
import { LiveBoard } from './LiveBoard';
import { RoverView } from './RoverView';
import { RunLine } from './RunLine';
import { ScopePanel } from './ScopePanel';
import { useLive } from './useLiveRun';

// The Rover side of an embedded lesson (#753): the rover in 3D (#754) on
// every lesson, so the course is about Dusty from its first lamp (with no
// motors wired it stands still, its lamp, button and sensors drawn as the
// world wires them), or the map from above where 3D can't start, with where
// the run stands written over its corner; under it the board as the sketch
// drives it, and the scope when the world names one (#755).

export function RoverPanel({ runner, scenario }: { runner: LiveRunner; scenario: Scenario }) {
  const frame = useLive(runner, (s) => s.frame);
  const running = useLive(runner, (s) => s.status === 'running');
  return (
    <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 flex flex-col gap-4">
      <RoverView
        runner={runner}
        scenario={scenario}
        hud={<RunLine runner={runner} scenario={scenario} />}
      />
      <LiveBoard
        devices={scenario.devices}
        frame={frame}
        onPress={running ? (down) => runner.press(down) : undefined}
      />
      {scenario.scope && (
        // Another lesson's scope starts on its own width, not the one picked here
        <ScopePanel key={JSON.stringify(scenario.scope)} runner={runner} setup={scenario.scope} />
      )}
    </div>
  );
}
