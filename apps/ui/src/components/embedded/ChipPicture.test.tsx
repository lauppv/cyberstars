import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ChipPicture } from './ChipPicture';
import { PART_COLOR } from './look';

describe('ChipPicture', () => {
  it('draws 28 legs, the lamp one in the LED colour, with the chip in words', () => {
    const { container } = render(<ChipPicture />);
    expect(screen.getByText('The chip, seen from above')).toBeInTheDocument();
    expect(screen.getByText(/14 metal legs/)).toBeInTheDocument();
    const svg = container.querySelector('[data-chip]')!;
    // the body is a rect too
    expect(svg.querySelectorAll('rect')).toHaveLength(29);
    const lamp = svg.querySelectorAll('[data-lamp-leg]');
    expect(lamp).toHaveLength(1);
    expect(lamp[0].getAttribute('fill')).toBe(PART_COLOR.led);
  });
});
