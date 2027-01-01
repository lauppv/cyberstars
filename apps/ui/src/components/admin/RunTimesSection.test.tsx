import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import type { AdminRunTimesDTO } from '@cyberstars/shared/runTimes';

const getRunTimes = vi.fn();
vi.mock('../../services/adminService', () => ({ getRunTimes }));

const { RunTimesSection } = await import('./RunTimesSection');

const wait = { avg: 12, p95: 40 };
const dto: AdminRunTimesDTO = {
  range: 24,
  runs: [
    {
      language: null,
      count: 30,
      wait,
      compile: { avg: 950, p95: 1480 },
      run: { avg: 210, p95: 999 },
    },
    { language: 'java', count: 30, wait, compile: { avg: 950, p95: 1480 }, run: null },
  ],
  tests: [{ language: null, count: 8, wait, compile: null, run: { avg: 4210, p95: 12000 } }],
};

const cells = (table: HTMLElement) =>
  within(table)
    .getAllByRole('row')
    .map((row) => [...row.children].map((cell) => cell.textContent?.replaceAll('\u00a0', ' ')));

beforeEach(() => {
  getRunTimes.mockReset().mockResolvedValue(dto);
});

describe('RunTimesSection', () => {
  it('shows each average over its 95%, Run and Run Tests apart', async () => {
    render(<RunTimesSection className="" reload={0} />);
    expect(cells(await screen.findByRole('table', { name: 'Run' }))).toEqual([
      ['Language', 'Runs', 'Until it starts', 'Compile', 'Run'],
      ['All', '30', '12 ms95% under 40 ms', '950 ms95% under 1.5 s', '210 ms95% under 999 ms'],
      ['Java', '30', '12 ms95% under 40 ms', '950 ms95% under 1.5 s', '–'],
    ]);
    expect(cells(screen.getByRole('table', { name: 'Run Tests' }))).toEqual([
      ['Language', 'Runs', 'In line', 'To the verdict'],
      ['All', '8', '12 ms95% under 40 ms', '4.2 s95% under 12 s'],
    ]);
  });

  it('asks again for another range and on Refresh', async () => {
    const { rerender } = render(<RunTimesSection className="" reload={0} />);
    await screen.findByRole('table', { name: 'Run' });
    fireEvent.click(screen.getByRole('button', { name: '7 days' }));
    await waitFor(() => expect(getRunTimes).toHaveBeenLastCalledWith(168));
    rerender(<RunTimesSection className="" reload={1} />);
    await waitFor(() => expect(getRunTimes).toHaveBeenCalledTimes(3));
  });

  it('says so when nothing ran yet, and when the numbers fail to load', async () => {
    getRunTimes.mockResolvedValueOnce({ range: 24, runs: [], tests: [] });
    const { rerender } = render(<RunTimesSection className="" reload={0} />);
    expect(await screen.findAllByText('No data yet')).toHaveLength(2);
    getRunTimes.mockRejectedValueOnce(new Error('500'));
    rerender(<RunTimesSection className="" reload={1} />);
    expect(await screen.findByRole('alert')).toBeInTheDocument();
  });
});
