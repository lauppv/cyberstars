import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import type { UpdateDTO, UpdateIcon } from '@cyberstars/shared/updates';
import { UpdatesCarousel } from './UpdatesCarousel';

const update = (id: number, title: string, text: string, icon: UpdateIcon = 'web'): UpdateDTO => ({
  id,
  day: '2026-12-08',
  icon,
  color: '#EC4899',
  title: { en: title, ro: `${title} RO` },
  text: { en: text, ro: `${text} RO` },
});

const updates = [
  update(2, 'Web Development in Romanian', 'The whole course.\n\nAll 9 parts.'),
  update(1, 'Search in Messages', 'Find a conversation by name.', 'search'),
];
// Which update the card shows: the dot that is current, counted from 1
const shown = () =>
  screen
    .getAllByRole('button')
    .filter((b) => b.hasAttribute('aria-current'))
    .findIndex((b) => b.getAttribute('aria-current') === 'true') + 1;

const show = (list = updates, lang: 'en' | 'ro' = 'en') =>
  render(<UpdatesCarousel updates={list} lang={lang} empty="Nothing new." />);

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
});

describe('UpdatesCarousel', () => {
  it('says what it was given, with no New mark, when there is no update', () => {
    show([]);
    expect(screen.getByText('Nothing new.')).toBeInTheDocument();
    expect(screen.queryByText('New')).toBeNull();
    expect(screen.queryByLabelText('Next')).toBeNull();
  });

  it('shows the first update with New, its dot current', () => {
    show();
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(shown()).toBe(1);
    expect(screen.getByLabelText('Previous')).toBeDisabled();
    expect(screen.getByText('All 9 parts.')).toBeInTheDocument();
  });

  it('turns to the next update with the arrow, the dots and a swipe', () => {
    show();
    fireEvent.click(screen.getByLabelText('Next'));
    expect(shown()).toBe(2);
    expect(screen.getByLabelText('Next')).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Web Development in Romanian' }));
    expect(shown()).toBe(1);

    // The shown update's box comes before its dot
    const [viewport] = screen.getAllByRole('button', { name: 'Web Development in Romanian' });
    viewport.setPointerCapture = () => {};
    fireEvent.pointerDown(viewport, { clientX: 200, pointerId: 1 });
    fireEvent.pointerMove(viewport, { clientX: 100, pointerId: 1 });
    fireEvent.pointerUp(viewport, { clientX: 100, pointerId: 1 });
    expect(shown()).toBe(2);
    // The click a swipe ends in opens nothing
    fireEvent.click(viewport);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the shown update on a click and closes it with Escape', () => {
    show();
    fireEvent.click(screen.getByText('The whole course.'));
    const dialog = screen.getByRole('dialog', { name: 'Web Development in Romanian' });
    expect(dialog).toHaveTextContent('All 9 parts.');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens nothing when an arrow is pressed', () => {
    show();
    fireEvent.click(screen.getByLabelText('Next'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('writes the update and its day in the language asked for', () => {
    show([updates[0]], 'ro');
    expect(screen.getByText('Web Development in Romanian RO')).toBeInTheDocument();
    expect(screen.getByText('8 dec.')).toBeInTheDocument();
  });
});
