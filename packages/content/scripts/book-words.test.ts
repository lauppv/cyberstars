import { describe, expect, it } from 'vitest';
import { markdownWords, pdfWords, spacedPaths, wordDifference, wordsOf } from './book-words.js';

describe('wordsOf', () => {
  it('splits at white space, without hyphens, dashes or bullets, in compatible letters', () => {
    expect(wordsOf('  ﬁle – a  well-known\n• dir ')).toEqual(['file', 'a', 'wellknown', 'dir']);
  });
});

describe('pdfWords', () => {
  it('joins a word broken at the end of a line or a page', () => {
    expect(pdfWords(['a hyphen-\nated word and a page-', 'break here'])).toEqual([
      'a',
      'hyphenated',
      'word',
      'and',
      'a',
      'pagebreak',
      'here',
    ]);
  });

  it('reads an empty page as nothing', () => {
    expect(pdfWords(['', 'one', '', 'two'])).toEqual(['one', 'two']);
  });
});

describe('markdownWords', () => {
  it('reads text and code as one, as a paragraph writes them', () => {
    expect(markdownWords('We run `bash`, then *quit*.')).toEqual([
      'We',
      'run',
      'bash,',
      'then',
      'quit.',
    ]);
  });

  it('keeps blocks apart', () => {
    expect(markdownWords('# One\n\ntwo\n\n```text\nthree\n```')).toEqual(['One', 'two', 'three']);
  });

  it("keeps a footnote's mark out of a word, and apart two lines of a paragraph", () => {
    expect(markdownWords('a `volatile`[^1], b\\\nc\n\n[^1]: note')).toEqual([
      'a',
      'volatile,',
      'b',
      'c',
      'note',
    ]);
  });

  it('joins a listing line the page cut after a hyphen', () => {
    expect(markdownWords('```text\ntar --files-\n   from=-\n```')).toEqual(['tar', 'filesfrom=']);
    expect(markdownWords('```text\nmode -rw-\n\nName: a\n```')).toEqual(['mode', 'rwName:', 'a']);
  });

  it('reads a numbered list with its numbers, and a bulleted one without its marks', () => {
    expect(markdownWords('3. one\n4. two\n\n- three')).toEqual(['3.', 'one', '4.', 'two', 'three']);
    expect(markdownWords('1. one\n\n1) two')).toEqual(['1.', 'one', '1.', 'two']);
  });

  it("reads a note's title without its mark, a picture's caption and a table's cells", () => {
    expect(markdownWords('> [!NOTE] Title\n> body')).toEqual(['Title', 'body']);
    expect(markdownWords('![tree](pictures/figure-1.png "Figure 1: A tree")')).toEqual([
      'Figure',
      '1:',
      'A',
      'tree',
    ]);
    expect(markdownWords('| a | b<br>c |\n| --- | --- |\n| `d` | e |')).toEqual([
      'a',
      'b',
      'c',
      'd',
      'e',
    ]);
  });
});

describe('spacedPaths', () => {
  it('finds a path a line cuts that the chapter writes with a space', () => {
    const page = 'the parent of /usr/\nbin, while /\ndev/sdb is a disk, /\nnot a path';
    expect(spacedPaths([page], 'the parent of `/usr/ bin`, while / dev/sdb is a disk')).toEqual([
      '/usr/ bin,',
      '/ dev/sdb',
    ]);
    expect(
      spacedPaths([page], 'the parent of `/usr/bin`, while /dev/sdb is a disk, / not'),
    ).toEqual([]);
  });

  it('leaves alone a listing whose lines the page breaks there too', () => {
    expect(spacedPaths(['s/a/b/\ny/c/d/'], '```text\ns/a/b/\ny/c/d/\n```')).toEqual([]);
    expect(spacedPaths(['s/a/b/\ny/c/d/'], '```text\ns/a/b/ y/c/d/\n```')).toEqual([
      's/a/b/ y/c/d/',
    ]);
  });
});

describe('wordDifference', () => {
  it('counts the words each side has more of', () => {
    const { lost, added } = wordDifference(['a', 'b', 'b', 'c'], ['a', 'b', 'd', 'd']);
    expect([...lost]).toEqual([
      ['b', 1],
      ['c', 1],
    ]);
    expect([...added]).toEqual([['d', 2]]);
  });

  it('takes a word pdftotext wrote in two halves for the whole word', () => {
    const split = new Set(['fol lowing', 'ha ha']);
    expect(
      wordDifference(['the', 'fol', 'lowing', 'ha', 'ha'], ['the', 'following', 'haha'], split),
    ).toEqual({
      lost: new Map(),
      added: new Map(),
    });
    // Only as many times as both halves are lost and the word added
    const { lost, added } = wordDifference(
      ['fol', 'lowing', 'ha'],
      ['following', 'following', 'haha'],
      split,
    );
    expect([...lost]).toEqual([['ha', 1]]);
    expect([...added]).toEqual([
      ['following', 1],
      ['haha', 1],
    ]);
  });
});
