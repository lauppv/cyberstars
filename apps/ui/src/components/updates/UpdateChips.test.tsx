import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import i18n from 'i18next';
import { Globe, Search } from 'lucide-react';
import type { Update } from '../../constants/updates';

const h = vi.hoisted(() => ({ updates: [] as Update[] }));
vi.mock('../../constants/updates', () => ({ recentUpdates: () => h.updates }));

import { UpdateChips } from './UpdateChips';

const update = (title: string, text: string, icon = Globe): Update => ({
  date: '2026-12-08',
  icon,
  color: '#EC4899',
  title: { en: title, ro: `${title} RO` },
  text: { en: text, ro: `${text} RO` },
});

beforeEach(() => {
  h.updates = [
    update('Web Development in Romanian', 'The whole course.\n\nAll 9 parts.'),
    update('Search in Messages', 'Find a conversation by name.', Search),
  ];
});

describe('UpdateChips', () => {
  it('shows nothing when no update is recent', () => {
    h.updates = [];
    const { container } = render(<UpdateChips />);
    expect(container).toBeEmptyDOMElement();
  });

  it('gives each recent update a chip with New before its title, newest first', () => {
    render(<UpdateChips />);
    const chips = within(screen.getByRole('group', { name: 'Updates' })).getAllByRole('button');
    expect(chips.map((c) => c.textContent)).toEqual([
      'NewWeb Development in Romanian',
      'NewSearch in Messages',
    ]);
  });

  it("shows a chip's title in Romanian on a Romanian page", async () => {
    await i18n.changeLanguage('ro');
    render(<UpdateChips />);
    expect(screen.getByRole('button', { name: /Search in Messages RO/ })).toBeInTheDocument();
    await i18n.changeLanguage('en');
  });

  it('opens the update on a click, whole, and closes it with Escape, its X or a click beside it', () => {
    render(<UpdateChips />);
    const chip = screen.getByRole('button', { name: /Web Development in Romanian/ });
    fireEvent.click(chip);
    const dialog = screen.getByRole('dialog', { name: 'Web Development in Romanian' });
    expect(dialog).toHaveTextContent('The whole course.');
    expect(dialog).toHaveTextContent('All 9 parts.');
    expect(dialog).toHaveTextContent('8 Dec');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(chip);
    fireEvent.click(screen.getByLabelText('Close'));
    expect(screen.queryByRole('dialog')).toBeNull();

    fireEvent.click(chip);
    fireEvent.mouseDown(screen.getByRole('dialog'));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByRole('dialog').parentElement!);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
