import { describe, it, expect } from 'vitest';
import type { GitRepo } from '@cyberstars/shared/terminal';
import { fileStates, filesInHome } from './filePlaces';

const repo: GitRepo = {
  kind: 'repo',
  head: { branch: 'main' },
  commits: [],
  labels: [],
  staged: [],
  changed: [],
  stashes: 0,
};

const states = (view: Partial<GitRepo>) =>
  Object.fromEntries(fileStates({ ...repo, ...view }).map((f) => [f.path, f.states]));

describe('fileStates', () => {
  it('tells pushed from not pushed only with a remote', () => {
    expect(
      states({
        tracked: [{ path: 'a' }, { path: 'b', pushed: true }, { path: 'c', pushed: false }],
      }),
    ).toEqual({
      a: [{ place: 'committed' }],
      b: [{ place: 'pushed' }],
      c: [{ place: 'unpushed' }],
    });
  });

  it('keeps both states of a file staged and then changed again', () => {
    expect(
      states({
        staged: [{ path: 'a', change: 'modified' }],
        changed: [{ path: 'a', change: 'modified' }],
        tracked: [{ path: 'a', pushed: true }],
      }),
    ).toEqual({ a: [{ place: 'staged' }, { place: 'unstaged', change: 'modified' }] });
  });

  it('names a delete and a rename, staged or not', () => {
    expect(
      states({
        staged: [
          { path: 'gone', change: 'deleted' },
          { path: 'new', change: 'renamed' },
          { path: 'fresh', change: 'added' },
        ],
        changed: [{ path: 'lost', change: 'deleted' }],
      }),
    ).toEqual({
      gone: [{ place: 'staged', change: 'deleted' }],
      new: [{ place: 'staged', change: 'renamed' }],
      fresh: [{ place: 'staged' }],
      lost: [{ place: 'unstaged', change: 'deleted' }],
    });
  });

  it('says once that a file is in conflict', () => {
    expect(
      states({ changed: [{ path: 'a', change: 'conflict' }], tracked: [{ path: 'a' }] }),
    ).toEqual({ a: [{ place: 'conflict' }] });
  });

  it('lists the files by name', () => {
    const view = { ...repo, tracked: [{ path: 'b' }, { path: 'a' }] };
    expect(fileStates(view).map((f) => f.path)).toEqual(['a', 'b']);
  });
});

describe('filesInHome', () => {
  const view: GitRepo = {
    ...repo,
    changed: [{ path: 'new/', change: 'untracked' }],
    tracked: [{ path: 'a' }],
  };
  const paths = (root?: string) => filesInHome({ ...view, root }).map((f) => f.path);

  it('names the files from the home folder', () => {
    expect(paths('notes')).toEqual(['notes/a', 'notes/new']);
    expect(paths('')).toEqual(['a', 'new']);
  });

  it('has none for a repository elsewhere', () => {
    expect(paths()).toEqual([]);
  });
});
