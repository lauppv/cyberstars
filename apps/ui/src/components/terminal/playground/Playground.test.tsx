import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const h = vi.hoisted(() => ({
  create: vi.fn(),
  destroy: vi.fn(),
}));
vi.mock('../../../services/terminalService', () => ({
  createPlaygroundSession: h.create,
  createTerminalSession: vi.fn(),
  createProjectTerminalSession: vi.fn(),
  execTerminalCommand: vi.fn(),
  destroyTerminalSession: h.destroy,
  readTerminalFile: vi.fn(),
  saveTerminalFile: vi.fn(),
  touchTerminalSession: vi.fn(),
}));

import { Playground } from './Playground';
import { PlaygroundLesson } from './PlaygroundLesson';

const lesson = { courseKey: 'git', lessonSlug: 'git-status' };

beforeEach(() => {
  vi.clearAllMocks();
  h.create.mockImplementation(async () => ({
    sessionId: `s-${h.create.mock.calls.length}`,
    cwd: '/home/student/notes',
  }));
  h.destroy.mockResolvedValue(undefined);
});

function onLesson(children: React.ReactNode) {
  return <PlaygroundLesson.Provider value={lesson}>{children}</PlaygroundLesson.Provider>;
}

describe('Playground', () => {
  it('speaks of a repository in Git and of a folder elsewhere', () => {
    const { unmount } = render(onLesson(<Playground name="clean" />));
    expect(screen.getByText(/A small repository of its own/)).toBeTruthy();
    unmount();

    render(
      <PlaygroundLesson.Provider value={{ courseKey: 'linux', lessonSlug: 'ls' }}>
        <Playground name="list" />
      </PlaygroundLesson.Provider>,
    );
    expect(screen.getByText(/A small folder of its own/)).toBeTruthy();
  });

  it('starts no sandbox until the student asks', async () => {
    render(onLesson(<Playground name="clean" />));
    expect(h.create).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Start the playground' }));
    await waitFor(() => expect(h.create).toHaveBeenCalledWith('git', 'git-status', 'clean'));
    expect(await screen.findByText('student@sandbox:~/notes$')).toBeTruthy();
  });

  it('closes its sandbox when closed', async () => {
    render(onLesson(<Playground name="clean" />));
    fireEvent.click(screen.getByRole('button', { name: 'Start the playground' }));
    await screen.findByText('student@sandbox:~/notes$');

    fireEvent.click(screen.getByRole('button', { name: 'Close the playground' }));
    await waitFor(() => expect(h.destroy).toHaveBeenCalledWith('s-1'));
    expect(screen.getByRole('button', { name: 'Start the playground' })).toBeTruthy();
  });

  it('closes the one running before when another starts', async () => {
    render(
      onLesson(
        <>
          <Playground name="clean" />
          <Playground name="changed" />
        </>,
      ),
    );
    const [first, second] = screen.getAllByRole('button', { name: 'Start the playground' });
    fireEvent.click(first);
    await screen.findByText('student@sandbox:~/notes$');
    fireEvent.click(second);

    await waitFor(() => expect(h.destroy).toHaveBeenCalledWith('s-1'));
    expect(h.create).toHaveBeenLastCalledWith('git', 'git-status', 'changed');
    expect(screen.getAllByRole('button', { name: 'Start the playground' })).toHaveLength(1);
  });

  it('only says where it works outside a lesson page', () => {
    render(<Playground name="clean" />);
    expect(screen.getByText('This playground works on the lesson page.')).toBeTruthy();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
