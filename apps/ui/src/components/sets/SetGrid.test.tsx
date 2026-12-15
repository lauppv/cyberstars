import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { useContext } from 'react';
import { SetGrid } from './SetGrid';
import { SetSlotContext } from './setSlot';

function Grid({
  onOpen = () => {},
  remember,
  names = ['Python', 'C', 'Java'],
}: {
  onOpen?: (name: string) => void;
  remember?: string;
  names?: string[];
}) {
  return (
    <SetGrid remember={remember}>
      {names.map((name) => (
        <button key={name} onClick={() => onOpen(name)}>
          {name}
        </button>
      ))}
      {false}
    </SetGrid>
  );
}

const slots = () => screen.getAllByTestId('set-slot');
const front = () => slots().findIndex((s) => !s.hasAttribute('inert'));
// The half circle showing on a side; every set has one on each side, the
// ones not showing inert
const side = (at: 'prev' | 'next') =>
  screen.getAllByTestId(`set-${at}`).find((b) => !b.hasAttribute('inert'));

describe('SetGrid', () => {
  beforeEach(() => localStorage.clear());

  it('starts on the first card, with the place shown', () => {
    render(<Grid />);
    expect(slots()).toHaveLength(3);
    expect(front()).toBe(0);
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1 of 3' })).toHaveAttribute('aria-current', 'true');
  });

  it('steps with Next and Previous, round the loop past either end', () => {
    render(<Grid />);
    const next = screen.getByRole('button', { name: 'Next' });
    fireEvent.click(next);
    fireEvent.click(next);
    expect(front()).toBe(2);
    expect(screen.getByText('3 / 3')).toBeInTheDocument();
    fireEvent.click(next);
    expect(front()).toBe(0);

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(front()).toBe(2);
  });

  it('jumps to a card from its place in the row', () => {
    render(<Grid />);
    fireEvent.click(screen.getByRole('button', { name: '3 of 3' }));
    expect(front()).toBe(2);
  });

  it('shows the sets before and after the front one as the half circles beside it', () => {
    render(<Grid names={['Python', 'C', 'Java', 'Linux', 'Web']} />);
    expect(side('prev')).toHaveTextContent('Web');
    expect(side('next')).toHaveTextContent('C');
    expect(screen.getAllByTestId('set-prev').filter((b) => !b.hasAttribute('inert'))).toHaveLength(
      1,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(side('prev')).toHaveTextContent('Python');
    expect(side('next')).toHaveTextContent('Java');
  });

  it('puts the other set on both sides when there are two', () => {
    render(<Grid names={['Python', 'C']} />);
    expect(side('prev')).toHaveTextContent('C');
    expect(side('next')).toHaveTextContent('C');
  });

  it('hides every set but the front one from the keyboard and screen readers', () => {
    render(<Grid />);
    slots().forEach((slot, i) => {
      expect(slot.hasAttribute('inert')).toBe(i !== 0);
      expect(slot.getAttribute('aria-hidden')).toBe(i === 0 ? null : 'true');
    });
    expect(screen.getAllByRole('button', { name: 'Python' })).toHaveLength(1);
  });

  it('brings a side set to the front instead of opening it', () => {
    const onOpen = vi.fn();
    render(<Grid onOpen={onOpen} />);
    fireEvent.click(side('next')!);
    expect(front()).toBe(1);
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('turns on a swipe, and the swipe opens nothing', () => {
    const onOpen = vi.fn();
    render(<Grid onOpen={onOpen} />);
    const card = screen.getByRole('button', { name: 'Python' });
    fireEvent.pointerDown(card, { clientX: 300 });
    fireEvent.pointerUp(card, { clientX: 200 });
    fireEvent.click(card);
    expect(front()).toBe(1);
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('turns on the left and right arrow keys, round the loop', () => {
    render(<Grid />);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(front()).toBe(1);
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(front()).toBe(2);
    // Alt + an arrow is the browser's Back and Forward
    fireEvent.keyDown(window, { key: 'ArrowRight', altKey: true });
    expect(front()).toBe(2);
  });

  it('leaves the arrow keys to a field being typed in', () => {
    render(
      <>
        <input aria-label="Search" />
        <Grid />
      </>,
    );
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Search' }), { key: 'ArrowRight' });
    expect(front()).toBe(0);
  });

  it('stays still on the arrow keys under an open drawer or dialog', () => {
    const { rerender } = render(
      <>
        <Grid />
        <div role="dialog" />
      </>,
    );
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(front()).toBe(0);

    rerender(<Grid />);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(front()).toBe(1);
  });

  it('shows no controls for a single card', () => {
    render(
      <SetGrid>
        <div>Python</div>
      </SetGrid>,
    );
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
  });

  it('comes back to the card left in front', () => {
    const first = render(<Grid remember="courses" />);
    fireEvent.click(screen.getByRole('button', { name: '3 of 3' }));
    first.unmount();

    render(<Grid remember="courses" />);
    expect(front()).toBe(2);
    expect(screen.getByText('3 / 3')).toBeInTheDocument();
  });

  it('finds the card left in front by its key, not its place', () => {
    const first = render(<Grid remember="courses" />);
    fireEvent.click(screen.getByRole('button', { name: '2 of 3' }));
    first.unmount();

    render(<Grid remember="courses" names={['Go', 'Python', 'C', 'Java']} />);
    expect(front()).toBe(2);
  });

  it('starts on the first card when the one left is gone', () => {
    const first = render(<Grid remember="courses" />);
    fireEvent.click(screen.getByRole('button', { name: '3 of 3' }));
    first.unmount();

    render(<Grid remember="courses" names={['Python', 'C']} />);
    expect(front()).toBe(0);
  });

  it('keeps each row apart, and nothing without remember', () => {
    const first = render(<Grid remember="courses" />);
    fireEvent.click(screen.getByRole('button', { name: '3 of 3' }));
    first.unmount();

    const other = render(<Grid remember="projects" />);
    expect(front()).toBe(0);
    other.unmount();

    render(<Grid />);
    expect(front()).toBe(0);
  });

  describe('as cards', () => {
    const toCards = () =>
      fireEvent.click(screen.getByRole('button', { name: 'Show all as cards' }));
    // A set that says where it stands, as SetCard reads it
    function Slotted({ name }: { name: string }) {
      const slot = useContext(SetSlotContext);
      return <div>{`${name}:${slot ?? 'card'}`}</div>;
    }

    it('shows every set at once, each as a plain card, with no row controls', () => {
      render(
        <SetGrid>
          {['Python', 'C', 'Java'].map((name) => (
            <Slotted key={name} name={name} />
          ))}
        </SetGrid>,
      );
      toCards();
      expect(screen.queryAllByTestId('set-slot')).toHaveLength(0);
      expect(screen.getByTestId('set-cards').children).toHaveLength(3);
      ['Python', 'C', 'Java'].forEach((name) =>
        expect(screen.getByText(`${name}:card`)).toBeInTheDocument(),
      );
      expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
    });

    it('keeps the set left in front through the arrow keys', () => {
      render(<Grid />);
      toCards();
      fireEvent.keyDown(window, { key: 'ArrowRight' });
      fireEvent.click(screen.getByRole('button', { name: 'Show one at a time' }));
      expect(front()).toBe(0);
    });

    it('opens a set from its card', () => {
      const onOpen = vi.fn();
      render(<Grid onOpen={onOpen} />);
      toCards();
      fireEvent.click(screen.getByRole('button', { name: 'Java' }));
      expect(onOpen).toHaveBeenCalledWith('Java');
    });

    it('goes back to the row on the set left in front', () => {
      render(<Grid />);
      fireEvent.click(screen.getByRole('button', { name: '3 of 3' }));
      toCards();
      fireEvent.click(screen.getByRole('button', { name: 'Show one at a time' }));
      expect(front()).toBe(2);
    });

    it('shows a notice in the button row, above the cards, in both views', () => {
      render(
        <SetGrid notice={<div role="alert">Failed</div>}>
          <div key="a">A</div>
          <div key="b">B</div>
        </SetGrid>,
      );
      const toggle = screen.getByRole('button', { name: 'Show all as cards' });
      const row = () => screen.getByRole('alert').parentElement!.parentElement!;
      expect(row()).toContainElement(toggle);
      fireEvent.click(toggle);
      expect(row()).toContainElement(toggle);
      // In flow before the cards, not laid over them
      expect(row().nextElementSibling).toBe(screen.getByTestId('set-cards'));
    });

    it('keeps the focus on the button across a switch', () => {
      render(<Grid />);
      const button = screen.getByRole('button', { name: 'Show all as cards' });
      button.focus();
      fireEvent.click(button);
      expect(document.activeElement).toBe(button);
      expect(button).toHaveAccessibleName('Show one at a time');
      fireEvent.click(button);
      expect(document.activeElement).toBe(button);
      expect(button).toHaveAccessibleName('Show all as cards');
    });

    it('keeps the choice for every row in this browser', () => {
      const first = render(<Grid remember="courses" />);
      toCards();
      first.unmount();

      const other = render(<Grid remember="projects" />);
      expect(screen.getByTestId('set-cards')).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', { name: 'Show one at a time' }));
      other.unmount();

      render(<Grid remember="courses" />);
      expect(slots()).toHaveLength(3);
    });
  });
});
