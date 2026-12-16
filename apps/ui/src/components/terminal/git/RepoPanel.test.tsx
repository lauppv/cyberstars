import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import type { GitRepo } from '@cyberstars/shared/terminal';
import { RepoPanel } from './RepoPanel';

const repo: GitRepo = {
  kind: 'repo',
  head: { branch: 'main', commit: 'a'.repeat(40) },
  commits: [{ id: 'a'.repeat(40), parents: [], subject: 'First notes' }],
  labels: [],
  staged: [{ path: 'notes.txt', change: 'modified' }],
  changed: [{ path: '<img src=x onerror="window.hacked=1">', change: 'untracked' }],
  tracked: [{ path: 'notes.txt' }, { path: 'plan.txt' }],
  stashes: 2,
};

// Each row's name and words
const rows = () => screen.getAllByRole('listitem').map((li) => li.textContent);

beforeEach(() => localStorage.clear());

describe('RepoPanel', () => {
  it('lists the files with where each one is, and the branch', () => {
    render(<RepoPanel repo={repo} />);
    expect(rows()).toEqual([
      '<img src=x onerror="window.hacked=1">untracked',
      'notes.txtstaged',
      'plan.txtcommitted',
    ]);
    expect(screen.getByText('main')).toBeInTheDocument();
  });

  it('leaves the history to the terminal', () => {
    const { container } = render(<RepoPanel repo={repo} />);
    expect(screen.queryByText('First notes')).toBeNull();
    expect(container.textContent).not.toContain('aaaaaaa');
  });

  it('shows what the repository says as text, never as HTML', () => {
    const { container } = render(<RepoPanel repo={{ ...repo, head: { branch: '<b>x</b>' } }} />);
    expect(screen.getByText('<b>x</b>')).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('b')).toBeNull();
  });

  it('says when HEAD is on no branch', () => {
    render(<RepoPanel repo={{ ...repo, head: { commit: 'a'.repeat(40) } }} />);
    expect(screen.getByText('detached HEAD')).toBeInTheDocument();
  });

  it('says when there are no files yet, and when the limits left some out', () => {
    const { rerender } = render(
      <RepoPanel repo={{ ...repo, staged: [], changed: [], tracked: [] }} />,
    );
    expect(screen.getByText('No files yet.')).toBeInTheDocument();
    rerender(<RepoPanel repo={{ ...repo, cut: { files: true } }} />);
    expect(screen.getByText('Only 50 files are listed.')).toBeInTheDocument();
  });

  it('says that a folder of Git’s own files has none to list', () => {
    render(<RepoPanel repo={{ ...repo, staged: [], changed: [], tracked: undefined }} />);
    expect(
      screen.getByText("This folder holds Git's own files, so there is nothing to list here."),
    ).toBeInTheDocument();
    expect(screen.queryByText('No files yet.')).toBeNull();
  });

  it('says when the folder has no repository, or it couldn’t be read', () => {
    const { rerender } = render(<RepoPanel repo={{ kind: 'none' }} />);
    expect(screen.getByText("This folder isn't in a Git repository.")).toBeInTheDocument();
    rerender(<RepoPanel repo={{ kind: 'unreadable' }} />);
    expect(screen.getByText("The repository couldn't be read this time.")).toBeInTheDocument();
  });

  it('folds away from the keyboard, and stays folded', () => {
    const { unmount } = render(<RepoPanel repo={repo} />);
    const hide = screen.getByRole('button', { name: 'Hide the files' });
    expect(hide).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(hide);
    expect(screen.queryByText('plan.txt')).toBeNull();
    unmount();
    render(<RepoPanel repo={repo} />);
    expect(screen.getByRole('button', { name: 'Show the files' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
