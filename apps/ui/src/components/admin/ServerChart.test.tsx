import { describe, it, expect } from 'vitest';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import type { ServerPoint } from '@cyberstars/shared/server';
import { ServerChart } from './ServerChart';
import { serverTicks } from './serverTicks';

const FIVE_MIN = 5 * 60 * 1000;
const from = new Date(2026, 11, 17, 9, 0).getTime();

const cpu = [10, 30, null, null, 50, null, 70];
const points: ServerPoint[] = cpu.map((v, i) => ({
  t: from + i * FIVE_MIN,
  cpu: v,
  memory: v,
  load: v,
  disk: v,
  stallMs: v,
  busyPeak: v,
  turnedAway: v,
}));

function Chart(props: Partial<ComponentProps<typeof ServerChart>>) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <ServerChart
      points={points}
      field="cpu"
      title="CPU in use (%)"
      format={(v) => `${v}%`}
      top={100}
      starts={[from + 4 * FIVE_MIN]}
      bucketMinutes={5}
      active={active}
      onActive={setActive}
      {...props}
    />
  );
}

describe('ServerChart', () => {
  it('breaks the line where nothing was measured and dots a point alone', () => {
    render(<Chart />);
    const svg = screen.getByRole('img', { name: 'CPU in use (%)' });
    expect(svg.querySelectorAll('polyline')).toHaveLength(1);
    // 50 and 70 each stand alone
    expect(svg.querySelectorAll('circle')).toHaveLength(2);
  });

  it('marks where the API started', () => {
    render(<Chart />);
    const svg = screen.getByRole('img', { name: 'CPU in use (%)' });
    expect(svg.querySelectorAll('[data-start]')).toHaveLength(1);
  });

  it('reads out the point picked with the keys, and says when it was not measured', () => {
    render(<Chart />);
    const svg = screen.getByRole('img', { name: 'CPU in use (%)' });
    // From the last point, 70, one back to a bucket with nothing in it
    fireEvent.keyDown(svg, { key: 'ArrowLeft' });
    expect(screen.getByRole('status')).toHaveTextContent('Not measured');
    fireEvent.keyDown(svg, { key: 'ArrowLeft' });
    expect(screen.getByRole('status')).toHaveTextContent('50%');
  });

  it('puts a share on a fixed axis to 100 and anything else on one that clears it', () => {
    const { unmount } = render(<Chart />);
    expect(screen.getByText('100')).toBeInTheDocument();
    unmount();
    render(<Chart top={undefined} title="Load" />);
    expect(screen.getByText('80')).toBeInTheDocument();
    expect(screen.queryByText('100')).toBeNull();
  });
});

describe('serverTicks', () => {
  it('names the hours over a day, fewer when the chart is narrow', () => {
    const day = Array.from({ length: 288 }, (_, i) => ({ t: from + i * FIVE_MIN }));
    const wide = serverTicks(day, 5, 1200, 'en-GB');
    expect(wide.slice(0, 3).map((l) => l.label)).toEqual(['09:00', '10:00', '11:00']);
    // 300 px leaves 12.5 px an hour, so a time every 4 hours
    const narrow = serverTicks(day, 5, 300, 'en-GB');
    expect(narrow.length).toBeLessThan(wide.length);
    expect(narrow.map((l) => l.label).slice(0, 2)).toEqual(['12:00', '16:00']);
  });

  it('names the midnights over a week', () => {
    const start = new Date(2026, 11, 10, 0, 0).getTime();
    const week = Array.from({ length: 336 }, (_, i) => ({ t: start + i * 30 * 60 * 1000 }));
    const labels = serverTicks(week, 30, 1200, 'en-GB').map((l) => l.label);
    expect(labels).toEqual(['10 Dec', '11 Dec', '12 Dec', '13 Dec', '14 Dec', '15 Dec', '16 Dec']);
  });

  it('names each day at its first point when no point falls on midnight', () => {
    // 2-hour points from 01:00, as in Romania in summer (UTC+3, even UTC hours)
    const start = new Date(2026, 6, 1, 1, 0).getTime();
    const month = Array.from({ length: 36 }, (_, i) => ({ t: start + i * 2 * 60 * 60 * 1000 }));
    const ticks = serverTicks(month, 120, 1200, 'en-GB');
    expect(ticks.map((l) => l.label)).toEqual(['2 Jul', '3 Jul']);
    expect(ticks.map((l) => new Date(month[l.i].t).getHours())).toEqual([1, 1]);
  });
});
