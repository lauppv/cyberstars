import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import counting from '../../../../../packages/content/test-fixtures/books/sample-book/counting-in-binary.md?raw';
import adding from '../../../../../packages/content/test-fixtures/books/sample-book/adding-two-numbers.md?raw';
import countingRo from '../../../../../packages/content/test-fixtures/books/sample-book/ro/counting-in-binary.md?raw';
import { BookText } from './BookText';
import { bookMath } from './bookMath';
import { chapterHref, pictureId } from './remarkBook';
import { chapterTarget, sameChapterId } from './bookLinks';

function draw(text: string, math = false) {
  return render(
    <MemoryRouter>
      <div data-testid="text">
        <BookText text={text} book="a-book" math={math ? bookMath : undefined} />
      </div>
    </MemoryRouter>,
  );
}

describe('BookText', () => {
  it('gives headings the ids GitHub gives them, unique in the chapter', () => {
    draw('# Hello, World!\n\n## Hello, World!\n\n### `x` and $y$');
    const ids = screen.getAllByRole('heading').map((h) => h.id);
    expect(ids).toEqual(['hello-world', 'hello-world-1', 'x-and-y']);
  });

  it('makes a note of an alert, with its own title or its kind', () => {
    draw('> [!TIP] Try *it*\n> Write it down.\n\n> [!WARNING]\n> Careful.\n\n> Just a quote.');
    const [tip, warning] = screen.getAllByRole('complementary');
    expect(tip).toHaveClass('book-note', 'book-note-tip');
    expect(tip.querySelector('.book-note-title')?.textContent).toBe('Try it');
    expect(tip.querySelector('.book-note-title em')?.textContent).toBe('it');
    expect(tip).toHaveTextContent('Write it down.');
    expect(warning).toHaveClass('book-note-warning');
    expect(warning.querySelector('.book-note-title')?.textContent).toBe('Warning');
    expect(screen.getByText('Just a quote.').closest('blockquote')).not.toBeNull();
  });

  it('leaves a quote with an unknown mark a quote', () => {
    draw('> [!NOPE] Something');
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(screen.getByText('[!NOPE] Something')).toBeInTheDocument();
  });

  it('draws a note whose title is all it has', () => {
    draw('> [!NOTE] Only a title');
    const note = screen.getByRole('complementary');
    expect(note.children).toHaveLength(1);
    expect(note).toHaveTextContent('Only a title');
  });

  it('shows a picture alone in its paragraph as a figure with its caption and id', () => {
    draw(
      '![A gate](pictures/half-adder.svg "A half adder")\n\nText ![icon](pictures/dot.png) here',
    );
    const figure = screen.getByRole('figure');
    const img = within(figure).getByRole('img', { name: 'A gate' });
    expect(img).toHaveAttribute('src', '/books/a-book/pictures/half-adder.svg');
    expect(img).toHaveAttribute('id', 'half-adder');
    expect(img).not.toHaveAttribute('title');
    expect(figure.querySelector('figcaption')?.textContent).toBe('A half adder');
    const inline = screen.getByRole('img', { name: 'icon' });
    expect(inline.closest('figure')).toBeNull();
    expect(inline).toHaveAttribute('id', 'dot');
  });

  it('shows a lone picture without a title with no caption', () => {
    draw('![A gate](pictures/gate.png)');
    expect(screen.getByRole('figure').querySelector('figcaption')).toBeNull();
  });

  it('draws code read-only, coloured, with its title and numbers from where it starts', () => {
    const { container } = draw(
      '```python numbers=43 title="adder.py, the loop"\nfor a in b:\n    pass\n```\n\n```text\nplain\n```\n\n```c numbers\nint x;\n```',
    );
    const [first, second, third] = container.querySelectorAll('figure.book-code');
    expect(first.querySelector('.book-code-title')?.textContent).toBe('adder.py, the loop');
    expect(first.querySelector('.book-code-numbers')?.textContent).toBe('43\n44');
    expect(first.querySelector('.tok-keyword')?.textContent).toBe('for');
    expect(second.querySelector('.book-code-title')).toBeNull();
    expect(second.querySelector('.book-code-numbers')).toBeNull();
    expect(second.querySelector('code')?.innerHTML).toBe('plain');
    expect(third.querySelector('.book-code-numbers')?.textContent).toBe('1');
    expect(container.querySelector('textarea, .cm-editor, button')).toBeNull();
  });

  it('reads no line numbers from the words of a title', () => {
    const { container } = draw(
      '```python title="Adding numbers"\nx = 1\n```\n\n```c title="see numbers=3 below"\nint x;\n```',
    );
    const [first, second] = container.querySelectorAll('figure.book-code');
    expect(first.querySelector('.book-code-title')?.textContent).toBe('Adding numbers');
    expect(first.querySelector('.book-code-numbers')).toBeNull();
    expect(second.querySelector('.book-code-numbers')).toBeNull();
  });

  it('breaks a line in a table cell and drops any other HTML', () => {
    const { container } = draw(
      '| a |\n| - |\n| one<br>two |\n\n<div>hidden</div>\n\nSome <b>bold</b>.',
    );
    expect(container.querySelector('td br')).not.toBeNull();
    expect(container.querySelector('.book-table table')).not.toBeNull();
    expect(container.textContent).not.toContain('hidden');
    expect(container.textContent).not.toContain('<b>');
    expect(container.querySelector('b')).toBeNull();
  });

  it('leaves out an empty heading row, which a table without one has, and keeps a real one', () => {
    const { container } = draw(
      '|  |  |\n| - | - |\n| one | two |\n\n| a | |\n| - | - |\n| 1 | 2 |\n\n| ![x](p.png) | |\n| - | - |\n| 3 | 4 |',
    );
    const tables = container.querySelectorAll('table');
    expect(tables).toHaveLength(3);
    expect(tables[0].querySelector('thead')).toBeNull();
    expect(tables[0].querySelectorAll('td')).toHaveLength(2);
    expect(tables[1].querySelector('thead th')?.textContent).toBe('a');
    expect(tables[2].querySelector('thead img')).not.toBeNull();
  });

  it('leads links between chapters to the reader and outside links to a new tab', () => {
    draw(
      '[next](other.md#a-section) [whole](other.md) [here](#top) [out](https://example.org) [file](notes.txt)',
    );
    expect(screen.getByRole('link', { name: 'next' })).toHaveAttribute(
      'href',
      '/books/a-book/other#a-section',
    );
    expect(screen.getByRole('link', { name: 'whole' })).toHaveAttribute(
      'href',
      '/books/a-book/other',
    );
    expect(screen.getByRole('link', { name: 'here' })).toHaveAttribute('href', '/#top');
    const out = screen.getByRole('link', { name: 'out' });
    expect(out).toHaveAttribute('target', '_blank');
    expect(out).toHaveAttribute('rel', 'noreferrer');
    expect(screen.getByRole('link', { name: 'file' })).toHaveAttribute('target', '_blank');
  });

  it('shows task lists ticked as the book has them, and footnotes', () => {
    const { container } = draw('- [x] done\n- [ ] not yet\n\nA fact[^1].\n\n[^1]: Its source.');
    const boxes = screen.getAllByRole('checkbox');
    expect(boxes.map((b) => (b as HTMLInputElement).checked)).toEqual([true, false]);
    expect(boxes.every((b) => (b as HTMLInputElement).disabled)).toBe(true);
    expect(container.querySelector('section.footnotes')).toHaveTextContent('Its source.');
  });

  it("keeps the page's query on a footnote and its way back", () => {
    render(
      <MemoryRouter initialEntries={['/books/a-book/one?lang=en']}>
        <BookText text={'A fact[^1].\n\n[^1]: Its source.'} book="a-book" />
      </MemoryRouter>,
    );
    const [mark, back] = screen.getAllByRole('link');
    expect(mark).toHaveAttribute('href', '/books/a-book/one?lang=en#user-content-fn-1');
    expect(back.getAttribute('href')).toMatch(
      /^\/books\/a-book\/one\?lang=en#user-content-fnref-1/,
    );
  });

  it('reads $ as a dollar unless the book turns math on', () => {
    const { container, unmount } = draw('It costs $5 and $x^2$.');
    expect(container.textContent).toContain('$5 and $x^2$');
    expect(container.querySelector('.katex')).toBeNull();
    unmount();
    const drawn = draw('Then $x^2$ and\n\n$$\ny = 1\n$$', true);
    expect(drawn.container.querySelectorAll('.katex')).toHaveLength(2);
    expect(drawn.container.querySelector('.katex-display')).not.toBeNull();
  });

  // The ids the book's check found for its links must be the ones drawn
  it('draws every id a link of the sample book leads to', () => {
    for (const [name, text] of [
      ['counting-in-binary', counting],
      ['adding-two-numbers', adding],
    ]) {
      const { container, unmount } = render(
        <MemoryRouter>
          <BookText text={text} book="sample-book" math={bookMath} />
        </MemoryRouter>,
      );
      const local = [...container.querySelectorAll('a[href*="#"]')]
        .map((a) => a.getAttribute('href') ?? '')
        .filter((href) => href.startsWith(`/books/sample-book/${name}#`) || href.startsWith('/#'));
      for (const href of local) {
        const id = decodeURIComponent(href.slice(href.indexOf('#') + 1));
        expect(container.querySelector(`[id="${id}"]`), `${name}: ${href}`).not.toBeNull();
      }
      unmount();
    }
    const { container } = render(
      <MemoryRouter>
        <BookText text={counting} book="sample-book" math={bookMath} />
      </MemoryRouter>,
    );
    expect(container.querySelector('#what-a-row-of-bits-is-worth')).not.toBeNull();
  });
});

describe('a chapter of a translation', () => {
  it("takes each heading's id from its end and doesn't show it", () => {
    render(
      <MemoryRouter>
        <BookText
          text={
            '# Metoda `__str__` {#the-\\_\\_str\\_\\_-method}\n\n## Fără id\n\n## Afișare  {#printing}'
          }
          book="a-book"
          translated
        />
      </MemoryRouter>,
    );
    const headings = screen.getAllByRole('heading');
    expect(headings.map((h) => h.id)).toEqual(['the-__str__-method', '', 'printing']);
    expect(headings.map((h) => h.textContent)).toEqual(['Metoda __str__', 'Fără id', 'Afișare']);
  });

  it('has the English ids, so the same links lead to the same sections', () => {
    const { container } = render(
      <MemoryRouter>
        <BookText
          text={countingRo}
          book="sample-book"
          math={bookMath}
          translated
          query="?lang=en"
        />
      </MemoryRouter>,
    );
    const english = render(
      <MemoryRouter>
        <BookText text={counting} book="sample-book" math={bookMath} />
      </MemoryRouter>,
    );
    const ids = (root: Element) => [...root.querySelectorAll('h1, h2, h3')].map((h) => h.id);
    expect(ids(container)).toEqual(ids(english.container));
    expect(screen.getByRole('link', { name: 'Adunarea a două numere' })).toHaveAttribute(
      'href',
      '/books/sample-book/adding-two-numbers?lang=en#one-bit-at-a-time',
    );
  });
});

describe('the reader addresses', () => {
  it('makes a picture id from its file name only', () => {
    expect(pictureId('pictures/Half Adder.svg')).toBe('half-adder');
    expect(pictureId('noext')).toBe('noext');
  });

  it('keeps outside links and hashes, and maps chapter files', () => {
    expect(chapterHref('mailto:a@b.c', 'b')).toBe('mailto:a@b.c');
    expect(chapterHref('#x', 'b')).toBe('#x');
    expect(chapterHref('c.md#x#y', 'b')).toBe('/books/b/c#x#y');
    expect(chapterHref('pictures/a.svg', 'b')).toBe('pictures/a.svg');
  });

  it('keeps the text in English with the query on every link in the book', () => {
    expect(chapterHref('#x', 'b', '?lang=en')).toBe('?lang=en#x');
    expect(chapterHref('c.md#x', 'b', '?lang=en')).toBe('/books/b/c?lang=en#x');
    expect(chapterHref('c.md', 'b', '?lang=en')).toBe('/books/b/c?lang=en');
    expect(chapterHref('https://a.b/c.md', 'b', '?lang=en')).toBe('https://a.b/c.md');
    expect(chapterTarget('/books/b/c?lang=en#x', 'b')).toEqual({ chapter: 'c', id: 'x' });
    expect(chapterTarget('/books/b/c?lang=en', 'b')).toEqual({ chapter: 'c' });
    expect(sameChapterId('?lang=en#a%20b')).toBe('a b');
    expect(sameChapterId('#x')).toBe('x');
    expect(sameChapterId('/books/b/c#x')).toBeNull();
  });
});
