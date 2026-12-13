import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const h = vi.hoisted(() => ({
  auth: { user: null as null | { id: number; avatarUrl: string | null } },
}));
vi.mock('../../../context/AuthContext', () => ({ useAuth: () => h.auth }));

import { GitFilm } from './GitFilm';
import { TeamChat } from './TeamChat';
import { TeamCard } from './TeamCard';
import type { Film } from './parseFilm';

const places: Film = {
  kind: 'places',
  steps: [
    { caption: 'You changed it.', folder: ['index.html'], staged: [], history: ['Start'] },
    {
      caption: 'Now it waits for the commit.',
      command: 'git add index.html',
      folder: ['index.html'],
      staged: ['index.html'],
      history: ['Start'],
    },
  ],
};

describe('GitFilm', () => {
  it('turns step by step, saying each caption and lighting what is new', () => {
    const { container } = render(<GitFilm film={places} />);
    expect(screen.getByText('You changed it.')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Previous/ })).toHaveProperty('disabled', true);
    expect(container.querySelector('[data-new]')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Next/ }));
    expect(screen.getByText('Now it waits for the commit.')).toBeTruthy();
    expect(screen.getByText('$ git add index.html')).toBeTruthy();
    expect(screen.getByText('2 / 2')).toBeTruthy();
    expect([...container.querySelectorAll('[data-new]')].map((li) => li.textContent)).toEqual([
      'index.html',
    ]);
    expect(screen.getByRole('button', { name: /Next/ })).toHaveProperty('disabled', true);
  });

  it('says the places in words for a screen reader', () => {
    render(<GitFilm film={places} />);
    expect(
      screen.getByText('Work folder: index.html. Staging area: nothing. History: Start.'),
    ).toBeTruthy();
  });

  it('draws a history film with the picture in words', () => {
    const picture = {
      commits: [{ id: 'c1', parents: [], subject: 'Start' }],
      labels: [{ name: 'main', kind: 'branch' as const, commit: 'c1' }],
      head: { branch: 'main', commit: 'c1' },
    };
    render(
      <GitFilm
        film={{
          kind: 'repo',
          steps: [
            { caption: 'First.', picture },
            { caption: 'Same.', picture },
          ],
        }}
      />,
    );
    expect(screen.getByText(/Commits, newest first: Start \(HEAD on main\)/)).toBeTruthy();
  });
});

describe('TeamChat', () => {
  beforeEach(() => {
    h.auth = { user: null };
  });

  it('shows each message with its sender, the student’s own as You', () => {
    const { container } = render(
      <TeamChat
        messages={[
          { from: 'maya', text: 'Run `git log` first.' },
          { from: 'you', text: 'Done.' },
        ]}
      />,
    );
    expect(screen.getByText('Maya Thompson')).toBeTruthy();
    expect(screen.getByText('git log').tagName).toBe('CODE');
    expect(container.querySelector('[data-from="you"]')?.textContent).toContain('Done.');
  });

  it('draws a teammate’s portrait, and the student’s own avatar once signed in', () => {
    const messages = [
      { from: 'oliver' as const, text: 'Hi.' },
      { from: 'you' as const, text: 'Hello.' },
    ];
    const { container, rerender } = render(<TeamChat messages={messages} />);
    expect(container.querySelector('[data-from="oliver"] [data-face="oliver"]')).toBeTruthy();
    // A guest is You in words
    expect(container.querySelector('[data-from="you"]')?.textContent).toContain('You');
    h.auth = { user: { id: 7, avatarUrl: null } };
    rerender(<TeamChat messages={[...messages]} />);
    expect(container.querySelector('[data-from="you"] [data-testid="identicon"]')).toBeTruthy();
  });
});

describe('TeamCard', () => {
  it('lists the whole team with roles and countries', () => {
    render(<TeamCard />);
    expect(screen.getAllByRole('listitem')).toHaveLength(6);
    expect(screen.getByText('Lukas Weber')).toBeTruthy();
    expect(screen.getByText('Releases and servers · Germany')).toBeTruthy();
    // Six different faces
    const faces = [...document.querySelectorAll('[data-face]')].map((f) =>
      f.getAttribute('data-face'),
    );
    expect(new Set(faces).size).toBe(6);
  });
});
