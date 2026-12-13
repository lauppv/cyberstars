import { describe, it, expect } from 'vitest';
import { parseGuess, sameCommand } from './parseGuess';

const linear = {
  commits: [
    { id: 'f1', parents: ['c2'], subject: 'Add login' },
    { id: 'c2', parents: ['c1'], subject: 'Fix typo' },
    { id: 'c1', parents: [], subject: 'Start' },
  ],
  branches: { main: 'f1', feature: 'f1' },
  head: 'main',
};
const merged = {
  commits: [
    { id: 'm1', parents: ['c2', 'f1'], subject: 'Merge feature' },
    { id: 'f1', parents: ['c1'], subject: 'Add login' },
    { id: 'c2', parents: ['c1'], subject: 'Fix typo' },
    { id: 'c1', parents: [], subject: 'Start' },
  ],
  branches: { main: 'm1', feature: 'f1' },
  remotes: { 'origin/main': 'c1' },
  head: 'main',
};
const detached = { ...merged, head: 'f1' };

const guess = (change: Record<string, unknown> = {}) =>
  JSON.stringify({
    command: 'git merge feature',
    answer: 1,
    why: 'Both branches moved on.',
    choices: [linear, merged, detached],
    ...change,
  });
const withChoice = (choice: unknown) => guess({ choices: [linear, merged, choice] });
const problemOf = (source: string) => {
  const read = parseGuess(source);
  return 'problem' in read ? read.problem : null;
};

describe('parseGuess', () => {
  it('reads the command, the pictures as the live graph draws them and the answer', () => {
    const read = parseGuess(guess({ command: '  git merge feature ' }));
    expect('guess' in read).toBe(true);
    if (!('guess' in read)) return;
    expect(read.guess.command).toBe('git merge feature');
    expect(read.guess.answer).toBe(1);
    expect(read.guess.why).toBe('Both branches moved on.');
    const [first, second, third] = read.guess.choices;
    expect(first.head).toEqual({ branch: 'main', commit: 'f1' });
    expect(second.commits[0]).toEqual({
      id: 'm1',
      parents: ['c2', 'f1'],
      subject: 'Merge feature',
    });
    expect(second.labels).toEqual([
      { name: 'main', kind: 'branch', commit: 'm1' },
      { name: 'feature', kind: 'branch', commit: 'f1' },
      { name: 'origin/main', kind: 'remote', commit: 'c1' },
    ]);
    // HEAD on a commit is detached
    expect(third.head).toEqual({ commit: 'f1' });
  });

  it('refuses what is not a guess', () => {
    expect(problemOf('{ nope')).toBe("it isn't JSON");
    expect(problemOf('[]')).toBe("it isn't an object");
    expect(problemOf(guess({ command: 'git add .\ngit commit' }))).toMatch(/one line/);
    expect(problemOf(guess({ command: ' ' }))).toMatch(/one line/);
    expect(problemOf(guess({ why: '' }))).toMatch(/why/);
  });

  it('wants three choices and the place of the right one', () => {
    expect(problemOf(guess({ choices: [linear, merged] }))).toMatch(/3 choices/);
    expect(problemOf(guess({ answer: 3 }))).toMatch(/answer/);
    expect(problemOf(guess({ answer: 1.5 }))).toMatch(/answer/);
    expect(problemOf(guess({ answer: '1' }))).toMatch(/answer/);
    expect(problemOf(withChoice(merged))).toBe('two choices are the same picture');
  });

  it('refuses a branch on a commit that does not exist', () => {
    expect(problemOf(withChoice({ ...linear, branches: { main: 'zz' } }))).toBe(
      "choice 3: the branch main is on a commit that isn't there",
    );
    expect(problemOf(withChoice({ ...linear, remotes: { 'origin/main': 'zz' } }))).toMatch(
      /remote branch origin\/main is on a commit/,
    );
  });

  it('refuses commits the graph cannot draw', () => {
    const commits = linear.commits;
    expect(problemOf(withChoice({ ...linear, commits: [] }))).toMatch(/no commits/);
    expect(problemOf(withChoice({ ...linear, commits: [{ ...commits[0], id: 'ABC' }] }))).toMatch(
      /commit id/,
    );
    expect(
      problemOf(withChoice({ ...linear, commits: [{ ...commits[0], id: 'abcdefgh' }] })),
    ).toMatch(/commit id/);
    expect(problemOf(withChoice({ ...linear, commits: [commits[2], commits[2]] }))).toMatch(
      /there twice/,
    );
    expect(problemOf(withChoice({ ...linear, commits: [commits[0], commits[2]] }))).toBe(
      "choice 3: the commit f1 has a parent c2 that isn't there",
    );
    // A parent above its child
    expect(
      problemOf(withChoice({ ...linear, commits: [commits[1], commits[0], commits[2]] })),
    ).toBe('choice 3: the commit c2 must come after its child f1');
    expect(problemOf(withChoice({ ...linear, commits: [{ ...commits[2], subject: '' }] }))).toMatch(
      /subject/,
    );
    expect(
      problemOf(withChoice({ ...linear, commits: [{ ...commits[2], subject: 'x'.repeat(73) }] })),
    ).toMatch(/subject/);
    expect(
      problemOf(
        withChoice({ ...linear, commits: [{ ...commits[1], parents: ['c1', 'c1'] }, commits[2]] }),
      ),
    ).toMatch(/parent twice/);
  });

  it('wants a head on a branch or a commit of the picture', () => {
    expect(problemOf(withChoice({ ...linear, head: undefined }))).toMatch(/needs a head/);
    expect(problemOf(withChoice({ ...linear, head: 'dev' }))).toMatch(/neither a branch/);
  });

  it('wants names the terminal shows as they are', () => {
    expect(problemOf(withChoice({ ...linear, branches: { 'my branch': 'f1' } }))).toMatch(
      /ASCII without spaces/,
    );
    expect(problemOf(withChoice({ ...linear, branches: { ramură: 'f1' } }))).toMatch(/ASCII/);
    expect(problemOf(withChoice({ ...linear, remotes: { origin: 'f1' } }))).toMatch(
      /remote\/branch/,
    );
  });
});

describe('sameCommand', () => {
  it('takes the command typed with other spaces', () => {
    expect(sameCommand('  git   merge feature ', 'git merge feature')).toBe(true);
    expect(sameCommand('git merge feature', 'git merge  feature')).toBe(true);
  });

  it('refuses another command', () => {
    expect(sameCommand('git merge main', 'git merge feature')).toBe(false);
    expect(sameCommand('git merge feature --no-ff', 'git merge feature')).toBe(false);
    expect(sameCommand('', 'git merge feature')).toBe(false);
  });
});
