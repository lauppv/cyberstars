import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';

// The run as the hook reports it, changed by a test and drawn again with `rerender`
const run = vi.hoisted(() => ({
  output: '',
  isRunning: false,
  started: false,
  inputEnded: false,
  runDemo: vi.fn(),
  stop: vi.fn(),
  sendInput: vi.fn(),
  endInput: vi.fn(),
}));
vi.mock('../../hooks/useCodeExecution', () => ({ useCodeExecution: () => ({ ...run }) }));
vi.mock('../../services/projectsService', () => ({ getDemoInput: vi.fn() }));

const projectsService = await import('../../services/projectsService');
const { ProjectDemo } = await import('./ProjectDemo');
const { demoLines, TYPE_PAUSE_MS, FIRST_PAUSE_MS } = await import('./demoTyping');

const onClose = vi.fn();
const demo = () => (
  <ProjectDemo language="python" slug="league-table" lang="ro" onClose={onClose} />
);

// Lets the example's input arrive
const settle = () => act(async () => {});

beforeEach(() => {
  vi.clearAllMocks();
  Object.assign(run, { output: '', isRunning: false, started: false, inputEnded: false });
  vi.mocked(projectsService.getDemoInput).mockResolvedValue({ input: 'Lions 2-1 Tigers\n\nEnd\n' });
});

afterEach(() => vi.useRealTimers());

describe('demoLines', () => {
  it('keeps every line, empty ones too, and starts none after the last line break', () => {
    expect(demoLines('a\n\nb\n')).toEqual(['a', '', 'b']);
    expect(demoLines('a\r\nb')).toEqual(['a', 'b']);
  });
});

describe('ProjectDemo', () => {
  it('opens playing the example: the finished program, asked for by name', async () => {
    render(demo());
    await settle();
    expect(projectsService.getDemoInput).toHaveBeenCalledWith('python', 'league-table', 'ro');
    expect(run.runDemo).toHaveBeenCalledWith('python', 'league-table', 'ro');
    expect(screen.getByRole('dialog', { name: "What you'll build" })).toBeInTheDocument();
  });

  it('types the example a line at a time once the program goes quiet, then ends the input', async () => {
    vi.useFakeTimers();
    const view = render(demo());
    await settle();
    // Nothing is typed before the program runs
    act(() => vi.advanceTimersByTime(FIRST_PAUSE_MS * 2));
    expect(run.sendInput).not.toHaveBeenCalled();

    Object.assign(run, { isRunning: true, started: true });
    view.rerender(demo());
    // Nothing printed yet: it waits longer for the first line
    act(() => vi.advanceTimersByTime(FIRST_PAUSE_MS - 1));
    expect(run.sendInput).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(run.sendInput).toHaveBeenLastCalledWith('Lions 2-1 Tigers\n');

    // Each line shows in the output, which waits for the next
    run.output = 'Lions 2-1 Tigers\n';
    view.rerender(demo());
    act(() => vi.advanceTimersByTime(TYPE_PAUSE_MS));
    expect(run.sendInput).toHaveBeenLastCalledWith('\n');
    run.output += '\n';
    view.rerender(demo());
    act(() => vi.advanceTimersByTime(TYPE_PAUSE_MS));
    expect(run.sendInput).toHaveBeenLastCalledWith('End\n');
    run.output += 'End\n';
    view.rerender(demo());
    act(() => vi.advanceTimersByTime(TYPE_PAUSE_MS));
    expect(run.endInput).toHaveBeenCalledOnce();
    expect(run.sendInput).toHaveBeenCalledTimes(3);
  });

  it("takes none of the student's typing while it types", async () => {
    run.isRunning = true;
    run.started = true;
    render(demo());
    await settle();
    expect(screen.queryByTestId('end-input')).toBeNull();
  });

  it('runs it again for the student to type into, and types nothing itself', async () => {
    vi.useFakeTimers();
    const view = render(demo());
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'Try it yourself' }));
    expect(run.runDemo).toHaveBeenCalledTimes(2);
    Object.assign(run, { isRunning: true, started: true });
    view.rerender(demo());
    act(() => vi.advanceTimersByTime(FIRST_PAUSE_MS * 2));
    expect(run.sendInput).not.toHaveBeenCalled();
    expect(screen.getByText(/Your turn/)).toBeInTheDocument();
    expect(screen.getByTestId('end-input')).toBeInTheDocument();
  });

  it('plays the example again without asking for its input twice', async () => {
    render(demo());
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'Play the example' }));
    await settle();
    expect(run.runDemo).toHaveBeenCalledTimes(2);
    expect(projectsService.getDemoInput).toHaveBeenCalledOnce();
  });

  it("says when the example couldn't load, and asks again on Play the example", async () => {
    vi.mocked(projectsService.getDemoInput).mockRejectedValueOnce(new Error('down'));
    render(demo());
    await settle();
    expect(screen.getByRole('alert')).toHaveTextContent("The example couldn't load");
    expect(run.runDemo).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Play the example' }));
    await settle();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(run.runDemo).toHaveBeenCalledOnce();
  });

  it('stops the program and its typing', async () => {
    vi.useFakeTimers();
    Object.assign(run, { isRunning: true, started: true });
    render(demo());
    await settle();
    fireEvent.click(screen.getByRole('button', { name: /Stop/ }));
    expect(run.stop).toHaveBeenCalledOnce();
    act(() => vi.advanceTimersByTime(FIRST_PAUSE_MS * 2));
    expect(run.sendInput).not.toHaveBeenCalled();
  });

  it('closes on its X, on Escape and on a click beside it', async () => {
    const view = render(demo());
    await settle();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.mouseDown(view.container.firstChild as Element);
    expect(onClose).toHaveBeenCalledTimes(3);
    // A click inside keeps it open
    fireEvent.mouseDown(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledTimes(3);
  });
});
