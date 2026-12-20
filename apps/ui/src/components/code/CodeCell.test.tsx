import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

const execute = vi.fn();
const sendInput = vi.fn();
const endInput = vi.fn();
let hookState: { output: string; isRunning: boolean };

vi.mock('../../hooks/useCodeExecution', () => ({
  useCodeExecution: () => ({ ...hookState, execute, sendInput, endInput }),
}));

import { CodeCell } from './CodeCell';
import { RunLessonContext } from './runLesson';
import { EndInputContext } from './endInput';

beforeEach(() => {
  vi.clearAllMocks();
  hookState = { output: '', isRunning: false };
});

describe('CodeCell', () => {
  it('hides the output panel when idle with no output', () => {
    const { container } = render(<CodeCell initialCode="print(1)" language="py" />);
    expect(container.querySelector('.cm-editor')).not.toBeNull();
    expect(screen.queryByText('Run your code to see the output...')).toBeNull();
  });

  it('shows the output panel when there is output', () => {
    hookState = { output: 'hello', isRunning: false };
    render(<CodeCell initialCode="print(1)" language="py" />);
    expect(screen.getByText('hello')).toBeInTheDocument();
  });

  it('shows the output panel while running even with empty output', () => {
    hookState = { output: '', isRunning: true };
    const { container } = render(<CodeCell initialCode="print(1)" language="py" />);
    expect(container.querySelector('.animate-pulse')).not.toBeNull();
  });

  it('offers End input only where the page gives it, as a project does', () => {
    hookState = { output: '', isRunning: true };
    const { unmount } = render(<CodeCell initialCode="input()" language="py" />);
    expect(screen.queryByTestId('end-input')).toBeNull();
    unmount();
    render(
      <EndInputContext.Provider value>
        <CodeCell initialCode="input()" language="py" />
      </EndInputContext.Provider>,
    );
    fireEvent.click(screen.getByTestId('end-input'));
    expect(endInput).toHaveBeenCalledTimes(1);
  });

  it('maps aliased languages through LANG_MAP when running', () => {
    render(<CodeCell initialCode="print(1)" language="PY" />);
    fireEvent.click(screen.getByRole('button', { name: /Run/ }));
    expect(execute).toHaveBeenCalledWith('print(1)', 'python', undefined);
  });

  it('runs with the lesson it is shown for, so a hidden part can wrap it', () => {
    const lesson = { courseKey: 'algo-trees-graphs', lessonSlug: 'max-depth', lang: 'en' as const };
    render(
      <RunLessonContext.Provider value={lesson}>
        <CodeCell initialCode="def max_depth(root): return 0" language="py" />
      </RunLessonContext.Provider>,
    );
    fireEvent.click(screen.getByRole('button', { name: /Run/ }));
    expect(execute).toHaveBeenCalledWith('def max_depth(root): return 0', 'python', lesson);
  });

  it('falls back to the lowercased language when not in LANG_MAP', () => {
    render(<CodeCell initialCode="puts 1" language="Ruby" />);
    fireEvent.click(screen.getByRole('button', { name: /Run/ }));
    expect(execute).toHaveBeenCalledWith('puts 1', 'ruby', undefined);
  });

  it('zooms each cell on its own, apart from the others and the editor', () => {
    const { container } = render(
      <>
        <CodeCell initialCode="print(1)" language="py" />
        <CodeCell initialCode="print(2)" language="py" />
      </>,
    );
    const sizes = () =>
      [...container.querySelectorAll<HTMLElement>('.cm-theme')].map((cell) => cell.style.fontSize);
    expect(sizes()).toEqual(['14px', '14px']);
    fireEvent.click(screen.getAllByRole('button', { name: 'Bigger code' })[0]);
    fireEvent.click(screen.getAllByRole('button', { name: 'Bigger code' })[0]);
    fireEvent.click(screen.getAllByRole('button', { name: 'Smaller code' })[1]);
    expect(sizes()).toEqual(['16px', '13px']);
    expect(localStorage.getItem('cyberstars.codeFontSize')).toBeNull();
  });
});
