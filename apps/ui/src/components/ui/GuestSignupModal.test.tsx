import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { OFF_FEATURES } from '@cyberstars/shared/features';
import { GuestSignupModal } from './GuestSignupModal';

describe('GuestSignupModal', () => {
  it("doesn't promise the forum while it is switched off", () => {
    expect(OFF_FEATURES.forum).toBe(true);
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
