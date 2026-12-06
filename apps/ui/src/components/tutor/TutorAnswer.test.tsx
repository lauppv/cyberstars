import { describe, it, expect, vi, afterEach } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { TutorAnswer } from './TutorAnswer';

function renderAnswer(text: string) {
  return render(<TutorAnswer text={text} onInAppLink={null} />);
}

describe('TutorAnswer', () => {
  it("colours a code block in the editor's colours once its parser loads", async () => {
    renderAnswer('Like this:\n\n```python\nfor n in range(3):\n    print("hi")\n```');
    expect(await screen.findByText('for')).toHaveClass('tok-keyword');
    expect(screen.getByText('print')).toHaveClass('tok-function');
    expect(screen.getByText('"hi"')).toHaveClass('tok-string');
  });

  it('keeps a block in a language the editor has no parser for plain', async () => {
    const { container } = renderAnswer('```text\n0 1 2\n```');
    expect(await screen.findByText('0 1 2')).toBeInTheDocument();
    expect(container.querySelector('pre span')).toBeNull();
  });

  it('leaves inline code and a block with no language as they are', () => {
    const { container } = renderAnswer('Use `range`.\n\n```\nplain\n```');
    expect(screen.getByText('range').tagName).toBe('CODE');
    expect(container.querySelector('pre code')).toHaveTextContent('plain');
  });

  describe('copy button', () => {
    function giveClipboard(writeText: (text: string) => Promise<void>) {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    }

    afterEach(() => {
      Reflect.deleteProperty(navigator, 'clipboard');
      vi.useRealTimers();
    });

    it('sits on every code block, coloured or not, and never on inline code', async () => {
      renderAnswer('Use `range`.\n\n```python\nprint(1)\n```\n\n```\nplain\n```');
      await screen.findByText('print');
      const buttons = screen.getAllByRole('button', { name: 'Copy code' });
      expect(buttons).toHaveLength(2);
      for (const button of buttons) expect(button).toHaveAttribute('type', 'button');
    });

    it("copies a coloured block's exact text, indentation and all", async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      giveClipboard(writeText);
      renderAnswer('```python\nfor n in range(3):\n    print("hi")\n```');
      await screen.findByText('for');
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      });
      expect(writeText).toHaveBeenCalledWith('for n in range(3):\n    print("hi")');
    });

    it('copies a block with no language as it is written', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      giveClipboard(writeText);
      renderAnswer('```\n$ ls -la\ntotal 0\n```');
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      });
      expect(writeText).toHaveBeenCalledWith('$ ls -la\ntotal 0');
    });

    it('says Copied for a moment, then goes back to Copy code', async () => {
      vi.useFakeTimers();
      giveClipboard(vi.fn().mockResolvedValue(undefined));
      renderAnswer('```\nplain\n```');
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      });
      expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
      expect(screen.getByRole('status')).toHaveTextContent('Copied');
      act(() => {
        vi.advanceTimersByTime(2000);
      });
      expect(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument();
      expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it("says it couldn't copy when the browser refuses or has no clipboard", async () => {
      giveClipboard(vi.fn().mockRejectedValue(new Error('NotAllowedError')));
      renderAnswer('```\nplain\n```');
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      });
      expect(screen.getByRole('button', { name: "Couldn't copy" })).toBeInTheDocument();
      expect(screen.getByRole('status')).toHaveTextContent("Couldn't copy");

      Reflect.deleteProperty(navigator, 'clipboard');
      renderAnswer('```\nother\n```');
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      });
      expect(screen.getAllByRole('button', { name: "Couldn't copy" })).toHaveLength(2);
    });

    it('keeps saying Copied while the answer is still arriving', async () => {
      giveClipboard(vi.fn().mockResolvedValue(undefined));
      const { rerender } = render(
        <TutorAnswer text={'```\nplain\n```\n\nMore'} onInAppLink={null} streaming />,
      );
      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
      });
      rerender(<TutorAnswer text={'```\nplain\n```\n\nMore words'} onInAppLink={null} streaming />);
      expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
    });
  });
});
