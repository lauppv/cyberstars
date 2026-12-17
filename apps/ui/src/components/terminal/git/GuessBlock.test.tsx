import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import i18next from 'i18next';
import { GuessBlock } from './GuessBlock';
import { describePicture } from './describePicture';
import { TerminalRuns } from './TerminalRuns';
import type { Guess, GuessPicture } from './parseGuess';

const start = { id: 'c1', parents: [], subject: 'Start' };
const typo = { id: 'c2', parents: ['c1'], subject: 'Fix typo' };
const login = { id: 'f1', parents: ['c1'], subject: 'Add login' };

const rebased: GuessPicture = {
  commits: [{ id: 'f2', parents: ['c2'], subject: 'Add login' }, typo, start],
  labels: [
    { name: 'main', kind: 'branch', commit: 'c2' },
    { name: 'feature', kind: 'branch', commit: 'f2' },
  ],
  head: { branch: 'feature', commit: 'f2' },
};
const merged: GuessPicture = {
  commits: [{ id: 'm1', parents: ['c2', 'f1'], subject: 'Merge feature' }, login, typo, start],
  labels: [
    { name: 'main', kind: 'branch', commit: 'm1' },
    { name: 'feature', kind: 'branch', commit: 'f1' },
  ],
  head: { branch: 'main', commit: 'm1' },
};
const untouched: GuessPicture = {
  commits: [login, typo, start],
  labels: [
    { name: 'main', kind: 'branch', commit: 'c2' },
    { name: 'feature', kind: 'branch', commit: 'f1' },
  ],
  head: { commit: 'f1' },
};

const guess: Guess = {
  command: 'git merge feature',
  choices: [rebased, merged, untouched],
  answer: 1,
  why: 'Both branches moved on, so the merge makes a commit with two parents.',
};

function shown(runs: readonly string[] | null) {
  return (
    <TerminalRuns.Provider value={runs}>
      <GuessBlock guess={guess} />
    </TerminalRuns.Provider>
  );
}

const choice = (letter: string) =>
  screen.getByRole('radio', { name: new RegExp(`^Picture ${letter}`) });

describe('GuessBlock', () => {
  it('shows the command and three pictures, the answer kept back', () => {
    render(shown([]));
    expect(screen.getByText('git merge feature')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    expect(screen.getAllByText('Merge feature')).toHaveLength(1);
    expect(
      screen.getByText('Pick a picture, then run the command in the terminal.'),
    ).toBeInTheDocument();
    expect(screen.queryByText(guess.why)).toBeNull();
    expect(document.querySelector('[data-result]')).toBeNull();
  });

  it('keeps each hidden radio inside its own picture, so focusing it scrolls nothing away', () => {
    render(shown([]));
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio.closest('label')).toHaveClass('relative');
    }
  });

  it('takes a pick, which can change until the command runs', () => {
    render(shown([]));
    fireEvent.click(choice('A'));
    expect(choice('A')).toBeChecked();
    fireEvent.click(choice('C'));
    expect(choice('C')).toBeChecked();
    expect(choice('A')).not.toBeChecked();
    expect(screen.getByText(/Your pick: picture C/)).toBeInTheDocument();
    expect(screen.queryByText(guess.why)).toBeNull();
  });

  it('says a right pick was right once the command runs, with why', () => {
    const { rerender } = render(shown(['git status']));
    fireEvent.click(choice('B'));
    // Another command reveals nothing
    expect(screen.queryByText(guess.why)).toBeNull();
    rerender(shown(['git status', '  git  merge feature']));
    expect(screen.getByText('Right!')).toHaveAttribute('data-result', 'right');
    expect(screen.getByText(guess.why)).toBeInTheDocument();
    // The pictures stay as they were, no longer picked
    for (const radio of screen.getAllByRole('radio')) expect(radio).toBeDisabled();
  });

  it('names the right picture after a wrong pick', () => {
    const { rerender } = render(shown([]));
    fireEvent.click(choice('A'));
    rerender(shown(['git merge feature']));
    expect(screen.getByText("Not quite: it's picture B.")).toHaveAttribute('data-result', 'wrong');
    expect(screen.getByText(guess.why)).toBeInTheDocument();
  });

  it('shows the answer without right or wrong when the command ran before a pick', () => {
    render(shown(['git merge feature']));
    expect(screen.getByText("It's picture B.")).toBeInTheDocument();
    expect(document.querySelector('[data-result]')).toBeNull();
    expect(screen.getByText(guess.why)).toBeInTheDocument();
    for (const radio of screen.getAllByRole('radio')) expect(radio).toBeDisabled();
  });

  it('never reveals on a page without a terminal', () => {
    render(shown(null));
    fireEvent.click(choice('B'));
    expect(screen.queryByText(guess.why)).toBeNull();
  });

  it('draws the pictures without the short ids a drawn commit does not have', () => {
    render(shown([]));
    expect(screen.getAllByText('Fix typo').length).toBeGreaterThan(0);
    expect(screen.queryByText('c2')).toBeNull();
    expect(screen.queryByText('m1')).toBeNull();
  });

  it('describes each picture in words for a screen reader', () => {
    render(shown([]));
    const card = choice('B').closest('label')!;
    expect(within(card).getByText(/Commits, newest first:/)).toBeInTheDocument();
  });
});

describe('describePicture', () => {
  const t = i18next.t.bind(i18next);

  it('lists the commits with HEAD, the branches and where a line joins', () => {
    expect(describePicture(merged, t)).toBe(
      'Commits, newest first: Merge feature after Fix typo and Add login (HEAD on main); ' +
        'Add login after Start (feature); Fix typo; Start.',
    );
  });

  it('says HEAD is detached', () => {
    expect(describePicture(untouched, t)).toBe(
      'Commits, newest first: Add login after Start (HEAD here, detached, feature); ' +
        'Fix typo (main); Start.',
    );
  });
});
