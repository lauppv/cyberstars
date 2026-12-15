import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { DashboardScene } from './DashboardScene';

describe('DashboardScene', () => {
  it('is decoration only: hidden from readers and never in the way of a click', () => {
    const { container } = render(<DashboardScene />);
    const scene = container.firstElementChild!;
    expect(scene).toHaveAttribute('aria-hidden', 'true');
    expect(scene.className).toContain('pointer-events-none');
  });

  it('draws the same stars on every render', () => {
    const first = render(<DashboardScene />).container.innerHTML;
    const second = render(<DashboardScene />).container.innerHTML;
    expect(second).toBe(first);
    expect(render(<DashboardScene />).container.querySelectorAll('circle')).toHaveLength(70);
  });
});
