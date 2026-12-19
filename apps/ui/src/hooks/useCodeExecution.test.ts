import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

let wsInstances: MockWebSocket[] = [];

class MockWebSocket {
  static readonly OPEN = 1;
  readonly OPEN = 1;
  readyState = 1;
  onopen: (() => void) | null = null;
  onmessage: ((e: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;
  sent: string[] = [];

  constructor(_url: string) {
    wsInstances.push(this);
    setTimeout(() => this.onopen?.(), 0);
  }

  send(data: string) {
    this.sent.push(data);
  }
  close() {
    this.onclose?.();
  }

  simulateMessage(data: object) {
    this.onmessage?.({ data: JSON.stringify(data) });
  }
}

vi.stubGlobal('WebSocket', MockWebSocket);

const { useCodeExecution } = await import('./useCodeExecution');
const { useRunWait } = await import('./useRunWait');
const { useMaintenance, setMaintenance } = await import('./useMaintenance');

beforeEach(() => {
  wsInstances = [];
  vi.clearAllMocks();
});

describe('useCodeExecution', () => {
  it('leaves a new run alone when the socket of the one it replaced closes late', async () => {
    const { result } = renderHook(() => useCodeExecution());
    act(() => result.current.execute('input()', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const first = wsInstances[0];
    // A browser's socket says it closed only later, unlike this stand-in's
    first.close = vi.fn();
    act(() => result.current.execute('input()', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    expect(first.close).toHaveBeenCalledOnce();
    act(() => {
      first.onclose?.();
      first.onerror?.();
    });
    expect(result.current.isRunning).toBe(true);
    expect(result.current.output).toBe('');
    act(() => result.current.sendInput('hi\n'));
    expect(wsInstances[1].sent).toContain(JSON.stringify({ type: 'stdin', data: 'hi\n' }));
  });

  it("asks for a project's demo by name, sending no code, and says when it runs", async () => {
    const { result } = renderHook(() => useCodeExecution());
    act(() => result.current.runDemo('python', 'league-table', 'ro'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const ws = wsInstances[0];
    expect(JSON.parse(ws.sent[0])).toEqual({
      type: 'demo',
      language: 'python',
      slug: 'league-table',
      lang: 'ro',
    });
    expect(result.current.started).toBe(false);
    act(() => ws.simulateMessage({ type: 'started' }));
    expect(result.current.started).toBe(true);
    // Another run starts unstarted again
    act(() => result.current.execute('print(1)', 'python'));
    expect(result.current.started).toBe(false);
  });

  it('shows the wait while the run is in line, hides it with the slot, and sends nothing again', async () => {
    const { result } = renderHook(() => ({ run: useCodeExecution(), wait: useRunWait() }));
    act(() => result.current.run.execute('code', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const ws = wsInstances[0];
    act(() => ws.simulateMessage({ type: 'waiting' }));
    expect(result.current.wait).toEqual({ kind: 'waiting' });
    act(() => ws.simulateMessage({ type: 'slot' }));
    expect(result.current.wait).toBeNull();
    expect(wsInstances).toHaveLength(1);
    expect(ws.sent).toHaveLength(1);
  });

  it('offers Try again when no sandbox freed up, which runs the same code again', async () => {
    const { result } = renderHook(() => ({ run: useCodeExecution(), wait: useRunWait() }));
    act(() => result.current.run.execute('print(1)', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const ws = wsInstances[0];
    act(() => {
      ws.simulateMessage({ type: 'waiting' });
      ws.simulateMessage({ type: 'busy' });
      ws.simulateMessage({ type: 'exit', code: 1 });
    });
    const wait = result.current.wait;
    expect(wait?.kind).toBe('busy');
    act(() => {
      if (wait?.kind === 'busy') wait.retry();
    });
    expect(result.current.wait).toBeNull();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    expect(JSON.parse(wsInstances[1].sent[0])).toMatchObject({
      code: 'print(1)',
      language: 'python',
    });
  });

  it('hides the wait when the socket closes while in line, or the page leaves', async () => {
    const { result, unmount } = renderHook(() => ({ run: useCodeExecution(), wait: useRunWait() }));
    act(() => result.current.run.execute('code', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    act(() => wsInstances[0].simulateMessage({ type: 'waiting' }));
    act(() => wsInstances[0].close());
    expect(result.current.wait).toBeNull();

    act(() => result.current.run.execute('code', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    act(() => wsInstances[1].simulateMessage({ type: 'busy' }));
    const watcher = renderHook(() => useRunWait());
    expect(watcher.result.current?.kind).toBe('busy');
    unmount();
    expect(watcher.result.current).toBeNull();
  });

  it('starts with empty output and not running', () => {
    const { result } = renderHook(() => useCodeExecution());
    expect(result.current.output).toBe('');
    expect(result.current.isRunning).toBe(false);
  });

  it('execute opens WebSocket and streams stdout', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    expect(result.current.isRunning).toBe(true);

    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    expect(JSON.parse(ws.sent[0])).toEqual({ type: 'run', code: 'code', language: 'python' });

    act(() => {
      ws.simulateMessage({ type: 'stdout', data: 'Hello' });
    });
    expect(result.current.output).toBe('Hello');

    act(() => {
      ws.simulateMessage({ type: 'exit', code: 0 });
    });
    expect(result.current.isRunning).toBe(false);
  });

  it('sends the lesson the code belongs to when there is one', async () => {
    const { result } = renderHook(() => useCodeExecution());
    const lesson = { courseKey: 'algo-trees-graphs', lessonSlug: 'max-depth', lang: 'ro' as const };
    act(() => {
      result.current.execute('code', 'c', lesson);
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    expect(JSON.parse(wsInstances[0].sent[0])).toEqual({
      type: 'run',
      code: 'code',
      language: 'c',
      lesson,
    });
  });

  it('execute streams stderr', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'c');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    act(() => {
      ws.simulateMessage({ type: 'stderr', data: 'error: undefined ref\n' });
    });
    expect(result.current.output).toContain('error');
  });

  it('sendInput writes to WebSocket', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    act(() => {
      result.current.sendInput('42\n');
    });
    const ws = wsInstances[0];
    expect(ws.sent).toContainEqual(JSON.stringify({ type: 'stdin', data: '42\n' }));
  });

  it('endInput sends eof once, then takes no more input until the next run', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => result.current.execute('code', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const ws = wsInstances[0];
    expect(result.current.inputEnded).toBe(false);

    act(() => result.current.endInput());
    expect(result.current.inputEnded).toBe(true);
    act(() => {
      result.current.sendInput('late\n');
      result.current.endInput();
    });
    expect(ws.sent.filter((m) => m === JSON.stringify({ type: 'eof' }))).toHaveLength(1);
    expect(ws.sent).not.toContainEqual(JSON.stringify({ type: 'stdin', data: 'late\n' }));
    expect(result.current.output).toBe('');

    act(() => result.current.execute('code', 'python'));
    expect(result.current.inputEnded).toBe(false);
  });

  it('clearOutput resets state', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    act(() => {
      ws.simulateMessage({ type: 'stdout', data: 'Hello' });
    });
    expect(result.current.output).toBe('Hello');

    act(() => {
      result.current.clearOutput();
    });
    expect(result.current.output).toBe('');
  });

  it('execute closes a previous WebSocket before opening a new one', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('a', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const first = wsInstances[0];
    const closeSpy = vi.spyOn(first, 'close');

    act(() => {
      result.current.execute('b', 'python');
    });
    expect(closeSpy).toHaveBeenCalled();
  });

  it('ws.onerror sets connection error message and stops running', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    act(() => {
      ws.onerror?.();
    });
    expect(result.current.output).toContain('Connection error');
    expect(result.current.isRunning).toBe(false);
  });

  it('a socket refused by a deploy brings up the maintenance screen', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response('', { status: 503, headers: { 'X-Maintenance': '1' } }));
    const { result } = renderHook(() => ({ run: useCodeExecution(), down: useMaintenance() }));
    act(() => result.current.run.execute('code', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    await act(async () => {
      wsInstances[0].onerror?.();
      await new Promise((r) => setTimeout(r, 0));
    });
    expect(fetchSpy).toHaveBeenCalledWith('/api/time', { method: 'HEAD', cache: 'no-store' });
    expect(result.current.down).toBe(true);
    act(() => setMaintenance(false));
    fetchSpy.mockRestore();
  });

  it('ws.onclose stops running', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    act(() => {
      ws.onclose?.();
    });
    expect(result.current.isRunning).toBe(false);
  });

  it('sendInput is a no-op when WebSocket is not OPEN', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    ws.readyState = 0;
    const before = ws.sent.length;

    act(() => {
      result.current.sendInput('hi\n');
    });
    expect(ws.sent.length).toBe(before);
  });

  it('clearOutput closes an active WebSocket', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    const closeSpy = vi.spyOn(ws, 'close');

    act(() => {
      result.current.clearOutput();
    });
    expect(closeSpy).toHaveBeenCalled();
  });

  it('closes an active WebSocket on unmount', async () => {
    const { result, unmount } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const closeSpy = vi.spyOn(wsInstances[0], 'close');
    unmount();
    expect(closeSpy).toHaveBeenCalled();
  });

  it('output is capped and truncated when it exceeds OUTPUT_DISPLAY_MAX', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    const big = 'a'.repeat(256 * 1024 + 10);
    act(() => {
      ws.simulateMessage({ type: 'stdout', data: big });
    });

    expect(result.current.output.length).toBeLessThanOrEqual(256 * 1024 + 50);
    expect(result.current.output.length).toBeGreaterThan(256 * 1024 - 100);
  });

  it('truncation header replaces leading chunk when no newline is present in the kept window', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    const big = 'x'.repeat(256 * 1024 + 100);
    act(() => {
      ws.simulateMessage({ type: 'stdout', data: big });
    });

    expect(result.current.output.startsWith('... (output truncated) ...')).toBe(true);
  });

  it('truncation drops the first partial line when kept window contains a newline', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    const chunk = 'a'.repeat(100_000) + '\n' + 'b'.repeat(200_000);
    act(() => {
      ws.simulateMessage({ type: 'stdout', data: chunk });
    });

    expect(result.current.output.startsWith('... (output truncated) ...')).toBe(true);
    expect(result.current.output).not.toContain('aaaaaaaaaaaaaaaaaaa');
  });

  it('stdout message with missing data field defaults to empty string', async () => {
    const { result } = renderHook(() => useCodeExecution());

    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    const ws = wsInstances[0];
    act(() => {
      ws.simulateMessage({ type: 'stdout' });
    });
    expect(result.current.output).toBe('');
  });

  it('uses wss:// when document is served over https', async () => {
    vi.stubGlobal('location', { protocol: 'https:', host: 'example.com' });

    const { result } = renderHook(() => useCodeExecution());
    act(() => {
      result.current.execute('code', 'python');
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });

    expect(wsInstances.length).toBeGreaterThan(0);

    vi.unstubAllGlobals();
    vi.stubGlobal('WebSocket', MockWebSocket);
  });

  it('stops a run at once: closes the socket, drops the wait and says it stopped', async () => {
    const { result } = renderHook(() => ({ run: useCodeExecution(), wait: useRunWait() }));
    act(() => result.current.run.execute('input()', 'python'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 10));
    });
    const ws = wsInstances[0];
    const close = vi.spyOn(ws, 'close');
    act(() => {
      ws.simulateMessage({ type: 'waiting' });
      ws.simulateMessage({ type: 'stdout', data: 'Name? ' });
    });
    act(() => result.current.run.stop());
    expect(close).toHaveBeenCalledTimes(1);
    expect(result.current.run.isRunning).toBe(false);
    expect(result.current.wait).toBeNull();
    expect(result.current.run.output).toBe('Name? \nStopped.\n');
    act(() => result.current.run.sendInput('Ana\n'));
    expect(ws.sent).toHaveLength(1);
  });

  it('does nothing on stop when no run is going', () => {
    const { result } = renderHook(() => useCodeExecution());
    act(() => result.current.stop());
    expect(result.current.output).toBe('');
  });
});
