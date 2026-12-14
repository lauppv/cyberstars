import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FoundInCard } from './FoundInCard';
import { FOUND_IN_ICONS } from './parseFoundIn';

describe('FoundInCard', () => {
  it('shows its title, words and each use with its picture', () => {
    const { container } = render(
      <FoundInCard
        foundIn={{
          text: 'Machines that must not bump into things.',
          uses: [
            { icon: 'car', text: 'Parking sensors use `pulseIn` too.' },
            { icon: 'robot', text: 'A robot vacuum.' },
          ],
        }}
      />,
    );
    expect(screen.getByText('Where you find this')).toBeInTheDocument();
    expect(screen.getByText('Machines that must not bump into things.')).toBeInTheDocument();
    expect(screen.getByText('pulseIn').tagName).toBe('CODE');
    const uses = [...container.querySelectorAll('[data-use]')];
    expect(uses.map((u) => u.getAttribute('data-use'))).toEqual(['car', 'robot']);
    expect(uses.every((u) => u.querySelector('svg'))).toBe(true);
  });

  it('draws every picture a card may name', () => {
    const { container } = render(
      <FoundInCard
        foundIn={{ text: 'All.', uses: FOUND_IN_ICONS.map((icon) => ({ icon, text: icon })) }}
      />,
    );
    expect(container.querySelectorAll('[data-use] svg')).toHaveLength(FOUND_IN_ICONS.length);
  });
});
