import { describe, it, expect, vi, beforeAll } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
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
});

describe('TerminalPanel file panel', () => {
  const panel = (files?: { kind: 'unreadable' }) => (
    <TerminalPanel
      lines={[]}
      cwd="/home/student"
      isReady
      isExecuting={false}
      onExecute={vi.fn()}
      onReset={vi.fn()}
      filePanel={{ files, sessionId: 's1', onRead: vi.fn(), onSave: vi.fn() }}
    />
  );

  it('shows no files when the session has no file panel', () => {
    render(panel());
    expect(screen.queryByRole('region', { name: 'The files of your home folder' })).toBeNull();
  });

  it('shows the files beside the terminal when it has one', () => {
    render(panel({ kind: 'unreadable' }));
    expect(
      screen.getByRole('region', { name: 'The files of your home folder' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });
});
