import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { GuestSignupModal } from './GuestSignupModal';

describe('GuestSignupModal', () => {
  it('promises four things, never the forum', () => {
    render(
      <MemoryRouter>
        <GuestSignupModal onClose={() => {}} />
      </MemoryRouter>,
    );
    const benefits = screen.getAllByRole('listitem').map((item) => item.textContent);
    expect(benefits).toHaveLength(4);
    expect(benefits.join(' ')).not.toMatch(/forum/i);
  });
});
