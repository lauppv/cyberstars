import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FoundInCard } from './FoundInCard';

describe('FoundInCard', () => {
  it('shows its words and each use as plain text, with no title or pictures', () => {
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
    expect(
      screen.getByText('Machines that must not bump into things.').closest('p'),
    ).not.toBeNull();
    expect(screen.getByText('pulseIn').tagName).toBe('CODE');
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Parking sensors use pulseIn too.',
      'A robot vacuum.',
    ]);
    expect(screen.queryByText('Where you find this')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeNull();
  });
});
