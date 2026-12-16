import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';

const getUpdates = vi.fn();
vi.mock('../../services/updatesService', () => ({ getUpdates }));

const { UpdatesCard } = await import('./UpdatesCard');

beforeEach(() => {
  getUpdates.mockReset();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    },
  );
});

describe('UpdatesCard', () => {
  it('shows the updates once they load, and claims nothing before', async () => {
    getUpdates.mockResolvedValue([
      {
        id: 1,
        day: '2026-12-16',
        icon: 'terminal',
        color: '#FCC624',
        title: { en: 'More Linux', ro: 'Mai mult Linux' },
        text: { en: 'Now 87 lessons.', ro: 'Acum 87 de lecții.' },
      },
    ]);
    render(<UpdatesCard />);
    expect(screen.getByText('Updates')).toBeInTheDocument();
    expect(screen.queryByText('Nothing new in the last 14 days.')).toBeNull();
    expect(await screen.findByText('Now 87 lessons.')).toBeInTheDocument();
  });

  it('says there is nothing new only when there is nothing', async () => {
    getUpdates.mockResolvedValue([]);
    render(<UpdatesCard />);
    expect(await screen.findByText('Nothing new in the last 14 days.')).toBeInTheDocument();
  });

  it('says so when they could not be loaded', async () => {
    getUpdates.mockRejectedValue(new Error('down'));
    render(<UpdatesCard />);
    expect(await screen.findByText("The updates couldn't be loaded.")).toBeInTheDocument();
  });
});
