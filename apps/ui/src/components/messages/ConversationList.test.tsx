import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import type { ConversationDTO } from '@cyberstars/shared/messages';
import { ConversationList } from './ConversationList';

function conversation(id: number, name: string): ConversationDTO {
  return {
    id,
    other: { id: id + 100, name, avatarUrl: null, staff: false },
    lastMessage: null,
    unreadCount: 0,
    updatedAt: '2026-07-17T10:00:00.000Z',
  };
}

const people = [
  conversation(1, 'Ștefan Pop'),
  conversation(2, 'Ana Ionescu'),
  conversation(3, 'Mihai Ştirbu'),
  conversation(4, 'Ben Carter'),
];

function renderList(conversations = people, onSelect = vi.fn()) {
  render(
    <MemoryRouter>
      <ConversationList
        conversations={conversations}
        selectedId={null}
        currentUserId={1}
        onSelect={onSelect}
      />
    </MemoryRouter>,
  );
  return onSelect;
}

function search(text: string) {
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search by name' }), {
    target: { value: text },
  });
}

// The names on the conversation rows, in order (the clear button is no row)
function names() {
  return screen
    .queryAllByRole('button')
    .filter((b) => b.getAttribute('aria-label') !== 'Clear search')
    .map((b) => b.querySelector('span')?.textContent);
}

describe('ConversationList search', () => {
  it('filters by name as you type, ignoring case and accents', () => {
    renderList();
    search('STEF');
    expect(names()).toEqual(['Ștefan Pop']);
    // ş with a cedilla, as older keyboards write it, reads the same
    search('stir');
    expect(names()).toEqual(['Mihai Ştirbu']);
    // and either one typed finds the other
    search('Știrbu');
    expect(names()).toEqual(['Mihai Ştirbu']);
    search('ştef');
    expect(names()).toEqual(['Ștefan Pop']);
    search('  ana ');
    expect(names()).toEqual(['Ana Ionescu']);
  });

  it('shows the whole list again once the box is cleared', () => {
    renderList();
    search('ben');
    expect(names()).toEqual(['Ben Carter']);
    search('');
    expect(names()).toEqual(['Ștefan Pop', 'Ana Ionescu', 'Mihai Ştirbu', 'Ben Carter']);
  });

  it('clears with its X, which gives the box the focus back, or with Escape', () => {
    renderList();
    expect(screen.queryByRole('button', { name: 'Clear search' })).toBeNull();
    search('ben');
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(screen.getByRole('searchbox')).toHaveFocus();
    expect(names()).toHaveLength(4);

    search('ana');
    fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Escape' });
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(names()).toHaveLength(4);
  });

  it('says so when nobody matches', () => {
    renderList();
    search('zoe');
    expect(names()).toEqual([]);
    expect(screen.getByText('No one found')).toBeInTheDocument();
  });

  it('opens a conversation picked from the filtered list', () => {
    const onSelect = renderList();
    search('mihai');
    fireEvent.click(screen.getByRole('button', { name: /Mihai Ştirbu/ }));
    expect(onSelect).toHaveBeenCalledWith(3);
  });

  it('has no search box while there are no conversations', () => {
    renderList([]);
    expect(screen.queryByRole('searchbox')).toBeNull();
    expect(screen.getByText('No conversations yet')).toBeInTheDocument();
  });
});
