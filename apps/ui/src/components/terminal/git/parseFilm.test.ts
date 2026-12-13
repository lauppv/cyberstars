import { describe, it, expect } from 'vitest';
import { newIn, parseFilm } from './parseFilm';

const one = {
  commits: [{ id: 'c1', parents: [], subject: 'Start' }],
  branches: { main: 'c1' },
  head: 'main',
};
const two = {
  commits: [{ id: 'c2', parents: ['c1'], subject: 'Add a footer' }, ...one.commits],
  branches: { main: 'c2' },
  head: 'main',
};

describe('parseFilm', () => {
  it('reads a history film, each step a picture with its caption and command', () => {
    const read = parseFilm(
      'repo',
      JSON.stringify({
        steps: [
          { caption: 'One commit.', ...one },
          { caption: 'Two.', command: ' git commit ', ...two },
        ],
      }),
    );
    expect('film' in read && read.film.kind).toBe('repo');
    if (!('film' in read) || read.film.kind !== 'repo') return;
    expect(read.film.steps[1].command).toBe('git commit');
    expect(read.film.steps[1].picture.head).toEqual({ branch: 'main', commit: 'c2' });
    expect(read.film.steps[0].command).toBeUndefined();
  });

  it('reads a film of the three places', () => {
    const read = parseFilm(
      'places',
      JSON.stringify({
        steps: [
          { caption: 'Changed.', folder: ['index.html'], staged: [], history: ['Start'] },
          { caption: 'Added.', folder: ['index.html'], staged: ['index.html'], history: ['Start'] },
        ],
      }),
    );
    expect(read).toEqual({
      film: {
        kind: 'places',
        steps: [
          { caption: 'Changed.', folder: ['index.html'], staged: [], history: ['Start'] },
          { caption: 'Added.', folder: ['index.html'], staged: ['index.html'], history: ['Start'] },
        ],
      },
    });
  });

  it('says what is wrong with a film it cannot read', () => {
    expect(parseFilm('repo', '{')).toEqual({ problem: "it isn't JSON" });
    expect(parseFilm('repo', JSON.stringify({ steps: [{ caption: 'x', ...one }] }))).toEqual({
      problem: 'it needs 2 to 12 steps',
    });
    expect(
      parseFilm('repo', JSON.stringify({ steps: [{ caption: 'x', ...one }, { ...two }] })),
    ).toEqual({ problem: 'step 2 has no caption' });
    expect(
      parseFilm(
        'repo',
        JSON.stringify({
          steps: [
            { caption: 'x', ...one },
            { caption: 'y', ...two, head: 'zz' },
          ],
        }),
      ),
    ).toEqual({ problem: 'step 2: its head zz is neither a branch nor a commit of the picture' });
    expect(
      parseFilm(
        'places',
        JSON.stringify({
          steps: [
            { caption: 'x', folder: [], staged: [], history: [] },
            { caption: 'y', folder: [1], staged: [], history: [] },
          ],
        }),
      ),
    ).toEqual({ problem: 'step 2: its folder must be a list of at most 8 names of one line' });
  });
});

describe('newIn', () => {
  it('lights only what came since the step before, nothing on the first step', () => {
    expect([...newIn(['a'], ['a', 'b'])]).toEqual(['b']);
    expect([...newIn(undefined, ['a'])]).toEqual([]);
  });
});
