import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import type { TerminalFilesView } from '@cyberstars/shared/terminal';
import { useOpenFile } from './useOpenFile';
import { confirmLeave } from './leaveGuard';

const read = vi.fn();
const save = vi.fn();

const listing = (...entries: [string, string][]): TerminalFilesView => ({
  kind: 'files',
  entries: entries.map(([path, version]) => ({ path, kind: 'file', version })),
});

function setup(files: TerminalFilesView = listing(['a.txt', '1:1'])) {
  return renderHook(({ files }) => useOpenFile(files, read, save), { initialProps: { files } });
}

async function opened(files?: TerminalFilesView) {
  read.mockResolvedValueOnce({ kind: 'text', content: 'one\n', version: '1:1' });
  const hook = setup(files);
  await act(async () => {
    await hook.result.current.open('a.txt');
  });
  return hook;
}

beforeEach(() => {
  read.mockReset();
  save.mockReset();
});

describe('useOpenFile', () => {
  it('opens a text file', async () => {
    const { result } = await opened();
    expect(read).toHaveBeenCalledWith('a.txt');
    expect(result.current.opened).toEqual({
      path: 'a.txt',
      base: 'one\n',
      version: '1:1',
      eol: '\n',
    });
    expect(result.current.draft).toBe('one\n');
    expect(result.current.dirty).toBe(false);
  });

  it('says why a file can’t be opened, and keeps the open one', async () => {
    const { result } = await opened();
    for (const kind of ['tooBig', 'binary', 'gone', 'cannotOpen']) {
      read.mockResolvedValueOnce({ kind });
      await act(async () => {
        await result.current.open('b.bin');
      });
      expect(result.current.message).toEqual({
        key: `terminalFiles.cantOpen.${kind}`,
        path: 'b.bin',
      });
    }
    expect(result.current.opened?.path).toBe('a.txt');

    read.mockRejectedValueOnce(new Error('Too many attempts, try again in 3s.'));
    await act(async () => {
      await result.current.open('b.bin');
    });
    expect(result.current.message).toEqual({ text: 'Too many attempts, try again in 3s.' });
  });

  it('shows only the file asked for last', async () => {
    let first: (v: unknown) => void = () => {};
    read.mockImplementationOnce(() => new Promise((resolve) => (first = resolve)));
    read.mockResolvedValueOnce({ kind: 'text', content: 'b', version: '2:2' });
    const { result } = setup();
    await act(async () => {
      void result.current.open('a.txt');
      await result.current.open('b.txt');
    });
    await act(async () => {
      first({ kind: 'text', content: 'a', version: '1:1' });
    });
    expect(result.current.opened?.path).toBe('b.txt');
    expect(result.current.opening).toBeNull();
  });

  it('drops an answer for a session left since', async () => {
    read.mockResolvedValueOnce(null);
    const { result } = setup();
    await act(async () => {
      await result.current.open('a.txt');
    });
    expect(result.current.opened).toBeNull();
    expect(result.current.message).toBeNull();
  });

  it('saves over the version it started from, Windows line ends as they were', async () => {
    read.mockResolvedValueOnce({ kind: 'text', content: 'a\r\nb\r\n', version: '6:1' });
    save.mockResolvedValueOnce({ saved: true, version: '9:2', files: listing(['a.txt', '9:2']) });
    const { result } = setup(listing(['a.txt', '6:1']));
    await act(async () => {
      await result.current.open('a.txt');
    });
    expect(result.current.draft).toBe('a\nb\n');
    act(() => result.current.edit('a\nb\nc\n'));
    expect(result.current.dirty).toBe(true);
    await act(async () => {
      result.current.save();
    });
    await waitFor(() => expect(result.current.saving).toBe(false));
    expect(save).toHaveBeenCalledWith('a.txt', 'a\r\nb\r\nc\r\n', '6:1');
    expect(result.current.opened).toMatchObject({ base: 'a\nb\nc\n', version: '9:2' });
    expect(result.current.dirty).toBe(false);
  });

  it('says why a save didn’t happen', async () => {
    const { result } = await opened();
    act(() => result.current.edit('two\n'));
    for (const reason of ['gone', 'readOnly', 'full', 'tooBig', 'cannotOpen', 'failed']) {
      save.mockResolvedValueOnce({ saved: false, reason });
      await act(async () => {
        result.current.save();
      });
      await waitFor(() => expect(result.current.saving).toBe(false));
      expect(result.current.message).toEqual({
        key: `terminalFiles.notSaved.${reason}`,
        path: 'a.txt',
      });
    }
    save.mockRejectedValueOnce(new Error('offline'));
    await act(async () => {
      result.current.save();
    });
    await waitFor(() => expect(result.current.message).toEqual({ text: 'offline' }));
    expect(result.current.dirty).toBe(true);
  });

  it('follows a command’s change when nothing is unsaved', async () => {
    const hook = await opened();
    read.mockResolvedValueOnce({ kind: 'text', content: 'one\nmore\n', version: '2:2' });
    hook.rerender({ files: listing(['a.txt', '2:2']) });
    await waitFor(() => expect(hook.result.current.draft).toBe('one\nmore\n'));
    expect(hook.result.current.opened?.version).toBe('2:2');
    expect(hook.result.current.notice).toBeNull();
    // The same version again reads nothing
    hook.rerender({ files: listing(['a.txt', '2:2'], ['b', '1:1']) });
    expect(read).toHaveBeenCalledTimes(2);
  });

  it('asks which version to keep when the student has unsaved changes', async () => {
    const hook = await opened();
    act(() => hook.result.current.edit('mine\n'));
    read.mockResolvedValueOnce({ kind: 'text', content: 'theirs\n', version: '2:2' });
    hook.rerender({ files: listing(['a.txt', '2:2']) });
    await waitFor(() =>
      expect(hook.result.current.notice).toEqual({
        kind: 'changed',
        content: 'theirs\n',
        version: '2:2',
        eol: '\n',
      }),
    );
    expect(hook.result.current.draft).toBe('mine\n');

    save.mockResolvedValueOnce({ saved: true, version: '3:3', files: listing(['a.txt', '3:3']) });
    await act(async () => {
      hook.result.current.keepMine();
    });
    await waitFor(() => expect(hook.result.current.saving).toBe(false));
    expect(save).toHaveBeenCalledWith('a.txt', 'mine\n', '2:2');
    expect(hook.result.current.notice).toBeNull();
    expect(hook.result.current.opened).toMatchObject({ base: 'mine\n', version: '3:3' });
  });

  it('takes the new version when the student says so', async () => {
    const hook = await opened();
    act(() => hook.result.current.edit('mine\n'));
    read.mockResolvedValueOnce({ kind: 'text', content: 'x\r\ny\r\n', version: '2:2' });
    hook.rerender({ files: listing(['a.txt', '2:2']) });
    await waitFor(() => expect(hook.result.current.notice?.kind).toBe('changed'));
    act(() => hook.result.current.takeTheirs());
    expect(hook.result.current.draft).toBe('x\ny\n');
    expect(hook.result.current.opened).toMatchObject({ version: '2:2', eol: '\r\n' });
    expect(hook.result.current.notice).toBeNull();
    expect(save).not.toHaveBeenCalled();
  });

  it('asks nothing when the command wrote what the editor holds', async () => {
    const hook = await opened();
    act(() => hook.result.current.edit('same\n'));
    read.mockResolvedValueOnce({ kind: 'text', content: 'same\n', version: '2:2' });
    hook.rerender({ files: listing(['a.txt', '2:2']) });
    await waitFor(() => expect(hook.result.current.opened?.version).toBe('2:2'));
    expect(hook.result.current.notice).toBeNull();
    expect(hook.result.current.dirty).toBe(false);
  });

  it('closes a removed file with nothing unsaved, and says so', async () => {
    const hook = await opened();
    read.mockResolvedValueOnce({ kind: 'gone' });
    hook.rerender({ files: listing() });
    await waitFor(() => expect(hook.result.current.opened).toBeNull());
    expect(hook.result.current.message).toEqual({ key: 'terminalFiles.removed', path: 'a.txt' });
  });

  it('closes a file that became one it can’t show', async () => {
    const hook = await opened();
    read.mockResolvedValueOnce({ kind: 'binary' });
    hook.rerender({ files: listing(['a.txt', '5:5']) });
    await waitFor(() => expect(hook.result.current.opened).toBeNull());
    expect(hook.result.current.message).toEqual({
      key: 'terminalFiles.cantOpen.binary',
      path: 'a.txt',
    });
  });

  it('offers to write a removed file again when its changes aren’t saved', async () => {
    const hook = await opened();
    act(() => hook.result.current.edit('mine\n'));
    read.mockResolvedValueOnce({ kind: 'gone' });
    hook.rerender({ files: listing() });
    await waitFor(() =>
      expect(hook.result.current.notice).toEqual({ kind: 'lost', reason: 'gone', version: null }),
    );
    // Another list without it reads nothing more
    hook.rerender({ files: listing(['b', '1:1']) });
    expect(read).toHaveBeenCalledTimes(2);

    save.mockResolvedValueOnce({ saved: true, version: '5:5', files: listing(['a.txt', '5:5']) });
    await act(async () => {
      hook.result.current.keepMine();
    });
    await waitFor(() => expect(hook.result.current.saving).toBe(false));
    expect(save).toHaveBeenCalledWith('a.txt', 'mine\n', null);
    expect(hook.result.current.notice).toBeNull();
  });

  it('saves over a file that became one it can’t show, by the version listed', async () => {
    const hook = await opened();
    act(() => hook.result.current.edit('mine\n'));
    read.mockResolvedValueOnce({ kind: 'tooBig' });
    hook.rerender({ files: listing(['a.txt', '7:7']) });
    await waitFor(() =>
      expect(hook.result.current.notice).toEqual({
        kind: 'lost',
        reason: 'tooBig',
        version: '7:7',
      }),
    );
    save.mockResolvedValueOnce({ saved: true, version: '8:8', files: listing(['a.txt', '8:8']) });
    await act(async () => {
      hook.result.current.keepMine();
    });
    await waitFor(() => expect(save).toHaveBeenCalledWith('a.txt', 'mine\n', '7:7'));
  });

  it('shows the conflict when a save finds the file changed', async () => {
    const { result } = await opened();
    act(() => result.current.edit('mine\n'));
    save.mockResolvedValueOnce({ saved: false, reason: 'changed' });
    read.mockResolvedValueOnce({ kind: 'text', content: 'theirs\n', version: '2:2' });
    await act(async () => {
      result.current.save();
    });
    await waitFor(() => expect(result.current.notice?.kind).toBe('changed'));
    expect(result.current.message).toBeNull();
  });

  it('tries again with the next list when a read of the open file fails', async () => {
    const hook = await opened();
    read.mockRejectedValueOnce(new Error('busy'));
    hook.rerender({ files: listing(['a.txt', '2:2']) });
    await waitFor(() => expect(read).toHaveBeenCalledTimes(2));
    expect(hook.result.current.opened?.version).toBe('1:1');
    read.mockResolvedValueOnce({ kind: 'text', content: 'new\n', version: '3:3' });
    hook.rerender({ files: listing(['a.txt', '3:3']) });
    await waitFor(() => expect(hook.result.current.draft).toBe('new\n'));
  });

  it('ignores a list that couldn’t be read', async () => {
    const hook = await opened();
    hook.rerender({ files: { kind: 'unreadable' } });
    expect(read).toHaveBeenCalledTimes(1);
    expect(hook.result.current.opened).not.toBeNull();
  });

  it('asks before the page is left with unsaved changes', async () => {
    const { result } = await opened();
    const leave = () => {
      const event = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(event);
      return event.defaultPrevented;
    };
    expect(leave()).toBe(false);
    act(() => result.current.edit('two\n'));
    expect(leave()).toBe(true);
    act(() => result.current.close());
    expect(leave()).toBe(false);
  });

  it('asks before a link leads to another page with unsaved changes, and after it nothing', async () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const link = document.createElement('a');
    link.href = '/lesson/linux/next';
    document.body.append(link);
    // Whether the guard stopped the click; then the test stops it, as the
    // router would, so jsdom doesn't try to navigate
    let stopped = false;
    link.addEventListener('click', (e) => {
      stopped = e.defaultPrevented;
      e.preventDefault();
    });
    const click = () => {
      link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 }));
      return stopped;
    };
    const { result } = await opened();
    expect(click()).toBe(false);
    expect(confirm).not.toHaveBeenCalled();
    expect(confirmLeave()).toBe(true);

    act(() => result.current.edit('two\n'));
    expect(click()).toBe(true);
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(confirmLeave()).toBe(false);
    confirm.mockReturnValue(true);
    expect(click()).toBe(false);

    act(() => result.current.close());
    confirm.mockClear();
    click();
    expect(confirm).not.toHaveBeenCalled();
    link.remove();
    confirm.mockRestore();
  });

  it('keeps guarding one panel when the other one beside it saves or closes', async () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const panel = async (guard: string) => {
      read.mockResolvedValueOnce({ kind: 'text', content: 'one\n', version: '1:1' });
      const hook = renderHook(() => useOpenFile(listing(['a.txt', '1:1']), read, save, guard));
      await act(async () => {
        await hook.result.current.open('a.txt');
      });
      return hook;
    };
    const mission = await panel('mission');
    const play = await panel('play');
    act(() => play.result.current.edit('two\n'));
    act(() => mission.result.current.edit('two\n'));
    act(() => mission.result.current.close());

    expect(confirmLeave('mission')).toBe(true);
    expect(confirm).not.toHaveBeenCalled();
    expect(confirmLeave('play')).toBe(false);
    expect(confirmLeave()).toBe(false);
    act(() => play.result.current.close());
    expect(confirmLeave()).toBe(true);
    confirm.mockRestore();
  });
});
