import { describe, it, expect, vi, beforeEach } from 'vitest';
import { FILE_PANEL_LIMITS } from '@cyberstars/shared/terminal';

// What the sandbox answers, without a sandbox: terminal-session.service.test.ts
// runs the same scripts in a real one when the image is there
const { dockerExec } = vi.hoisted(() => ({ dockerExec: vi.fn() }));
vi.mock('@cyberstars-framework/sandbox/docker', () => ({ dockerExec }));

const { isPanelPath, listFiles, readFile, writeFile } = await import('./terminal-files.js');

// In braces: a function given back would run as the test's cleanup
beforeEach(() => {
  dockerExec.mockReset();
});

describe('isPanelPath', () => {
  it('takes a path as the listing gives it', () => {
    for (const path of ['a.txt', '.gitignore', 'app/src/main.py', 'with space/é', '..a']) {
      expect(isPanelPath(path)).toBe(true);
    }
  });

  it('refuses one that leaves the folder, starts at the root or isn’t plain', () => {
    for (const path of [
      '',
      '/etc/passwd',
      '../x',
      'a/../../x',
      'a/./b',
      'a//b',
      'a/',
      'a\0b',
      'x'.repeat(FILE_PANEL_LIMITS.path + 1),
    ]) {
      expect(isPanelPath(path)).toBe(false);
    }
  });
});

describe('listFiles', () => {
  it('reads each entry’s kind, version and path, as the student, the path as data', async () => {
    dockerExec.mockResolvedValue(
      'f 4:1767603600.1000000000 notes.txt\0d 60:1767603600.2 app\0l 9:1.5 link\0p 0:1.5 fifo\0f 1:2.5 tab\there\nnewline\0',
    );
    expect(await listFiles('c1')).toEqual({
      kind: 'files',
      entries: [
        { path: 'notes.txt', kind: 'file', version: '4:1767603600.1000000000' },
        { path: 'app', kind: 'folder', version: '60:1767603600.2' },
        { path: 'link', kind: 'link', version: '9:1.5' },
        { path: 'fifo', kind: 'other', version: '0:1.5' },
        { path: 'tab\there\nnewline', kind: 'file', version: '1:2.5' },
      ],
    });
    const [args] = dockerExec.mock.lastCall!;
    expect(args.slice(0, 3)).toEqual(['exec', '-i', 'c1']);
    expect(args.join(' ')).toContain('-name .git -prune');
  });

  it('says what the limits left out', async () => {
    const many = Array.from({ length: FILE_PANEL_LIMITS.entries + 1 }, (_, i) => `f 1:1 f${i}\0`);
    dockerExec.mockResolvedValue(many.join(''));
    const listed = await listFiles('c1');
    expect(listed).toMatchObject({ kind: 'files', cut: true });
    expect(listed.kind === 'files' && listed.entries).toHaveLength(FILE_PANEL_LIMITS.entries);

    dockerExec.mockResolvedValue(
      `f 1:1 ${'x'.repeat(FILE_PANEL_LIMITS.path + 1)}\0f 1:1 ok\0junk\0`,
    );
    expect(await listFiles('c1')).toEqual({
      kind: 'files',
      entries: [{ path: 'ok', kind: 'file', version: '1:1' }],
      cut: true,
    });
  });

  it('is unreadable when the sandbox doesn’t answer', async () => {
    dockerExec.mockRejectedValue(new Error('timeout'));
    expect(await listFiles('c1')).toEqual({ kind: 'unreadable' });
  });
});

describe('readFile', () => {
  const b64 = (text: string | Buffer) => Buffer.from(text).toString('base64');

  it('gives the text and its version', async () => {
    dockerExec.mockResolvedValue(`text 6:1.5\n${b64('héllo\n')}`);
    expect(await readFile('c1', 'a.txt')).toEqual({
      kind: 'text',
      content: 'héllo\n',
      version: '6:1.5',
    });
    // The path is an argument after the script, never inside it
    const [args] = dockerExec.mock.lastCall!;
    expect(args.at(-1)).toBe('a.txt');
    expect(args.at(-3)).not.toContain('a.txt');
  });

  it('opens an empty file', async () => {
    dockerExec.mockResolvedValue('text 0:1.5');
    expect(await readFile('c1', 'a.txt')).toEqual({ kind: 'text', content: '', version: '0:1.5' });
  });

  it('passes on why the sandbox couldn’t open it', async () => {
    for (const kind of ['gone', 'tooBig', 'cannotOpen'] as const) {
      dockerExec.mockResolvedValue(kind);
      expect(await readFile('c1', 'a.txt')).toEqual({ kind });
    }
    dockerExec.mockResolvedValue('something else');
    expect(await readFile('c1', 'a.txt')).toEqual({ kind: 'cannotOpen' });
    dockerExec.mockRejectedValue(new Error('timeout'));
    expect(await readFile('c1', 'a.txt')).toEqual({ kind: 'cannotOpen' });
  });

  it('refuses a path the panel never lists, before the sandbox', async () => {
    expect(await readFile('c1', '../etc/passwd')).toEqual({ kind: 'cannotOpen' });
    expect(dockerExec).not.toHaveBeenCalled();
  });

  it('calls a file with a NUL or bytes that aren’t UTF-8 binary', async () => {
    dockerExec.mockResolvedValue(`text 3:1\n${b64(Buffer.from([0x61, 0, 0x62]))}`);
    expect(await readFile('c1', 'a')).toEqual({ kind: 'binary' });
    dockerExec.mockResolvedValue(`text 2:1\n${b64(Buffer.from([0xff, 0xfe]))}`);
    expect(await readFile('c1', 'a')).toEqual({ kind: 'binary' });
  });

  it('is too big when the file grew past the limit after its size was read', async () => {
    dockerExec.mockResolvedValue(`text 1:1\n${b64('a'.repeat(FILE_PANEL_LIMITS.fileBytes + 1))}`);
    expect(await readFile('c1', 'a')).toEqual({ kind: 'tooBig' });
  });

  it('keeps a byte order mark', async () => {
    dockerExec.mockResolvedValue(`text 4:1\n${b64(Buffer.from([0xef, 0xbb, 0xbf, 0x61]))}`);
    expect(await readFile('c1', 'a')).toMatchObject({ content: '﻿a' });
  });
});

describe('writeFile', () => {
  it('sends the content on stdin and the path, version and size as arguments', async () => {
    dockerExec.mockResolvedValue('saved 3:2.5');
    expect(await writeFile('c1', 'a.txt', 'hé\n', '1:1')).toEqual({
      saved: true,
      version: '3:2.5',
    });
    const [args, , stdin] = dockerExec.mock.lastCall!;
    expect(args.slice(-3)).toEqual(['a.txt', '1:1', '4']);
    expect(stdin).toBe('hé\n');
  });

  it('asks for no file at all when the editor writes a removed one again', async () => {
    dockerExec.mockResolvedValue('saved 1:2');
    await writeFile('c1', 'a.txt', 'x', null);
    expect(dockerExec.mock.lastCall![0].slice(-3)).toEqual(['a.txt', '', '1']);
  });

  it('passes on why it wasn’t saved', async () => {
    for (const reason of ['changed', 'gone', 'cannotOpen', 'readOnly', 'full', 'failed'] as const) {
      dockerExec.mockResolvedValue(reason);
      expect(await writeFile('c1', 'a', 'x', '1:1')).toEqual({ saved: false, reason });
    }
    dockerExec.mockResolvedValue('bash: something odd');
    expect(await writeFile('c1', 'a', 'x', '1:1')).toEqual({ saved: false, reason: 'failed' });
    dockerExec.mockRejectedValue(new Error('timeout'));
    expect(await writeFile('c1', 'a', 'x', '1:1')).toEqual({ saved: false, reason: 'failed' });
  });

  it('refuses a bad path or too much text before the sandbox', async () => {
    expect(await writeFile('c1', '/etc/x', 'x', null)).toEqual({
      saved: false,
      reason: 'cannotOpen',
    });
    // The limit counts bytes: an é is two
    const text = 'é'.repeat(FILE_PANEL_LIMITS.fileBytes / 2 + 1);
    expect(await writeFile('c1', 'a', text, null)).toEqual({ saved: false, reason: 'tooBig' });
    expect(dockerExec).not.toHaveBeenCalled();
  });
});
