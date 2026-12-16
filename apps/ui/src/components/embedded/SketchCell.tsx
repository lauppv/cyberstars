import { useEffect, useState } from 'react';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { useGuestSignupPrompt } from '../../context/GuestSignupPromptContext';
import { CodeEditor } from '../code/CodeEditor';
import { RunButton } from '../code/RunButton';
import { EmbeddedOutput } from './EmbeddedOutput';
import { LiveBoard } from './LiveBoard';
import { RoverMap } from './RoverMap';
import { RunLine } from './RunLine';
import { useLive, useLiveRunner } from './useLiveRun';

// An example in an embedded lesson's text that runs where it stands
// (```cpp run, parseSketchRun.ts): the sketch, to change and run again, and
// once it has run the board with the parts the example wires, the map when it
// drives, and what it prints. It has a run of its own, apart from the
// lesson's, and no tests: it is there to try things on.
export function SketchCell({ source, scenario }: { source: string; scenario: Scenario }) {
  const [code, setCode] = useState(source);
  const runner = useLiveRunner();
  const status = useLive(runner, (s) => s.status);
  const frame = useLive(runner, (s) => s.frame);
  const path = useLive(runner, (s) => s.path);
  const { notifyRunComplete } = useGuestSignupPrompt();
  const going = status === 'building' || status === 'running' || status === 'paused';

  // A guest's run counts once it plays, as the lesson's own does
  useEffect(() => {
    if (status === 'running') notifyRunComplete(0);
  }, [status, notifyRunComplete]);

  const prints = /\bSerial\b/.test(code);
  const broken = status === 'failed' || status === 'error';

  return (
    <div data-sketch-cell className="lesson-embed my-4 panel rounded p-3">
      <CodeEditor value={code} onChange={setCode} language="cpp" minHeight="60px" />
      <RunButton
        onClick={() => void runner.run(code, scenario)}
        isRunning={going}
        onStop={() => runner.stop()}
        className="mt-2"
      />
      {status !== 'idle' && (
        <div className="mt-3 flex flex-col gap-3">
          {!broken && (
            <>
              <RunLine runner={runner} scenario={scenario} />
              {scenario.devices.length > 0 && (
                <LiveBoard
                  devices={scenario.devices}
                  frame={frame}
                  onPress={status === 'running' ? (down) => runner.press(down) : undefined}
                />
              )}
              {scenario.devices.includes('motors') && (
                <RoverMap scenario={scenario} frame={frame} path={path} />
              )}
            </>
          )}
          {(prints || broken) && (
            <div className="flex flex-col max-h-60">
              <EmbeddedOutput runner={runner} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
