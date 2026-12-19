import { useState, useCallback, useRef, useEffect, useId } from 'react';
import i18next from 'i18next';
import type { RunLesson } from '@cyberstars/shared/lesson';
import { localizeRunOutput } from '../i18n/serverMessages';
import { setRunWait } from './useRunWait';
import { checkMaintenance } from './useMaintenance';

function wsUrl(): string {
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${location.host}/ws/run`;
}

const OUTPUT_DISPLAY_MAX = 256 * 1024;

type RunMessage =
  | { type: 'run'; code: string; language: string; lesson?: RunLesson }
  | { type: 'demo'; language: string; slug: string; lang: string };

function appendCapped(prev: string, chunk: string): string {
  const next = prev + chunk;
  if (next.length <= OUTPUT_DISPLAY_MAX) return next;
  const kept = next.slice(-OUTPUT_DISPLAY_MAX);
  const nlIdx = kept.indexOf('\n');
  const trimmed = nlIdx >= 0 ? kept.slice(nlIdx + 1) : kept;
  return `${i18next.t('code.outputTruncated')}\n${trimmed}`;
}

// Closes a run's socket once another run, Stop or the page has taken over: the
// server stops its program, and its own close and error, which come later,
// no longer touch the output or the state of the run that took its place
function drop(ws: WebSocket): void {
  ws.onopen = null;
  ws.onmessage = null;
  ws.onerror = null;
  ws.onclose = null;
  ws.close();
}

export function useCodeExecution(onExit?: (code: number | undefined) => void) {
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  // The student pressed End input (Ctrl+D): the program reads no more
  const [inputEnded, setInputEnded] = useState(false);
  // The program runs, compiled and reading its input (the server's `started`)
  const [started, setStarted] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const sendInputRef = useRef<((data: string) => void) | null>(null);
  const endInputRef = useRef<(() => void) | null>(null);
  const onExitRef = useRef(onExit);
  useEffect(() => {
    onExitRef.current = onExit;
  }, [onExit]);
  // This editor's entry in the notice about a run waiting for a sandbox
  const runner = useId();

  // Starts a run from what the server is sent: code to run, or a project's
  // demo, which the server runs from its own copy
  const start = useCallback(
    function start(message: RunMessage) {
      if (wsRef.current) {
        drop(wsRef.current);
        wsRef.current = null;
      }

      setIsRunning(true);
      setInputEnded(false);
      setStarted(false);
      setOutput('');
      setRunWait(runner, null);

      const ws = new WebSocket(wsUrl());
      wsRef.current = ws;
      // The server says when the run joins the line for a sandbox and when it
      // gets one; the run isn't sent again meanwhile
      let waiting = false;
      const stopWaiting = () => {
        if (!waiting) return;
        waiting = false;
        setRunWait(runner, null);
      };

      ws.onopen = () => {
        ws.send(JSON.stringify(message));
      };

      ws.onmessage = (event) => {
        const msg = JSON.parse(event.data as string) as {
          type: string;
          data?: string;
          code?: number;
        };
        if (msg.type === 'waiting') {
          waiting = true;
          setRunWait(runner, { kind: 'waiting' });
        } else if (msg.type === 'slot') {
          stopWaiting();
        } else if (msg.type === 'started') {
          setStarted(true);
        } else if (msg.type === 'busy') {
          waiting = false;
          setRunWait(runner, { kind: 'busy', retry: () => start(message) });
        } else if (msg.type === 'stdout') {
          setOutput((prev) => appendCapped(prev, msg.data ?? ''));
        } else if (msg.type === 'stderr') {
          // The server's own notes (a time limit, a refused run) come this way too
          setOutput((prev) => appendCapped(prev, localizeRunOutput(msg.data ?? '')));
        } else if (msg.type === 'exit') {
          setIsRunning(false);
          sendInputRef.current = null;
          drop(ws);
          wsRef.current = null;
          onExitRef.current?.(msg.code);
        }
      };

      ws.onerror = () => {
        stopWaiting();
        setOutput((prev) => `${prev}\n${i18next.t('code.connectionError')}\n`);
        setIsRunning(false);
        sendInputRef.current = null;
        void checkMaintenance();
      };

      ws.onclose = () => {
        stopWaiting();
        setIsRunning(false);
        sendInputRef.current = null;
        wsRef.current = null;
      };

      sendInputRef.current = (data: string) => {
        if (ws.readyState === WebSocket.OPEN) {
          setOutput((prev) => appendCapped(prev, data));
          ws.send(JSON.stringify({ type: 'stdin', data }));
        }
      };

      endInputRef.current = () => {
        if (ws.readyState !== WebSocket.OPEN) return;
        ws.send(JSON.stringify({ type: 'eof' }));
        sendInputRef.current = null;
        endInputRef.current = null;
        setInputEnded(true);
      };
    },
    [runner],
  );

  // `lesson`: the lesson the code belongs to, so a challenge with a hidden part
  // runs the student's function inside it.
  const execute = useCallback(
    (code: string, language: string, lesson?: RunLesson) =>
      start({ type: 'run', code, language, ...(lesson && { lesson }) }),
    [start],
  );

  // A code project's finished program, our solution, in `lang`, the language
  // the page shows the project in. Its code stays on the server.
  const runDemo = useCallback(
    (language: string, slug: string, lang: string) => start({ type: 'demo', language, slug, lang }),
    [start],
  );

  // Leaving the page mid-run ends the run: the server only stops the program,
  // and frees the container for the next run, once this socket closes.
  useEffect(
    () => () => {
      if (wsRef.current) drop(wsRef.current);
      setRunWait(runner, null);
    },
    [runner],
  );

  const sendInput = useCallback((data: string) => {
    sendInputRef.current?.(data);
  }, []);

  // End input, the student's Ctrl+D: the program's input closes, so one that
  // reads until the input runs out goes on with what it has
  const endInput = useCallback(() => {
    endInputRef.current?.();
  }, []);

  // The student's Ctrl+C: closing the socket makes the server kill the program
  // at once, as when the page is left mid-run, wherever it is (waiting for a
  // sandbox, compiling, waiting for input).
  const stop = useCallback(() => {
    const ws = wsRef.current;
    if (!ws) return;
    wsRef.current = null;
    drop(ws);
    sendInputRef.current = null;
    setRunWait(runner, null);
    setIsRunning(false);
    setOutput((prev) =>
      appendCapped(
        prev,
        `${prev && !prev.endsWith('\n') ? '\n' : ''}${i18next.t('code.stopped')}\n`,
      ),
    );
  }, [runner]);

  const clearOutput = useCallback(() => {
    setOutput('');
    if (wsRef.current) {
      drop(wsRef.current);
      wsRef.current = null;
    }
    sendInputRef.current = null;
  }, []);

  return {
    output,
    isRunning,
    inputEnded,
    started,
    execute,
    runDemo,
    stop,
    sendInput,
    endInput,
    clearOutput,
  };
}
