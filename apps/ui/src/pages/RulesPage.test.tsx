import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.mock('../components/layout/Topbar', () => ({ Topbar: () => <nav /> }));

const { RulesPage } = await import('./RulesPage');

describe('RulesPage', () => {
  it('lists the rules in order, then says how to report someone', () => {
    const { container } = render(<RulesPage />);
    const titles = [...container.querySelectorAll('.panel .font-semibold')].map(
      (el) => el.textContent,
    );
    expect(titles).toEqual([
      'Be respectful',
      'Keep it appropriate',
      'No spam',
      'Privacy',
      'Be yourself',
      'Play fair',
      'No exploiting bugs',
      "If something's wrong",
      'The tutor & your data',
    ]);
    expect(screen.getByText(/open a "Rule violation" ticket in Support/)).toBeDefined();
  });
});
