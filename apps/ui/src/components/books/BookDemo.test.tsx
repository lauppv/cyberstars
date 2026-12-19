import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { BookText } from './BookText';

const DEMO = {
  html: '<p class="tip">Bring water.</p>',
  css: '.tip {\n  color: red;\n}',
  tab: 'css',
};
const fence = (demo: unknown) => `Before.\n\n\`\`\`demo\n${JSON.stringify(demo)}\n\`\`\`\n`;

function draw(text: string, still = false) {
  return render(
    <MemoryRouter>
      <BookText text={text} book="a-book" still={still} />
    </MemoryRouter>,
  );
}

const editorText = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('.cm-line'))
    .map((line) => line.textContent)
    .join('\n');

describe('BookDemo', () => {
  it('opens on the tab the book names, its code editable, with the page in the sandboxed frame', async () => {
    const { container } = draw(fence(DEMO));
    await screen.findByRole('tab', { name: 'CSS' });
    expect(screen.getByRole('tab', { name: 'CSS' })).toHaveAttribute('aria-selected', 'true');
    expect(editorText(container)).toBe('.tip {\n  color: red;\n}');
    fireEvent.click(screen.getByRole('tab', { name: 'HTML' }));
    expect(editorText(container)).toBe('<p class="tip">Bring water.</p>');
    await waitFor(() => expect(container.querySelector('iframe')).not.toBeNull());
    const frame = container.querySelector('iframe')!;
    expect(frame.getAttribute('src')).toBe('/web-preview.html');
    expect(frame.getAttribute('sandbox')).toBe('allow-scripts allow-forms allow-modals');
  });

  it('moves between its tabs with the arrow keys, one of them in the Tab order', async () => {
    draw(fence(DEMO));
    const css = await screen.findByRole('tab', { name: 'CSS' });
    const html = screen.getByRole('tab', { name: 'HTML' });
    expect([html.tabIndex, css.tabIndex]).toEqual([-1, 0]);
    fireEvent.keyDown(css, { key: 'ArrowRight' });
    expect(html).toHaveAttribute('aria-selected', 'true');
    expect(html).toHaveFocus();
    fireEvent.keyDown(html, { key: 'ArrowLeft' });
    expect(css).toHaveAttribute('aria-selected', 'true');
    expect(css).toHaveFocus();
  });

  it('opens on HTML when the book names no tab, Reset off until the code changes', async () => {
    draw(fence({ html: '<p>x</p>', css: '' }));
    expect(await screen.findByRole('tab', { name: 'HTML' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Reset code' })).toBeDisabled();
  });

  it('keeps its size from its code, and draws neither editor nor page when still', () => {
    const long = { html: Array.from({ length: 30 }, (_, i) => `<p>${i}</p>`).join('\n'), css: '' };
    const { container } = draw(fence(DEMO) + fence(long) + fence({ html: '', css: '' }), true);
    const demos = Array.from(container.querySelectorAll<HTMLElement>('figure.book-demo'));
    expect(demos.map((d) => d.style.getPropertyValue('--demo-lines'))).toEqual(['3', '12', '3']);
    expect(container.querySelector('.cm-editor, iframe, [role="tab"]')).toBeNull();
  });

  it('draws nothing for a fence it cannot read', () => {
    const { container } = draw('```demo\nnot json\n```\n');
    expect(container.querySelector('figure.book-demo')).toBeNull();
  });
});
