import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';

// The run as the hook reports it, changed by a test and drawn again with `rerender`
const run = vi.hoisted(() => ({
  output: '',
  isRunning: false,
  inputEnded: false,
  runDemo: vi.fn(),
  sendInput: vi.fn(),
  endInput: vi.fn(),
}));
vi.mock('../../hooks/useCodeExecution', () => ({ useCodeExecution: () => ({ ...run }) }));
vi.mock('../../services/projectsService', () => ({
  getDemoInput: vi.fn(),
  getDemoGuide: vi.fn(),
}));

const projectsService = await import('../../services/projectsService');
const { ProjectDemo } = await import('./ProjectDemo');

const onClose = vi.fn();
const demo = () => (
  <ProjectDemo language="python" slug="league-table" lang="ro" onClose={onClose} />
);

// Lets the example's input arrive
const settle = () => act(async () => {});
const paste = () => screen.getByRole('button', { name: 'Paste the example' });

beforeEach(() => {
  vi.clearAllMocks();
  Object.assign(run, { output: '', isRunning: true, inputEnded: false });
  vi.mocked(projectsService.getDemoInput).mockResolvedValue({ input: 'Lions 2-1 Tigers\n\nEnd' });
  vi.mocked(projectsService.getDemoGuide).mockResolvedValue(
    '**Paste the example**: a season.\n\n**Your own:** type `Lions 2-1 Tigers`.\n',
  );
});

describe('ProjectDemo', () => {
  it('starts the finished program as it opens, asked for by name, for the student to type into', () => {
    render(demo());
    expect(run.runDemo).toHaveBeenCalledWith('python', 'league-table', 'ro');
    expect(screen.getByRole('dialog', { name: "What you'll build" })).toBeInTheDocument();
    expect(screen.getByTestId('stdin-input')).toBeInTheDocument();
    expect(screen.getByTestId('end-input')).toBeInTheDocument();
    expect(projectsService.getDemoInput).not.toHaveBeenCalled();
  });

  it("shows the project's guide, in the language asked, its input as code", async () => {
    render(demo());
    await settle();
    expect(projectsService.getDemoGuide).toHaveBeenCalledWith('python', 'league-table', 'ro');
    const guide = screen.getByTestId('demo-guide');
    expect(guide).toHaveTextContent('Paste the example: a season.');
    expect(guide.querySelector('code')).toHaveTextContent('Lions 2-1 Tigers');
  });

  it("leaves the guide out when it can't load, and the program still runs", async () => {
    vi.mocked(projectsService.getDemoGuide).mockRejectedValueOnce(new Error('down'));
    render(demo());
    await settle();
    expect(screen.queryByTestId('demo-guide')).toBeNull();
    expect(screen.getByTestId('stdin-input')).toBeInTheDocument();
  });

  it('pastes the example at once, as a paste would, and leaves End input to the student', async () => {
    render(demo());
    fireEvent.click(paste());
    await settle();
    expect(projectsService.getDemoInput).toHaveBeenCalledWith('python', 'league-table', 'ro');
    expect(run.sendInput).toHaveBeenCalledOnce();
    expect(run.sendInput).toHaveBeenCalledWith('Lions 2-1 Tigers\n\nEnd\n');
    expect(run.endInput).not.toHaveBeenCalled();
  });

  it('asks for the example once, however often it is pasted', async () => {
    render(demo());
    fireEvent.click(paste());
    await settle();
    fireEvent.click(paste());
    await settle();
    expect(projectsService.getDemoInput).toHaveBeenCalledOnce();
    expect(run.sendInput).toHaveBeenCalledTimes(2);
  });

  it('offers no paste once the program takes no more input', () => {
    run.inputEnded = true;
    const view = render(demo());
    expect(paste()).toBeDisabled();
    Object.assign(run, { inputEnded: false, isRunning: false });
    view.rerender(demo());
    expect(paste()).toBeDisabled();
  });

  it("says when the example couldn't load, and asks again on the next paste", async () => {
    vi.mocked(projectsService.getDemoInput).mockRejectedValueOnce(new Error('down'));
    render(demo());
    fireEvent.click(paste());
    await settle();
    expect(screen.getByRole('alert')).toHaveTextContent("The example couldn't load");
    expect(run.sendInput).not.toHaveBeenCalled();
    fireEvent.click(paste());
    await settle();
    expect(screen.queryByRole('alert')).toBeNull();
    expect(run.sendInput).toHaveBeenCalledOnce();
  });

  it('starts the program over', () => {
    render(demo());
    fireEvent.click(screen.getByRole('button', { name: 'Start over' }));
    expect(run.runDemo).toHaveBeenCalledTimes(2);
  });

  it('closes on its X, on Escape and on a click beside it', () => {
    const view = render(demo());
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    fireEvent.keyDown(document, { key: 'Escape' });
    fireEvent.mouseDown(view.container.firstChild as Element);
    expect(onClose).toHaveBeenCalledTimes(3);
    // A click inside keeps it open
    fireEvent.mouseDown(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledTimes(3);
  });
});
