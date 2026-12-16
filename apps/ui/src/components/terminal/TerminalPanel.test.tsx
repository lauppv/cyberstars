import { describe, it, expect, vi, beforeAll, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import type { GitRepo, TerminalFilesView } from '@cyberstars/shared/terminal';
import { TerminalPanel } from './TerminalPanel';
import type { TerminalLine } from '../../hooks/useTerminalSession';

beforeAll(() => {
  // jsdom has no layout, so focusing and scrolling the terminal is a no-op
  Element.prototype.scrollTo = vi.fn();
});

function renderPanel(onAskTutor?: () => void) {
  render(
    <TerminalPanel
      lines={[]}
      cwd="/home/student"
      isReady
      isExecuting={false}
      onExecute={vi.fn()}
      onReset={vi.fn()}
      onAskTutor={onAskTutor}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
}

describe('TerminalPanel menu', () => {
  it('opens the tutor from the menu and closes it', () => {
    const onAskTutor = vi.fn();
    renderPanel(onAskTutor);

    fireEvent.click(screen.getByRole('menuitem', { name: 'Ask the tutor' }));

    expect(onAskTutor).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('leaves the tutor out when it cannot be opened', () => {
    renderPanel();

    expect(screen.queryByRole('menuitem', { name: 'Ask the tutor' })).not.toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Reset' })).toBeInTheDocument();
  });
});

describe('TerminalPanel prompt', () => {
  const ran: TerminalLine[] = [{ type: 'input', text: 'ls', prompt: 'student@sandbox:~$' }];
  const panel = (isExecuting: boolean, lines = ran) => (
    <TerminalPanel
      lines={lines}
      cwd="/home/student"
      isReady
      isExecuting={isExecuting}
      onExecute={vi.fn()}
      onReset={vi.fn()}
    />
  );

  it('shows the next prompt only after the command answered, under its output', () => {
    const { rerender } = render(panel(true));
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'The command is running' })).toBeInTheDocument();

    rerender(panel(false, [...ran, { type: 'output', text: 'notes.txt' }]));
    const output = screen.getByText('notes.txt');
    const input = screen.getByRole('textbox');
    expect(output.compareDocumentPosition(input) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(input).toHaveFocus();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('keeps text selected with the mouse, so it can be copied', () => {
    render(panel(false, [...ran, { type: 'output', text: 'notes.txt' }]));
    const output = screen.getByText('notes.txt');
    const input = screen.getByRole('textbox');
    input.blur();

    window.getSelection()!.selectAllChildren(output);
    fireEvent.click(output);

    expect(input).not.toHaveFocus();
    expect(window.getSelection()!.toString()).toBe('notes.txt');
  });

  it('puts a plain click on the prompt', () => {
    render(panel(false, [...ran, { type: 'output', text: 'notes.txt' }]));
    const input = screen.getByRole('textbox');
    input.blur();

    window.getSelection()!.removeAllRanges();
    fireEvent.click(screen.getByText('notes.txt'));

    expect(input).toHaveFocus();
  });
});

describe('TerminalPanel file panel', () => {
  const panel = (files?: TerminalFilesView, repo?: GitRepo) => (
    <TerminalPanel
      lines={[]}
      cwd="/home/student"
      isReady
      isExecuting={false}
      onExecute={vi.fn()}
      onReset={vi.fn()}
      repo={repo}
      filePanel={{ files, sessionId: 's1', onRead: vi.fn(), onSave: vi.fn() }}
    />
  );

  beforeEach(() => {
    localStorage.clear();
  });

  it('has one list of files: the file panel’s, when the repository is in it', () => {
    const repo: GitRepo = {
      kind: 'repo',
      head: { branch: 'main' },
      commits: [],
      labels: [],
      staged: [{ path: 'a.txt', change: 'modified' }],
      changed: [],
      tracked: [{ path: 'a.txt' }],
      stashes: 0,
      root: 'notes',
    };
    const files: TerminalFilesView = {
      kind: 'files',
      entries: [{ path: 'notes/a.txt', kind: 'file', version: '1:1' }],
    };
    const { rerender } = render(panel(files, repo));
    expect(screen.queryByRole('region', { name: 'The files of the repository' })).toBeNull();
    expect(screen.getByText('staged')).toBeInTheDocument();

    // A repository outside the home folder, and a session without the panel
    rerender(panel(files, { ...repo, root: undefined }));
    expect(screen.getByRole('region', { name: 'The files of the repository' })).toBeInTheDocument();
    rerender(panel(undefined, repo));
    expect(screen.getByRole('region', { name: 'The files of the repository' })).toBeInTheDocument();
  });

  it('shows no files when the session has no file panel', () => {
    render(panel());
    expect(screen.queryByRole('region', { name: 'The files of your home folder' })).toBeNull();
    expect(screen.queryByRole('separator')).toBeNull();
  });

  it('shows the files beside the terminal when it has one', () => {
    render(panel({ kind: 'unreadable' }));
    expect(
      screen.getByRole('region', { name: 'The files of your home folder' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('lets a drag share the height between the files and the terminal, kept on the device', () => {
    render(panel({ kind: 'unreadable' }));
    const files = screen.getByRole('region', { name: 'The files of your home folder' });
    expect(files.style.height).toBe('45%');
    const rect = vi
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockReturnValue({ top: 0, left: 0, width: 600, height: 400 } as DOMRect);

    fireEvent.pointerDown(screen.getByRole('separator'));
    fireEvent.pointerMove(window, { clientY: 280 });
    fireEvent.pointerUp(window);
    rect.mockRestore();

    expect(files.style.height).toBe('70%');
    expect(localStorage.getItem('cyberstars.terminalFiles.split')).toBe('70');
  });

  it('drops the divider while the files are folded away', () => {
    render(panel({ kind: 'unreadable' }));
    fireEvent.click(screen.getByRole('button', { name: 'Hide the files' }));
    expect(screen.queryByRole('separator')).toBeNull();
    expect(screen.getByRole('region', { name: 'The files of your home folder' }).style.height).toBe(
      '',
    );
  });
});
