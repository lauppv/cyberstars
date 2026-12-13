import { describe, it, expect } from 'vitest';
import { buildFileTree, editorLanguage } from './fileTree';

const entry = (path: string, kind: 'file' | 'folder' | 'link' | 'other' = 'file') => ({
  path,
  kind,
  version: '1:1',
});

describe('buildFileTree', () => {
  it('puts folders first, then the rest, by name as ls does', () => {
    const tree = buildFileTree([
      entry('b.txt'),
      entry('a', 'folder'),
      entry('a/z.py'),
      entry('a/b', 'folder'),
      entry('.gitignore'),
      entry('Z.txt'),
      entry('link', 'link'),
    ]);
    expect(tree.map((n) => `${n.kind} ${n.name}`)).toEqual([
      'folder a',
      'file .gitignore',
      'file Z.txt',
      'file b.txt',
      'link link',
    ]);
    expect(tree[0].children.map((n) => n.path)).toEqual(['a/b', 'a/z.py']);
  });

  it('keeps a file whose folder the list left out', () => {
    const tree = buildFileTree([entry('deep/er/x.txt')]);
    expect(tree).toMatchObject([
      {
        name: 'deep',
        kind: 'folder',
        children: [{ path: 'deep/er', children: [{ path: 'deep/er/x.txt' }] }],
      },
    ]);
  });

  it('is empty for an empty folder', () => {
    expect(buildFileTree([])).toEqual([]);
  });
});

describe('editorLanguage', () => {
  it('picks the highlighting by the extension, plain text else', () => {
    expect(editorLanguage('app/main.py')).toBe('python');
    expect(editorLanguage('lib.H')).toBe('c');
    expect(editorLanguage('site/index.htm')).toBe('html');
    expect(editorLanguage('run.sh')).toBe('text');
    expect(editorLanguage('.gitignore')).toBe('text');
    expect(editorLanguage('Makefile')).toBe('text');
    expect(editorLanguage('a.b/notes')).toBe('text');
  });
});
