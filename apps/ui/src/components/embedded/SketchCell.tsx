import { useEffect, useState } from 'react';
import type { Scenario } from '@cyberstars/embedded-sim/scenario';
import { useGuestSignupPrompt } from '../../context/GuestSignupPromptContext';
import { CodeEditor } from '../code/CodeEditor';
import { RunButton } from '../code/RunButton';
import { CodeZoom } from '../code/CodeZoom';
import { CODE_FONT_DEFAULT } from '../code/codeZoom';
import { EmbeddedOutput } from './EmbeddedOutput';
import { LiveBoard } from './LiveBoard';
import type { LiveRunner } from './liveRun';
import { RoverMap } from './RoverMap';
import { RunLine } from './RunLine';
import { useLive, useLiveRunner } from './useLiveRun';

/** Whether the sketch talks over Serial, its comments left out */
function usesSerial(code: string): boolean {
  return /\bSerial\b/.test(code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''));
}

// An example in an embedded lesson's text that runs where it stands
// (```cpp run, parseSketchRun.ts): the sketch, to change and run again, and
// once it has run the board with the parts the example wires, the map when it
// drives, and what it prints. It has a run of its own, apart from the
// lesson's, and no tests: it is there to try things on.
export function SketchCell({ source, scenario }: { source: string; scenario: Scenario }) {
  const [code, setCode] = useState(source);
  // What the last run plays: the code can change while its output is read
  const [played, setPlayed] = useState(source);
  const runner = useLiveRunner();
  const status = useLive(runner, (s) => s.status);
  const { notifyRunComplete } = useGuestSignupPrompt();
  const going = status === 'building' || status === 'running' || status === 'paused';

  // A guest's run counts once it plays, as the lesson's own does
  useEffect(() => {
    if (status === 'running') notifyRunComplete(0);
  }, [status, notifyRunComplete]);

  const prints = usesSerial(played);
  // A size of its own, as every code cell has
  const [fontSize, setFontSize] = useState(CODE_FONT_DEFAULT);
  const broken = status === 'failed' || status === 'error';

  return (
    <div data-sketch-cell className="lesson-embed my-4 panel rounded p-3">
      <CodeEditor
        value={code}
        onChange={setCode}
        language="cpp"
        minHeight="60px"
        fontSize={`${fontSize}px`}
      />
      <div className="mt-2 flex items-center justify-between gap-2">
        <RunButton
          onClick={() => {
            setPlayed(code);
            void runner.run(code, scenario);
          }}
          isRunning={going}
          onStop={() => runner.stop()}
        />
        <CodeZoom size={fontSize} onSize={setFontSize} />
      </div>
      {status !== 'idle' && (
        <div className="mt-3 flex flex-col gap-3">
          {!broken && (
            <>
              <RunLine runner={runner} scenario={scenario} />
              <CellBoard runner={runner} scenario={scenario} />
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

// The board and the map read the run's frames themselves, so a frame redraws
// them and not the editor, which takes its whole setup again at every render
function CellBoard({ runner, scenario }: { runner: LiveRunner; scenario: Scenario }) {
  const frame = useLive(runner, (s) => s.frame);
  const path = useLive(runner, (s) => s.path);
  const running = useLive(runner, (s) => s.status === 'running');
  return (
    <>
      {scenario.devices.length > 0 && (
        <LiveBoard
          devices={scenario.devices}
          frame={frame}
          onPress={running ? (down) => runner.press(down) : undefined}
        />
      )}
      {scenario.devices.includes('motors') && (
        <RoverMap scenario={scenario} frame={frame} path={path} />
      )}
    </>
  );
}
