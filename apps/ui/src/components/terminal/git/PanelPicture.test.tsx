import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PanelPicture } from './PanelPicture';
import { parsePanel } from './parsePanel';

const read = parsePanel(
  JSON.stringify({
    commits: [{ id: '5314f7f', parents: [], subject: 'Add a footer' }],
    branches: { main: '5314f7f' },
    head: 'main',
    marks: [
      { part: 'id', text: 'The commit’s `id`.' },
      { part: 'branch', text: 'The **main** line.' },
      { part: 'stashes', text: 'Work put aside.' },
    ],
  }),
);
if (!('panel' in read)) throw new Error(read.problem);

describe('PanelPicture', () => {
  it('draws the real panel with the parts the marks name', () => {
    const { container } = render(<PanelPicture panel={read.panel} />);
    expect(container.querySelector('[data-mark="id"]')?.textContent).toBe('5314f7f');
    expect(container.querySelector('[data-mark="branch"]')?.textContent).toBe('main');
    expect(container.querySelector('[data-mark="stashes"]')).not.toBeNull();
  });

  it('says each mark in order, numbered, with its code and bold', () => {
    render(<PanelPicture panel={read.panel} />);
    const items = screen.getAllByRole('listitem').filter((li) => li.closest('ol'));
    expect(items.map((li) => li.textContent)).toEqual([
      'Part 11The commit’s id.',
      'Part 22The main line.',
      'Part 33Work put aside.',
    ]);
    expect(screen.getByText('id').tagName).toBe('CODE');
    expect(screen.getByText('main', { selector: 'strong' })).toBeTruthy();
  });
});
