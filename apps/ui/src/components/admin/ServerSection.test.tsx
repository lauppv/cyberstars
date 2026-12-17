import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import type { AdminServerDTO, ServerPoint } from '@cyberstars/shared/server';

const getServerHealth = vi.fn();
vi.mock('../../services/adminService', () => ({ getServerHealth }));

const { ServerSection } = await import('./ServerSection');

const FIVE_MIN = 5 * 60 * 1000;
const from = Date.UTC(2026, 11, 16, 12, 5);

function point(i: number, over: Partial<ServerPoint> = {}): ServerPoint {
  return {
    t: from + i * FIVE_MIN,
    cpu: 20,
    memory: 60,
    load: 0.5,
    disk: 30,
    stallMs: 4,
    busyPeak: 1,
    turnedAway: 0,
    ...over,
  };
}

const dto: AdminServerDTO = {
  range: 24,
  bucketMinutes: 5,
  from,
  to: from + 287 * FIVE_MIN,
  points: Array.from({ length: 288 }, (_, i) => point(i)),
  starts: [from + 100 * FIVE_MIN],
  counters: { cpuHigh: 2, stalls: 3, downMinutes: 7, starts: 1, turnedAway: 5, busyPeak: 4 },
  cores: 1,
  maxBusy: 4,
  since: from,
};

beforeEach(() => {
  getServerHealth.mockReset().mockResolvedValue(dto);
});

describe('ServerSection', () => {
  it('counts what happened and charts each measure', async () => {
    render(<ServerSection className="" reload={0} />);
    const counters = (await screen.findByText('CPU above 90% for 10+ min')).closest('ul')!;
    expect(
      within(counters)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual([
      '2CPU above 90% for 10+ min',
      '3API stalls of 1 s or more',
      '7Minutes with the API down',
      '1API starts',
      '5Runs turned away',
      '4/4Most sandboxes busy',
    ]);
    for (const name of [
      'CPU in use (%)',
      'Memory in use (%)',
      'Load over 1 minute (1 core)',
      'Disk in use (%)',
      'Longest API stall (ms)',
      'Busy sandboxes, of 4',
      'Runs turned away, server busy',
    ])
      expect(screen.getByRole('img', { name })).toBeInTheDocument();
    expect(screen.getByText(/A dashed line marks when the API started/)).toBeInTheDocument();
    expect(getServerHealth).toHaveBeenCalledWith(24, false);
  });

  it('asks for another range, and fresh numbers on Refresh', async () => {
    const { rerender } = render(<ServerSection className="" reload={0} />);
    await screen.findByText('API starts');
    fireEvent.click(screen.getByRole('button', { name: '7 days' }));
    await waitFor(() => expect(getServerHealth).toHaveBeenLastCalledWith(168, false));
    rerender(<ServerSection className="" reload={1} />);
    await waitFor(() => expect(getServerHealth).toHaveBeenLastCalledWith(168, true));
  });

  it('says nothing was measured yet before the first minute', async () => {
    getServerHealth.mockResolvedValue({ ...dto, since: null, starts: [] });
    render(<ServerSection className="" reload={0} />);
    expect(await screen.findByText(/Nothing measured yet/)).toBeInTheDocument();
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('says when the numbers could not be loaded', async () => {
    getServerHealth.mockRejectedValue(new Error('nope'));
    render(<ServerSection className="" reload={0} />);
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load these numbers");
  });
});
