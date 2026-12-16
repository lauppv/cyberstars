import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { EditorView } from '@codemirror/view';
import type { GitRepo, TerminalFilesView } from '@cyberstars/shared/terminal';
import { FilePanel } from './FilePanel';

const read = vi.fn();
const save = vi.fn();

const FILES: TerminalFilesView = {
  kind: 'files',
  entries: [
    { path: 'app', kind: 'folder', version: '60:1' },
    { path: 'app/plan.txt', kind: 'file', version: '6:1' },
    { path: 'notes.txt', kind: 'file', version: '4:1' },
    { path: 'link', kind: 'link', version: '9:1' },
    { path: 'pipe', kind: 'other', version: '0:1' },
  ],
};

function show(files: TerminalFilesView = FILES) {
  return render(<FilePanel files={files} onRead={read} onSave={save} />);
}

// Types into the editor the way CodeMirror does
function type(text: string) {
  const view = EditorView.findFromDOM(document.querySelector('.cm-editor') as HTMLElement)!;
  act(() => view.dispatch({ changes: { from: view.state.doc.length, insert: text } }));
}

async function openPlan() {
  read.mockResolvedValueOnce({ kind: 'text', content: 'start\n', version: '6:1' });
  fireEvent.click(screen.getByRole('button', { name: 'plan.txt' }));
  await waitFor(() => expect(document.querySelector('.cm-editor')).not.toBeNull());
}

beforeAll(() => {
  // jsdom has no layout: CodeMirror measures text through these after a change
  Range.prototype.getClientRects = () => [] as unknown as DOMRectList;
  Range.prototype.getBoundingClientRect = () => new DOMRect();
});

beforeEach(() => {
  read.mockReset();
  save.mockReset();
  localStorage.clear();
});

describe('FilePanel', () => {
  it('lists the files as a tree, folders first', () => {
    show();
    const names = screen.getAllByRole('listitem').map((li) => li.firstElementChild?.textContent);
    expect(names).toEqual(['app', 'plan.txt', 'link', 'notes.txt', 'pipe']);
    expect(screen.getByText('Click a file to open it here.')).toBeInTheDocument();
  });

  it('says where each file of a Git lesson is, and lists a deleted one', () => {
    const repo: GitRepo = {
      kind: 'repo',
      head: { branch: 'search' },
      commits: [],
      labels: [],
      staged: [],
      changed: [
        { path: 'plan.txt', change: 'modified' },
        { path: 'lost.txt', change: 'deleted' },
        { path: 'clash.txt', change: 'conflict' },
      ],
      tracked: [{ path: 'plan.txt' }, { path: 'lost.txt' }],
      stashes: 0,
      root: 'app',
    };
    render(<FilePanel files={FILES} repo={repo} onRead={read} onSave={save} />);
    const row = (name: string) => screen.getByRole('button', { name }).parentElement;
    expect(row('plan.txt')).toHaveTextContent('modified, not staged');
    expect(row('lost.txt')).toHaveTextContent('deleted, not staged');
    expect(screen.getByRole('button', { name: 'lost.txt' })).toBeDisabled();
    // Removed while in conflict, which Git still waits for
    expect(row('clash.txt')).toHaveTextContent('in conflict');
    // Outside the repository: no words
    expect(row('notes.txt')?.textContent).toBe('notes.txt');
    expect(screen.getByText('search')).toBeInTheDocument();
  });

  it('folds a folder away and back', () => {
    show();
    const folder = screen.getByRole('button', { name: 'app' });
    fireEvent.click(folder);
    expect(folder).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: 'plan.txt' })).not.toBeInTheDocument();
    fireEvent.click(folder);
    expect(screen.getByRole('button', { name: 'plan.txt' })).toBeInTheDocument();
  });

  it('opens only files: a link or a pipe says why not', () => {
    show();
    const link = screen.getByRole('button', { name: 'link' });
    expect(link).toBeDisabled();
    expect(link).toHaveAttribute('title', 'link is a link: open the file it points to.');
    expect(screen.getByRole('button', { name: 'pipe' })).toBeDisabled();
  });

  it('says when the folder is empty, couldn’t be listed or was cut', () => {
    const { rerender } = show({ kind: 'files', entries: [] });
    expect(screen.getByText('Your home folder is empty.')).toBeInTheDocument();
    rerender(<FilePanel files={{ kind: 'unreadable' }} onRead={read} onSave={save} />);
    expect(screen.getByText(/couldn't be listed this time/)).toBeInTheDocument();
    rerender(<FilePanel files={{ ...FILES, cut: true }} onRead={read} onSave={save} />);
    expect(screen.getByText('Only 500 files and folders are listed.')).toBeInTheDocument();
  });

  it('opens a file in the editor and saves it, Save waiting for a change', async () => {
    show();
    await openPlan();
    expect(read).toHaveBeenCalledWith('app/plan.txt');
    expect(screen.getByRole('button', { name: 'plan.txt' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    const saveButton = screen.getByRole('button', { name: 'Save' });
    expect(saveButton).toBeDisabled();

    type('more\n');
    expect(saveButton).toBeEnabled();
    expect(screen.getAllByRole('img', { name: 'Not saved yet' })).toHaveLength(2);
    save.mockResolvedValueOnce({ saved: true, version: '11:2', files: FILES });
    fireEvent.click(saveButton);
    await waitFor(() => expect(save).toHaveBeenCalledWith('app/plan.txt', 'start\nmore\n', '6:1'));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled());
    expect(screen.queryByRole('img', { name: 'Not saved yet' })).not.toBeInTheDocument();
  });

  it('asks before another file takes the place of unsaved changes', async () => {
    show();
    await openPlan();
    type('more\n');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false);
    fireEvent.click(screen.getByRole('button', { name: 'notes.txt' }));
    expect(confirm).toHaveBeenCalledWith(
      "app/plan.txt has changes you haven't saved. Leave it and lose them?",
    );
    expect(read).toHaveBeenCalledTimes(1);

    confirm.mockReturnValueOnce(true);
    read.mockResolvedValueOnce({ kind: 'text', content: 'one\n', version: '4:1' });
    fireEvent.click(screen.getByRole('button', { name: 'notes.txt' }));
    await waitFor(() => expect(read).toHaveBeenCalledWith('notes.txt'));
    // The open file again asks nothing
    fireEvent.click(screen.getByRole('button', { name: 'notes.txt' }));
    expect(read).toHaveBeenCalledTimes(2);
  });

  it('goes back to the list, asking first about unsaved changes', async () => {
    show();
    await openPlan();
    fireEvent.click(screen.getByRole('button', { name: 'Back to the files' }));
    expect(document.querySelector('.cm-editor')).toBeNull();

    await openPlan();
    type('x');
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false);
    fireEvent.click(screen.getByRole('button', { name: 'Back to the files' }));
    expect(confirm).toHaveBeenCalled();
    expect(document.querySelector('.cm-editor')).not.toBeNull();
  });

  it('says why a file can’t be opened', async () => {
    show();
    read.mockResolvedValueOnce({ kind: 'tooBig' });
    fireEvent.click(screen.getByRole('button', { name: 'notes.txt' }));
    expect(await screen.findByRole('status')).toHaveTextContent(
      'notes.txt is bigger than 100 KB, too big to open here.',
    );
  });

  it('offers both versions when a command changed the file under unsaved changes', async () => {
    const { rerender } = show();
    await openPlan();
    type('mine\n');
    read.mockResolvedValueOnce({ kind: 'text', content: 'theirs\n', version: '7:2' });
    rerender(
      <FilePanel
        files={{ kind: 'files', entries: [{ path: 'app/plan.txt', kind: 'file', version: '7:2' }] }}
        onRead={read}
        onSave={save}
      />,
    );
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'app/plan.txt changed in the terminal while you were editing it.',
    );
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Take the new one' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    // The editor takes a new text once the typing has settled
    await waitFor(() => expect(document.querySelector('.cm-content')?.textContent).toBe('theirs'));
  });

  it('offers to save a removed file again, or close it', async () => {
    const { rerender } = show();
    await openPlan();
    type('mine\n');
    read.mockResolvedValueOnce({ kind: 'gone' });
    rerender(<FilePanel files={{ kind: 'files', entries: [] }} onRead={read} onSave={save} />);
    expect(await screen.findByRole('alert')).toHaveTextContent(
      "app/plan.txt was removed in the terminal, but your changes in it aren't saved.",
    );
    expect(screen.getByRole('button', { name: 'Save mine again' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close it' }));
    expect(document.querySelector('.cm-editor')).toBeNull();
  });

  it('keeps the student’s version over a changed file', async () => {
    const { rerender } = show();
    await openPlan();
    type('mine\n');
    read.mockResolvedValueOnce({ kind: 'binary' });
    rerender(
      <FilePanel
        files={{ kind: 'files', entries: [{ path: 'app/plan.txt', kind: 'file', version: '8:3' }] }}
        onRead={read}
        onSave={save}
      />,
    );
    save.mockResolvedValueOnce({ saved: true, version: '12:4', files: FILES });
    fireEvent.click(await screen.findByRole('button', { name: 'Save mine over it' }));
    await waitFor(() => expect(save).toHaveBeenCalledWith('app/plan.txt', 'start\nmine\n', '8:3'));
  });

  it('tells which file is open and whether it holds unsaved changes, for the tutor', async () => {
    const onOpenChange = vi.fn();
    const { unmount } = render(
      <FilePanel files={FILES} onRead={read} onSave={save} onOpenChange={onOpenChange} />,
    );
    expect(onOpenChange).toHaveBeenLastCalledWith(null);
    await openPlan();
    expect(onOpenChange).toHaveBeenLastCalledWith({ path: 'app/plan.txt', unsaved: false });

    type('more\n');
    expect(onOpenChange).toHaveBeenLastCalledWith({ path: 'app/plan.txt', unsaved: true });
    save.mockResolvedValueOnce({ saved: true, version: '11:2', files: FILES });
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    await waitFor(() =>
      expect(onOpenChange).toHaveBeenLastCalledWith({ path: 'app/plan.txt', unsaved: false }),
    );

    // A new session's panel (Reset, another lesson) starts with none open
    unmount();
    expect(onOpenChange).toHaveBeenLastCalledWith(null);
  });

  it('folds away, and stays folded on this device', () => {
    const { unmount } = show();
    fireEvent.click(screen.getByRole('button', { name: 'Hide the files' }));
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    expect(localStorage.getItem('cyberstars.terminalFiles.folded')).toBe('1');
    unmount();
    show();
    fireEvent.click(screen.getByRole('button', { name: 'Show the files' }));
    expect(screen.getByRole('navigation', { name: 'Files' })).toBeInTheDocument();
    expect(localStorage.getItem('cyberstars.terminalFiles.folded')).toBe('0');
  });
});
