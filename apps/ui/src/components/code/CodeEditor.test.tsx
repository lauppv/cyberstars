import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import { CodeEditor } from './CodeEditor';

function renderEditor(language: string, extra = {}) {
  return render(<CodeEditor value="x = 1" language={language} {...extra} />);
}

describe('CodeEditor language extensions', () => {
  // Each case exercises a distinct branch of getExtensions' switch; the editor
  // must mount without throwing for every supported (and unknown) language.
  const langs = [
    'python',
    'py',
    'algo-python',
    'c',
    'cpp',
    'algo-c',
    'embedded',
    'java',
    'algo-java',
    'html',
    'css',
    'js',
    'javascript',
    'json',
    'bash',
    'sh',
    'shell',
    'ScReAmInG', // unknown → default branch, also covers toLowerCase()
  ];

  for (const lang of langs) {
    it(`mounts for language "${lang}"`, () => {
      const { container } = renderEditor(lang);
      expect(container.querySelector('.cm-editor')).not.toBeNull();
    });
  }

  it('colours a shell command, where a language it does not know stays plain', () => {
    const shell = render(<CodeEditor value={'echo "hi"'} language="bash" readOnly />);
    expect(shell.container.querySelectorAll('.cm-line span').length).toBeGreaterThan(0);
    const plain = render(<CodeEditor value={'echo "hi"'} language="text" readOnly />);
    expect(plain.container.querySelectorAll('.cm-line span')).toHaveLength(0);
  });
});

describe('CodeEditor run keybinding', () => {
  it('mounts without an onRun handler (no Mod-Enter keymap)', () => {
    const { container } = renderEditor('python');
    expect(container.querySelector('.cm-editor')).not.toBeNull();
  });

  it('mounts with a Mod-Enter keymap when onRun is provided', () => {
    const onRun = vi.fn();
    const { container } = renderEditor('python', { onRun });
    expect(container.querySelector('.cm-editor')).not.toBeNull();
  });

  it('renders in read-only mode', () => {
    const { container } = renderEditor('python', { readOnly: true });
    expect(container.querySelector('.cm-editor')).not.toBeNull();
  });
});

describe('CodeEditor save keybinding', () => {
  it('saves on Ctrl+S instead of the browser', () => {
    const onSave = vi.fn();
    const { container } = renderEditor('python', { onSave });
    const content = container.querySelector('.cm-content') as HTMLElement;
    const event = new KeyboardEvent('keydown', {
      key: 's',
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    content.dispatchEvent(event);
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('CodeEditor problems', () => {
  const code = 'void setup() {\n  pinMode(13 OUTPUT);\n}\n';

  it('marks the lines it is given, and keeps them as the page renders again', () => {
    const problems = [{ line: 2, message: "expected ')' before 'OUTPUT'" }];
    const { container, rerender } = render(
      <CodeEditor value={code} language="embedded" problems={problems} />,
    );
    const marked = () => [...container.querySelectorAll('.cm-lintRange-error')];
    expect(
      marked()
        .map((el) => el.textContent)
        .join(''),
    ).toBe('pinMode(13 OUTPUT);');
    rerender(<CodeEditor value={code} language="embedded" problems={problems} onRun={() => {}} />);
    expect(marked()).toHaveLength(1);
    rerender(<CodeEditor value={code} language="embedded" problems={[]} />);
    expect(marked()).toHaveLength(0);
  });

  it('marks the last line for a line past the end', () => {
    const { container } = render(
      <CodeEditor
        value={code.trimEnd()}
        language="embedded"
        problems={[{ line: 99, message: 'x' }]}
      />,
    );
    expect(container.querySelector('.cm-lintRange-error')?.textContent).toBe('}');
  });
});
