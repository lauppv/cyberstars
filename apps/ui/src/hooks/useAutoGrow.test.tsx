import { describe, it, expect, vi, afterEach } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { useRef } from 'react';
import { useAutoGrow } from './useAutoGrow';

function Probe({ value, max = 160 }: { value: string; max?: number }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useAutoGrow(ref, value, max);
  return <textarea ref={ref} value={value} readOnly data-testid="box" />;
}

const box = () => screen.getByTestId('box') as HTMLTextAreaElement;

// jsdom lays nothing out: the text is 20px a line plus 22px of padding, and
// the borders take 2px
function layout(lines: (el: HTMLTextAreaElement) => number) {
  vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (
    this: HTMLElement,
  ) {
    return lines(this as HTMLTextAreaElement) * 20 + 22;
  });
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(44);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(42);
}

const linesOf = (el: HTMLTextAreaElement) => el.value.split('\n').length;

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useAutoGrow', () => {
  it('is one line high for one line, without a scrollbar', () => {
    layout(linesOf);
    render(<Probe value="hi" />);
    expect(box().style.height).toBe('44px');
    expect(box().style.overflowY).toBe('hidden');
  });

  it('grows a line at a time with the text', () => {
    layout(linesOf);
    const { rerender } = render(<Probe value="a" />);
    rerender(<Probe value={'a\nb'} />);
    expect(box().style.height).toBe('64px');
    rerender(<Probe value={'a\nb\nc'} />);
    expect(box().style.height).toBe('84px');
    rerender(<Probe value="a" />);
    expect(box().style.height).toBe('44px');
  });

  it('stops at its max and scrolls the rest', () => {
    layout(linesOf);
    render(<Probe value={'1\n2\n3\n4\n5\n6\n7\n8\n9\n10'} />);
    expect(box().style.height).toBe('160px');
    expect(box().style.overflowY).toBe('auto');
  });

  it('takes at most 40% of a short window', () => {
    vi.spyOn(window, 'innerHeight', 'get').mockReturnValue(300);
    layout(linesOf);
    render(<Probe value={'1\n2\n3\n4\n5\n6\n7\n8'} />);
    expect(box().style.height).toBe('120px');
  });

  it('opens as tall as the text it starts with', () => {
    layout(linesOf);
    render(<Probe value={'one\ntwo\nthree'} />);
    expect(box().style.height).toBe('84px');
  });

  it('keeps its wrapper as tall as it was while it measures, and lets go after', () => {
    layout(linesOf);
    const held: string[] = [];
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      held.push(this.parentElement!.style.minHeight);
      return linesOf(this as HTMLTextAreaElement) * 20 + 22;
    });
    const { rerender } = render(<Probe value="a" />);
    rerender(<Probe value={'a\nb\nc'} />);
    expect(held.at(-1)).toBe('44px');
    expect(box().parentElement!.style.minHeight).toBe('');
    expect(box().style.height).toBe('84px');
  });

  it('measures again when the window changes size', () => {
    let lines = 1;
    layout(() => lines);
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    render(<Probe value="a long line that wraps once the window is narrower" />);
    expect(box().style.height).toBe('44px');

    lines = 3;
    act(() => {
      window.dispatchEvent(new Event('resize'));
      frames.splice(0).forEach((cb) => cb(0));
    });
    expect(box().style.height).toBe('84px');
  });
});
