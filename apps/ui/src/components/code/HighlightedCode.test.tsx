import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { HighlightedCode } from './HighlightedCode';

describe('HighlightedCode', () => {
  it('colours a language the editor knows, keeping every character', () => {
    const code = 'def f(x):\n    return x  # done';
    const { container } = render(<HighlightedCode lang="Python" code={code} />);
    expect(container.textContent).toBe(code);
    expect(container.querySelector('.tok-keyword')?.textContent).toBe('def');
    expect(container.querySelector('.tok-comment')?.textContent).toBe('# done');
  });

  it('colours a shell, HTML, CSS and JavaScript too', () => {
    const cases: [string, string, string][] = [
      ['bash', 'ls -l # list', '# list'],
      ['html', '<p class="a">hi</p>', '"a"'],
      ['css', 'p { color: red; }', 'red'],
      ['js', 'const x = "a";', 'const'],
    ];
    for (const [lang, code, part] of cases) {
      const { container, unmount } = render(<HighlightedCode lang={lang} code={code} />);
      expect(container.textContent).toBe(code);
      const coloured = [...container.querySelectorAll('[class^="tok-"]')].map((s) => s.textContent);
      expect(coloured).toContain(part);
      unmount();
    }
  });

  it('leaves a language it does not know plain', () => {
    const { container } = render(<HighlightedCode lang="text" code="just words" />);
    expect(container.innerHTML).toBe('<code>just words</code>');
  });
});
