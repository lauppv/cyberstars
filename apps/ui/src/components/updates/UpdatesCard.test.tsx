import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Globe, Search } from 'lucide-react';
import type { Update } from '../../constants/updates';

const h = vi.hoisted(() => ({ updates: [] as Update[] }));
vi.mock('../../constants/updates', () => ({ recentUpdates: () => h.updates }));

import { UpdatesCard } from './UpdatesCard';

const update = (title: string, text: string, icon = Globe): Update => ({
  date: '2026-12-08',
  icon,
  color: '#EC4899',
  title: { en: title, ro: `${title} RO` },
  text: { en: text, ro: `${text} RO` },
});

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
  h.updates = [
    update('Web Development in Romanian', 'The whole course.\n\nAll 9 parts.'),
    update('Search in Messages', 'Find a conversation by name.', Search),
  ];
});

describe('UpdatesCard', () => {
  it('says there is nothing new, with no New mark, when no update is recent', () => {
    h.updates = [];
    render(<UpdatesCard />);
    expect(screen.getByText('Nothing new in the last 7 days.')).toBeInTheDocument();
    expect(screen.queryByText('New')).toBeNull();
    expect(screen.queryByLabelText('Next')).toBeNull();
  });

  it('shows the first update with New and where it stands', () => {
    render(<UpdatesCard />);
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Previous')).toBeDisabled();
    expect(screen.getByText('All 9 parts.')).toBeInTheDocument();
  });

  it('turns to the next update with the arrow, the dots and a swipe', () => {
    render(<UpdatesCard />);
    fireEvent.click(screen.getByLabelText('Next'));
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    expect(screen.getByLabelText('Next')).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Web Development in Romanian' }));
    expect(screen.getByText('1 / 2')).toBeInTheDocument();

    // The shown update's box comes before its dot
    const [viewport] = screen.getAllByRole('button', { name: 'Web Development in Romanian' });
    viewport.setPointerCapture = () => {};
    fireEvent.pointerDown(viewport, { clientX: 200, pointerId: 1 });
    fireEvent.pointerMove(viewport, { clientX: 100, pointerId: 1 });
    fireEvent.pointerUp(viewport, { clientX: 100, pointerId: 1 });
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    // The click a swipe ends in opens nothing
    fireEvent.click(viewport);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens the shown update on a click and closes it with Escape', () => {
    render(<UpdatesCard />);
    fireEvent.click(screen.getByText('The whole course.'));
    const dialog = screen.getByRole('dialog', { name: 'Web Development in Romanian' });
    expect(dialog).toHaveTextContent('All 9 parts.');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('opens nothing when an arrow is pressed', () => {
    render(<UpdatesCard />);
    fireEvent.click(screen.getByLabelText('Next'));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
