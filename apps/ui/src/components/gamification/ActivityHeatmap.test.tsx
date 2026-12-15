import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ActivityHeatmap } from './ActivityHeatmap';
import { localDateStr } from './heatmap-utils';

// The step a day's cell is painted with, from the first to the brightest
const STEPS = ['#293f54', '#41617e', '#5e84a8', '#7eadd8', '#b2d5f7'];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return localDateStr(d);
}

function cell(count: number): HTMLElement {
  return screen.getByTitle(new RegExp(`: ${count} lessons?$`));
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 9, 21, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

describe('ActivityHeatmap', () => {
  it('gives the busiest day the brightest step, however few lessons it had', () => {
    render(
      <ActivityHeatmap
        activityCounts={{
          [daysAgo(0)]: { lesson: 6 },
          [daysAgo(1)]: { lesson: 3 },
          [daysAgo(2)]: { lesson: 1 },
        }}
      />,
    );
    expect(cell(6)).toHaveStyle({ background: STEPS[4] });
    expect(cell(3)).toHaveStyle({ background: STEPS[2] });
    expect(cell(1)).toHaveStyle({ background: STEPS[0] });
  });

  it('scales the same way when the busiest day had a hundred', () => {
    render(
      <ActivityHeatmap
        activityCounts={{
          [daysAgo(0)]: { lesson: 100 },
          [daysAgo(1)]: { lesson: 6 },
          [daysAgo(2)]: { lesson: 61 },
        }}
      />,
    );
    expect(cell(100)).toHaveStyle({ background: STEPS[4] });
    expect(cell(6)).toHaveStyle({ background: STEPS[0] });
    expect(cell(61)).toHaveStyle({ background: STEPS[3] });
  });

  it('counts the last three months and leaves older days out', () => {
    render(
      <ActivityHeatmap
        activityCounts={{ [daysAgo(10)]: { lesson: 2 }, [daysAgo(100)]: { lesson: 5 } }}
      />,
    );
    expect(screen.getByText(/active day in the last 3 months/)).toBeInTheDocument();
    expect(screen.queryByTitle(/: 5 lessons$/)).not.toBeInTheDocument();
    // A whole week per column, Monday to Sunday, from the week of 22 July:
    // 14 columns of 7 days after the 7 day labels
    const grid = screen.getByTitle(/: 2 lessons$/).parentElement!;
    expect(grid.children).toHaveLength(7 + 14 * 7);
  });

  it('names each kind done that day and paints the day by all of them', () => {
    render(
      <ActivityHeatmap
        activityCounts={{
          [daysAgo(0)]: { lesson: 2, algo: 1, recap: 1 },
          [daysAgo(1)]: { recap: 1 },
          [daysAgo(2)]: { lesson: 4 },
        }}
      />,
    );
    expect(screen.getByTitle(/: 2 lessons · 1 algorithm · 1 recap$/)).toHaveStyle({
      background: STEPS[4],
    });
    expect(screen.getByTitle(/: 1 recap$/)).toHaveStyle({ background: STEPS[1] });
    expect(cell(4)).toHaveStyle({ background: STEPS[4] });
  });

  it('shows six steps in the legend', () => {
    const { container } = render(<ActivityHeatmap activityCounts={{}} />);
    expect(container.querySelectorAll('.w-3.h-3')).toHaveLength(6);
    expect(screen.getByText(/active days in the last 3 months/)).toBeInTheDocument();
  });

  it('draws the days as dots without a panel on the dashboard, the brightest glowing', () => {
    const counts = { [daysAgo(1)]: { lesson: 4 }, [daysAgo(2)]: { lesson: 1 } };
    const { container, unmount } = render(<ActivityHeatmap activityCounts={counts} dots />);
    expect(container.querySelector('.panel')).toBeNull();
    expect(cell(4).className).toContain('rounded-full');
    expect(cell(4).style.boxShadow).toContain('8px');
    expect(cell(1).style.boxShadow).toBe('');
    unmount();

    const boxed = render(<ActivityHeatmap activityCounts={counts} />);
    expect(boxed.container.querySelector('.panel')).not.toBeNull();
    expect(cell(4).className).toContain('rounded-[3px]');
    expect(cell(4).style.boxShadow).toBe('');
  });
});
