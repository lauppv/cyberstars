import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { EditorView } from '@codemirror/view';

const execute = vi.fn();

vi.mock('../../hooks/useCodeExecution', () => ({
  useCodeExecution: () => ({ output: '', isRunning: false, execute, sendInput: vi.fn() }),
}));

import { SolutionModal } from './SolutionModal';

beforeEach(() => {
  vi.clearAllMocks();
});

const writeText = vi.fn((_text: string) => Promise.resolve());

beforeEach(() => {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
});

afterEach(() => {
  Reflect.deleteProperty(navigator, 'clipboard');
});

async function copy(button: HTMLElement) {
  await act(async () => {
    fireEvent.click(button);
  });
}

describe('SolutionModal', () => {
  it("runs the solution with its lesson, so a challenge's hidden part wraps it", () => {
    const lesson = { courseKey: 'algo-trees-graphs', lessonSlug: 'max-depth', lang: 'en' as const };
    render(
      <SolutionModal
        solution={'```py\ndef max_depth(root):\n    return 0\n```\n'}
        language="python"
        runLesson={lesson}
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: /run/i }));
    expect(execute).toHaveBeenCalledWith('def max_depth(root):\n    return 0', 'python', lesson);
  });

  it("shows a web lesson's files, each under its name, and leaves its images out", () => {
    render(
      <SolutionModal
        solution={
          '```html index.html\n<h1>Hi</h1>\n```\n\n```css css/a.css\nh1 {}\n```\n\n```image img/a.png\n\n```'
        }
        language="web-dev"
        web
        onClose={() => {}}
      />,
    );
    expect(screen.getAllByRole('heading').map((h) => h.textContent)).toEqual([
      'index.html',
      'css/a.css',
    ]);
    expect(document.querySelector('.cm-content')!.textContent).toBe('<h1>Hi</h1>');
    expect(screen.queryByRole('button', { name: /run/i })).toBeNull();
  });

  it('copies the solution from the button on its block', async () => {
    render(
      <SolutionModal solution={'```py\nprint(1)\n```\n'} language="python" onClose={() => {}} />,
    );
    await copy(screen.getByRole('button', { name: 'Copy code' }));
    expect(writeText).toHaveBeenCalledWith('print(1)');
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });

  it('copies the cell as the student changed it, even after the modal renders again', async () => {
    const { rerender } = render(
      <SolutionModal solution={'```py\nprint(1)\n```\n'} language="python" onClose={() => {}} />,
    );
    const view = EditorView.findFromDOM(document.querySelector('.cm-editor') as HTMLElement)!;
    act(() => view.dispatch({ changes: { from: 6, to: 7, insert: '2' } }));
    rerender(
      <SolutionModal solution={'```py\nprint(1)\n```\n'} language="python" onClose={() => {}} />,
    );
    await copy(screen.getByRole('button', { name: 'Copy code' }));
    expect(writeText).toHaveBeenCalledWith('print(2)');
  });

  it('colours a Linux solution read-only, each block with its file name and its own copy button', async () => {
    const { container } = render(
      <SolutionModal
        solution={'```bash\ntouch peek.sh\n```\n\n```bash tools/peek.sh\necho "hi"\n```\n'}
        language="linux"
        onClose={() => {}}
      />,
    );
    expect(screen.queryByRole('button', { name: /run/i })).toBeNull();
    expect(screen.getAllByRole('heading').map((h) => h.textContent)).toEqual(['tools/peek.sh']);
    expect(container.querySelectorAll('.cm-line span').length).toBeGreaterThan(0);
    const buttons = screen.getAllByRole('button', { name: 'Copy code' });
    expect(buttons).toHaveLength(2);
    await copy(buttons[1]);
    expect(writeText).toHaveBeenCalledWith('echo "hi"');
  });

  it("colours an embedded sketch, which isn't a cell that runs", () => {
    const { container } = render(
      <SolutionModal
        solution={'```cpp\nint x = 1;\n```\n'}
        language="embedded"
        onClose={() => {}}
      />,
    );
    expect(screen.queryByRole('button', { name: /run/i })).toBeNull();
    expect(container.querySelectorAll('.cm-line span').length).toBeGreaterThan(0);
  });

  it("puts a copy button on each of a web lesson's files", async () => {
    render(
      <SolutionModal
        solution={'```html index.html\n<h1>Hi</h1>\n```\n\n```css a.css\nh1 {}\n```'}
        language="web-dev"
        web
        onClose={() => {}}
      />,
    );
    const buttons = screen.getAllByRole('button', { name: 'Copy code' });
    expect(buttons).toHaveLength(2);
    await copy(buttons[1]);
    expect(writeText).toHaveBeenCalledWith('h1 {}');
  });

  it('copies the solution side when comparing', async () => {
    render(
      <SolutionModal
        solution={'```py\nprint(1)\n```\n'}
        currentCode="print(2)"
        language="python"
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    await copy(screen.getByRole('button', { name: 'Copy code' }));
    expect(writeText).toHaveBeenCalledWith('print(1)');
  });
});
