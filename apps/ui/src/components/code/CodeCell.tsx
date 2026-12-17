import { useContext, useRef, useState } from 'react';
import { CodeEditor } from './CodeEditor';
import { RunButton } from './RunButton';
import { CodeOutput } from './CodeOutput';
import { useCodeExecution } from '../../hooks/useCodeExecution';
import { useGuestSignupPrompt } from '../../context/GuestSignupPromptContext';
import { RunLessonContext } from './runLesson';
import { EndInputContext } from './endInput';
import { useRoomBelow } from '../../hooks/useRoomBelow';

interface CodeCellProps {
  initialCode: string;
  language: string;
  /** Hears the code each time the student changes it */
  onChange?: (code: string) => void;
}

// The output starts this tall, then grows with what the program prints down to
// a few pixels above the bottom of what can be seen, and scrolls past that.
const OUTPUT_HEIGHT = 120;
// The gap kept below it, plus its 8px margin and borders.
const OUTPUT_GAP = 22;

const LANG_MAP: Record<string, string> = {
  py: 'python',
  python: 'python',
  c: 'c',
  java: 'java',
};

export function CodeCell({ initialCode, language, onChange }: CodeCellProps) {
  const lang = LANG_MAP[language.toLowerCase()] || language.toLowerCase();
  const [code, setCode] = useState(initialCode);
  const { notifyRunComplete } = useGuestSignupPrompt();
  const { output, isRunning, inputEnded, execute, stop, sendInput, endInput } =
    useCodeExecution(notifyRunComplete);
  const runLesson = useContext(RunLessonContext);
  const hasEndInput = useContext(EndInputContext);
  const outputTop = useRef<HTMLDivElement>(null);
  const room = useRoomBelow(outputTop, OUTPUT_GAP, [output]);

  return (
    <div className="my-4 panel rounded p-3">
      <CodeEditor
        value={code}
        onChange={(next) => {
          setCode(next);
          onChange?.(next);
        }}
        language={lang}
        minHeight="60px"
      />
      <RunButton
        onClick={() => execute(code, lang, runLesson ?? undefined)}
        isRunning={isRunning}
        onStop={stop}
        className="mt-2"
      />
      <div ref={outputTop} />
      {(output || isRunning) && (
        <div className="mt-2">
          <CodeOutput
            output={output}
            height={`${OUTPUT_HEIGHT}px`}
            growTo={room === null ? undefined : Math.max(OUTPUT_HEIGHT, room)}
            isRunning={isRunning}
            onInput={sendInput}
            onEndInput={hasEndInput ? endInput : undefined}
            inputEnded={inputEnded}
          />
        </div>
      )}
    </div>
  );
}
