import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

const getUpdates = vi.fn();
vi.mock('../../services/updatesService', () => ({ getUpdates }));

const { UpdateLine } = await import('./UpdateLine');

const update = (id: number, title: string) => ({
  id,
  day: '2026-12-16',
  icon: 'terminal',
  color: '#FCC624',
  title: { en: title, ro: title },
  text: { en: `About ${title}.`, ro: `Despre ${title}.` },
});

beforeEach(() => {
  getUpdates.mockReset();
});

describe('UpdateLine', () => {
  it('shows only the newest update and opens it on a click', async () => {
    getUpdates.mockResolvedValue([update(2, 'More Linux'), update(1, 'Older news')]);
    render(<UpdateLine className="" />);
    fireEvent.click(await screen.findByRole('button', { name: /More Linux/ }));
    expect(screen.queryByText('Older news')).toBeNull();
    expect(screen.getByRole('dialog')).toHaveTextContent('About More Linux.');
  });

  it('shows nothing when there is no update or they fail to load', async () => {
    getUpdates.mockResolvedValue([]);
    const { container, unmount } = render(<UpdateLine className="" />);
    await waitFor(() => expect(getUpdates).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
    unmount();

    getUpdates.mockRejectedValue(new Error('down'));
    const failed = render(<UpdateLine className="" />);
    await waitFor(() => expect(getUpdates).toHaveBeenCalledTimes(2));
    expect(failed.container).toBeEmptyDOMElement();
  });
});
