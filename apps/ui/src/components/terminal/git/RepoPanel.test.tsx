import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import type { GitRepo } from '@cyberstars/shared/terminal';
import { RepoPanel } from './RepoPanel';

const a = 'a'.repeat(40);
const b = 'b'.repeat(40);

const repo: GitRepo = {
  kind: 'repo',
  head: { branch: 'main', commit: b },
  commits: [
    { id: b, parents: [a], subject: '<img src=x onerror="window.hacked=1">' },
    { id: a, parents: [], subject: 'First notes' },
  ],
  labels: [
    { name: 'main', kind: 'branch', commit: b },
    { name: '<b>idea</b>', kind: 'branch', commit: a },
  ],
  staged: [{ path: 'notes.txt', change: 'modified' }],
  changed: [{ path: 'new.txt', change: 'untracked' }],
  stashes: 2,
};

beforeEach(() => localStorage.clear());

describe('RepoPanel', () => {
  it('draws the commits, their labels and the three places', () => {
    render(<RepoPanel repo={repo} />);
    expect(screen.getByText('First notes')).toBeInTheDocument();
    expect(screen.getByText('bbbbbbb')).toBeInTheDocument();
    expect(screen.getByText('HEAD →')).toBeInTheDocument();
    expect(screen.getByText('notes.txt')).toBeInTheDocument();
    expect(screen.getByText('new.txt')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('shows what the repository says as text, never as HTML', () => {
    const { container } = render(<RepoPanel repo={repo} />);
    expect(screen.getByText('<img src=x onerror="window.hacked=1">')).toBeInTheDocument();
    expect(screen.getAllByText('<b>idea</b>').length).toBeGreaterThan(0);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('b')).toBeNull();
  });

  it('marks a detached HEAD', () => {
    render(<RepoPanel repo={{ ...repo, head: { commit: a } }} />);
    expect(screen.getByTitle(/HEAD is detached/)).toHaveTextContent('HEAD');
  });

  it('leaves out HEAD when its commit is past the ones drawn', () => {
    const { container } = render(
      <RepoPanel repo={{ ...repo, head: { commit: 'c'.repeat(40) } }} />,
    );
    expect(screen.queryByTitle(/HEAD is detached/)).toBeNull();
    expect(container.innerHTML).not.toContain('NaN');
  });

  it('keeps names cut to the same text apart', () => {
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const cut = 'feature/add-the-login-form-with-email-and-password-validati…';
    render(
      <RepoPanel
        repo={{
          ...repo,
          labels: [
            { name: cut, kind: 'branch', commit: a },
            { name: cut, kind: 'branch', commit: b },
          ],
          changed: [
            { path: 'docs/long…', change: 'untracked' },
            { path: 'docs/long…', change: 'untracked' },
          ],
        }}
      />,
    );
    expect(errors.mock.calls.flat().join()).not.toMatch(/same key/);
    errors.mockRestore();
  });

  it('says when the folder has no repository, or it couldn’t be read', () => {
    const { rerender } = render(<RepoPanel repo={{ kind: 'none' }} />);
    expect(screen.getByText("This folder isn't in a Git repository.")).toBeInTheDocument();
    rerender(<RepoPanel repo={{ kind: 'unreadable' }} />);
    expect(screen.getByText("The repository couldn't be drawn this time.")).toBeInTheDocument();
  });

  it('draws the remote apart, and says what the limits left out', () => {
    render(
      <RepoPanel
        repo={{
          ...repo,
          remote: {
            name: 'origin',
            commits: [{ id: a, parents: [], subject: 'Pushed' }],
            labels: [],
          },
          cut: { commits: true },
        }}
      />,
    );
    expect(screen.getByText('origin, the remote')).toBeInTheDocument();
    expect(screen.getByText('Pushed')).toBeInTheDocument();
    expect(screen.getByText('Only the newest 200 commits are drawn.')).toBeInTheDocument();
  });

  it('folds away from the keyboard, and stays folded', () => {
    const { unmount } = render(<RepoPanel repo={repo} />);
    const hide = screen.getByRole('button', { name: 'Hide the repository' });
    expect(hide).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(hide);
    expect(screen.queryByText('First notes')).toBeNull();
    unmount();
    render(<RepoPanel repo={repo} />);
    expect(screen.getByRole('button', { name: 'Show the repository' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });
});
