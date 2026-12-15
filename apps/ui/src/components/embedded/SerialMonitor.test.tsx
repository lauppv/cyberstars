import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { BuildErrors, SerialMonitor } from './SerialMonitor';

// jsdom lays nothing out, so the box's sizes are set by hand
function sized(el: HTMLElement, scrollHeight: number, clientHeight: number) {
  Object.defineProperty(el, 'scrollHeight', { configurable: true, value: scrollHeight });
  Object.defineProperty(el, 'clientHeight', { configurable: true, value: clientHeight });
}

describe('SerialMonitor', () => {
  it('says where the output will show before anything is printed', () => {
    render(<SerialMonitor text="" cut={false} />);
    expect(
      screen.getByText('What your sketch prints with Serial shows up here.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Only the newest lines are kept')).not.toBeInTheDocument();
  });

  it('shows what was printed and says when the oldest was dropped', () => {
    const { container } = render(<SerialMonitor text={'LED on\nLED off\n'} cut />);
    expect(container.querySelector('[data-serial]')!.textContent).toBe('LED on\nLED off\n');
    expect(screen.getByText('Only the newest lines are kept')).toBeInTheDocument();
  });

  it('follows the end as lines come, until the student scrolls up to read', () => {
    const { container, rerender } = render(<SerialMonitor text="1\n" cut={false} />);
    const box = container.querySelector('[data-serial]') as HTMLElement;
    sized(box, 500, 100);
    rerender(<SerialMonitor text={'1\n2\n'} cut={false} />);
    expect(box.scrollTop).toBe(500);

    box.scrollTop = 120;
    fireEvent.scroll(box);
    sized(box, 600, 100);
    rerender(<SerialMonitor text={'1\n2\n3\n'} cut={false} />);
    expect(box.scrollTop).toBe(120);

    // Back at the end, it follows again
    box.scrollTop = 500;
    fireEvent.scroll(box);
    sized(box, 700, 100);
    rerender(<SerialMonitor text={'1\n2\n3\n4\n'} cut={false} />);
    expect(box.scrollTop).toBe(700);
  });
});

describe('SerialMonitor’s line to the sketch', () => {
  it('sends a typed line while a run goes and clears the box', () => {
    const sent: string[] = [];
    render(<SerialMonitor text="" cut={false} onSend={(line) => (sent.push(line), true)} />);
    const box = screen.getByRole('textbox', { name: 'A line for your sketch' });
    fireEvent.change(box, { target: { value: 'LEFT' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(sent).toEqual(['LEFT']);
    expect(box).toHaveValue('');
  });

  it('keeps a line the run refused and says why', () => {
    render(<SerialMonitor text="" cut={false} onSend={() => false} />);
    const box = screen.getByRole('textbox', { name: 'A line for your sketch' });
    fireEvent.change(box, { target: { value: 'ăla' } });
    fireEvent.submit(box);
    expect(box).toHaveValue('ăla');
    expect(screen.getByRole('alert')).toHaveTextContent('up to 64 characters');
  });

  it('is off while no run goes', () => {
    render(<SerialMonitor text="" cut={false} />);
    expect(screen.getByRole('textbox', { name: 'A line for your sketch' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  });
});

describe('BuildErrors', () => {
  it('lists each error on its line', () => {
    render(
      <BuildErrors
        errors={[
          { line: 2, column: 14, message: "expected ';' before '}' token" },
          { message: 'The sketch has no loop() function' },
        ]}
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent("Your sketch didn't compile");
    expect(screen.getByText("Line 2: expected ';' before '}' token")).toBeInTheDocument();
    expect(screen.getByText('The sketch has no loop() function')).toBeInTheDocument();
  });
});
