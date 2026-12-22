import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { useEffect } from 'react';
import i18n from 'i18next';
import type { BookIndex } from '@cyberstars/shared/books';

const h = vi.hoisted(() => ({
  role: undefined as string | undefined,
  authLoading: false,
  // Feature keys this account may not open
  closed: new Set<string>(),
  books: vi.fn(),
  chapter: vi.fn(),
  bookmark: vi.fn(),
  saved: vi.fn(),
  // Count the other chapters' pages for real, else as the tests set them
  counter: false,
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ user: h.role ? { role: h.role } : null, isLoading: h.authLoading }),
}));
vi.mock('@cyberstars/shared/features', () => ({
  canAccessFeature: (feature: string) => !h.closed.has(feature),
  PREVIEW_FEATURES: {},
}));
vi.mock('../../services/booksService', () => ({
  fetchBooks: () => h.books(),
  fetchChapter: (book: string, chapter: string, lang?: string) =>
    lang ? h.chapter(book, chapter, lang) : h.chapter(book, chapter),
  getBookmark: (book: string, signedIn: boolean) => h.bookmark(book, signedIn),
  saveBookmark: (...args: unknown[]) => h.saved(...args),
}));
vi.mock('./PageCounter', async (importOriginal) => {
  const real = await importOriginal<typeof import('./PageCounter')>();
  return {
    PageCounter: (props: Parameters<typeof real.PageCounter>[0]) =>
      h.counter ? <real.PageCounter {...props} /> : null,
  };
});
vi.mock('../../components/layout/Topbar', () => ({
  Topbar: ({ breadcrumb }: { breadcrumb?: { course?: string; lesson?: string } }) => (
    <header data-testid="topbar">
      {breadcrumb ? `${breadcrumb.course} / ${breadcrumb.lesson}` : 'no breadcrumb'}
    </header>
  ),
}));

import { BooksPage } from './BooksPage';
import { BookPage } from './BookPage';
import { ChapterPage } from './ChapterPage';
import { partsOf } from './bookParts';
import { forgetPages, pagesOf, rememberPages } from './bookPages';

function book(name: string, course: string, extra: Partial<BookIndex[number]> = {}) {
  return {
    name,
    title: `Book ${name}`,
    authors: ['Ada', 'Grace'],
    edition: '2',
    course,
    licence: { name: 'CC BY 4.0', url: 'https://licence.example' },
    source: { url: 'https://source.example', version: 'commit abc' },
    changes: 'converted to web pages, text unchanged',
    chapters: [
      {
        name: 'one',
        title: 'One',
        number: '1',
        original: 'https://source.example/one',
        part: 'First',
      },
      {
        name: 'two',
        title: 'Two',
        number: '2',
        original: 'https://source.example/two',
        part: 'First',
      },
      { name: 'three', title: 'Three', original: 'https://source.example/three' },
    ],
    lessons: [],
    ...extra,
  };
}

const SHELF: BookIndex = [
  book('linux-book', 'linux', {
    edition: undefined,
    codeLicence: { name: 'MIT License', url: 'https://mit.example' },
  }),
  book('py-book', 'python', { illustrators: ['Ida'], publisher: 'Pub House' }),
  book('rover-book', 'embedded'),
  book('odd-book', 'unknown-course'),
];

const BOOKMARK_DELAY = 1000;

let where = '';
let whereState: unknown = null;
function seeWhere(path: string, state: unknown) {
  where = path;
  whereState = state;
}
function Where() {
  const { pathname, search, hash, state } = useLocation();
  useEffect(() => seeWhere(pathname + search + hash, state), [pathname, search, hash, state]);
  return null;
}

function open(path: string, state?: unknown) {
  const { pathname, search, hash } = new URL(path, 'http://site.test');
  return render(
    <MemoryRouter initialEntries={[{ pathname, search, hash, state }]}>
      <Routes>
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:book" element={<BookPage />} />
        <Route path="/books/:book/:chapter" element={<ChapterPage />} />
      </Routes>
      <Where />
    </MemoryRouter>,
  );
}

beforeEach(async () => {
  // A test that switched to Romanian and failed leaves the next in English
  await i18n.changeLanguage('en');
  forgetPages();
  h.counter = false;
  h.role = undefined;
  h.authLoading = false;
  h.closed = new Set();
  h.books.mockReset().mockResolvedValue(SHELF);
  h.bookmark.mockReset().mockResolvedValue(null);
  h.saved.mockReset();
  h.chapter
    .mockReset()
    .mockImplementation((_book: string, chapter: string) =>
      Promise.resolve(
        `# Chapter ${chapter}\n\nSee [three's end](three.md#later) and [me](${chapter}.md#later).\n\n## Later\n\nMore, [here](#later), [one](one.md) and [two](two.md#later).`,
      ),
    );
});

describe('the Books page', () => {
  it('shows every book in one grid, in the order of the courses, each naming its own', async () => {
    open('/books');
    await screen.findByRole('link', { name: /Book py-book/ });
    const covers = within(screen.getByRole('list')).getAllByRole('link');
    expect(covers.map((a) => [a.getAttribute('href'), a.textContent])).toEqual([
      ['/books/py-book', 'PythonBook py-bookAda, Grace'],
      ['/books/linux-book', 'LinuxBook linux-bookAda, Grace'],
      ['/books/rover-book', 'Embedded ProgrammingBook rover-bookAda, Grace'],
      ['/books/odd-book', 'unknown-courseBook odd-bookAda, Grace'],
    ]);
  });

  it('hides the book of a course in preview', async () => {
    h.closed = new Set(['embeddedCourse']);
    open('/books');
    await screen.findByRole('link', { name: /Book py-book/ });
    expect(screen.queryByRole('link', { name: /Book rover-book/ })).toBeNull();
  });

  it('is not there for an account the Books are closed to', () => {
    h.closed = new Set(['books']);
    open('/books');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
  });

  it('waits for the account before saying a Books page is not there', async () => {
    h.closed = new Set(['books', 'embeddedCourse']);
    h.authLoading = true;
    for (const path of ['/books', '/books/py-book', '/books/py-book/one', '/books/rover-book']) {
      const { unmount } = open(path);
      await act(async () => {});
      expect(screen.queryByText('Page not found')).toBeNull();
      expect(screen.queryByRole('link', { name: /Book / })).toBeNull();
      unmount();
    }
  });

  it('says when there are no books', async () => {
    h.books.mockResolvedValue([]);
    open('/books');
    expect(await screen.findByText('No books yet.')).toBeInTheDocument();
  });

  it('says when the books fail to load, and tries again', async () => {
    h.books.mockRejectedValueOnce(new Error('down'));
    open('/books');
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('link', { name: /Book py-book/ })).toBeInTheDocument();
    expect(h.books).toHaveBeenCalledTimes(2);
  });
});

describe("a book's page", () => {
  it('shows the cover, the contents by part and the Sources', async () => {
    open('/books/py-book');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Book py-book' }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('topbar')).toHaveTextContent('Books / Book py-book');
    expect(screen.getByRole('link', { name: 'Start reading' })).toHaveAttribute(
      'href',
      '/books/py-book/one',
    );
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    expect(within(contents).getByRole('heading', { name: 'First' })).toBeInTheDocument();
    expect(
      within(contents)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['1One', '2Two', 'Three']);
    const sources = screen.getByRole('region', { name: 'Sources' });
    expect(within(sources).getByText('edition 2', { exact: false })).toBeInTheDocument();
    expect(within(sources).getByText('Ida')).toBeInTheDocument();
    expect(within(sources).getByText('Publisher')).toBeInTheDocument();
    expect(within(sources).getByText('Pub House')).toBeInTheDocument();
    expect(within(sources).getByRole('link', { name: 'The original book' })).toHaveAttribute(
      'href',
      'https://source.example',
    );
    expect(within(sources).getByRole('link', { name: 'CC BY 4.0' })).toHaveAttribute(
      'href',
      'https://licence.example',
    );
  });

  it("names the text's licence and the code's when the code has its own", async () => {
    open('/books/linux-book');
    const sources = await screen.findByRole('region', { name: 'Sources' });
    expect(within(sources).getByText('Licence of the text')).toBeInTheDocument();
    expect(within(sources).getByRole('link', { name: 'CC BY 4.0' })).toHaveAttribute(
      'href',
      'https://licence.example',
    );
    expect(within(sources).getByText('Licence of the code')).toBeInTheDocument();
    expect(within(sources).getByRole('link', { name: 'MIT License' })).toHaveAttribute(
      'href',
      'https://mit.example',
    );
    expect(within(sources).queryByText('Licence')).not.toBeInTheDocument();
    expect(within(sources).queryByText('Publisher')).not.toBeInTheDocument();
  });

  it('names no edition for a book that has none', async () => {
    open('/books/linux-book');
    const sources = await screen.findByRole('region', { name: 'Sources' });
    expect(within(sources).getByText('Book linux-book')).toBeInTheDocument();
    expect(within(sources).queryByText(/edition/)).not.toBeInTheDocument();
  });

  it('continues where the reader stopped, or starts from the beginning', async () => {
    h.role = 'USER';
    h.bookmark.mockResolvedValue({ chapter: 'two', block: 2 });
    open('/books/py-book');
    expect(await screen.findByRole('link', { name: 'Continue reading' })).toHaveAttribute(
      'href',
      '/books/py-book/two',
    );
    expect(screen.getByRole('link', { name: 'Start from the beginning' })).toHaveAttribute(
      'href',
      '/books/py-book/one',
    );
    expect(screen.queryByRole('link', { name: 'Start reading' })).not.toBeInTheDocument();
    expect(h.bookmark).toHaveBeenCalledWith('py-book', true);
  });

  it('only starts a book never opened, or whose bookmarked chapter is gone', async () => {
    h.bookmark.mockResolvedValue({ chapter: 'gone', block: 2 });
    open('/books/py-book');
    expect(await screen.findByRole('link', { name: 'Start reading' })).toBeInTheDocument();
    await waitFor(() => expect(h.bookmark).toHaveBeenCalledWith('py-book', false));
    expect(screen.queryByRole('link', { name: 'Continue reading' })).not.toBeInTheDocument();
  });

  it('is not there for a book that is not, or one of a course in preview', async () => {
    const { unmount } = open('/books/no-book');
    expect(await screen.findByText('Page not found')).toBeInTheDocument();
    unmount();
    h.closed = new Set(['embeddedCourse']);
    open('/books/rover-book');
    expect(await screen.findByText('Page not found')).toBeInTheDocument();
  });

  it('is not there while the Books are closed, and tries again after a failure', async () => {
    h.closed = new Set(['books']);
    const { unmount } = open('/books/py-book');
    expect(screen.getByText('Page not found')).toBeInTheDocument();
    unmount();
    h.closed = new Set();
    h.books.mockRejectedValueOnce(new Error('down'));
    open('/books/py-book');
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Book py-book');
  });
});

describe('a chapter', () => {
  it('shows its text, then its Sources leading to the same chapter in the original', async () => {
    h.counter = true;
    open('/books/py-book/two');
    expect(await screen.findByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
    expect(h.chapter).toHaveBeenCalledWith('py-book', 'two');
    expect(screen.getByTestId('topbar')).toHaveTextContent('Book py-book / Two');
    const sources = screen.getByRole('region', { name: 'Sources' });
    expect(
      within(sources).getByRole('link', { name: 'This chapter in the original' }),
    ).toHaveAttribute('href', 'https://source.example/two');
    // Each chapter one page here (jsdom lays nothing out), counted through
    expect(await screen.findByText('2/3')).toBeInTheDocument();
  });

  it('names the original book under a chapter when every chapter leads to the same page', async () => {
    const chapters = book('py-book', 'python').chapters.map((c) => ({
      ...c,
      original: 'https://source.example/book.php',
    }));
    h.books.mockResolvedValue([book('py-book', 'python', { chapters })]);
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    const sources = screen.getByRole('region', { name: 'Sources' });
    expect(within(sources).getByRole('link', { name: 'The original book' })).toHaveAttribute(
      'href',
      'https://source.example/book.php',
    );
    expect(
      within(sources).queryByRole('link', { name: 'This chapter in the original' }),
    ).toBeNull();
  });

  it("lists the book's chapters beside the page, the one being read marked", async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    const nav = screen.getByRole('navigation', { name: 'Contents' });
    expect(within(nav).getByRole('link', { name: 'Book py-book' })).toHaveAttribute(
      'href',
      '/books/py-book',
    );
    expect(within(nav).getByText('First')).toBeInTheDocument();
    const chapters = within(nav).getAllByRole('link').slice(1);
    expect(chapters.map((a) => a.textContent)).toEqual(['1One', '2Two', 'Three']);
    expect(chapters[1]).toHaveAttribute('aria-current', 'page');
    expect(chapters[0]).not.toHaveAttribute('aria-current');
    fireEvent.click(chapters[2]);
    expect(await screen.findByRole('heading', { name: 'Chapter three' })).toBeInTheDocument();
  });

  it('turns to the next and previous chapter with the buttons and the arrow keys', async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    fireEvent.click(screen.getByRole('button', { name: 'Next chapter' }));
    expect(await screen.findByRole('heading', { name: 'Chapter three' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next chapter' })).toBeDisabled();
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(await screen.findByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'PageUp' });
    expect(await screen.findByRole('heading', { name: 'Chapter one' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous chapter' })).toBeDisabled();
    fireEvent.keyDown(window, { key: 'ArrowRight', ctrlKey: true });
    fireEvent.keyDown(window, { key: 'ArrowRight', target: document.body });
    expect(await screen.findByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
    expect(where).toBe('/books/py-book/two');
  });

  it('turns nothing with the arrow keys while the chapter loads or after it failed', async () => {
    let arrive: (text: string) => void = () => {};
    h.chapter.mockReturnValueOnce(new Promise<string>((resolve) => (arrive = resolve)));
    open('/books/py-book/two');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(where).toBe('/books/py-book/two');
    await act(async () => arrive('# Chapter two'));
    await screen.findByRole('heading', { name: 'Chapter two' });
    h.chapter.mockRejectedValueOnce(new Error('down'));
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await screen.findByRole('button', { name: 'Try again' });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    expect(where).toBe('/books/py-book/three');
  });

  it('leaves the arrow keys alone while typing', async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    const field = document.createElement('input');
    document.body.append(field);
    fireEvent.keyDown(field, { key: 'ArrowRight' });
    expect(where).toBe('/books/py-book/two');
    field.remove();
  });

  it("leaves the arrow keys to a live example's tabs and buttons", async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    const demo = document.createElement('figure');
    demo.className = 'book-demo';
    const tab = document.createElement('button');
    demo.append(tab);
    document.body.append(demo);
    fireEvent.keyDown(tab, { key: 'ArrowRight' });
    fireEvent.keyDown(tab, { key: 'PageDown' });
    expect(where).toBe('/books/py-book/two');
    demo.remove();
  });

  it('leaves the keys to the section beside the page, a dialog, or whoever took them', async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    fireEvent.click(screen.getByRole('link', { name: "three's end" }));
    const aside = await screen.findByRole('complementary');
    fireEvent.keyDown(aside, { key: 'ArrowRight' });
    expect(where).toBe('/books/py-book/two');
    fireEvent.keyDown(window, { key: 'Escape' });
    const dialog = document.createElement('div');
    dialog.setAttribute('role', 'dialog');
    document.body.append(dialog);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(where).toBe('/books/py-book/two');
    dialog.remove();
    const taken = new KeyboardEvent('keydown', { key: 'ArrowRight', cancelable: true });
    taken.preventDefault();
    act(() => void window.dispatchEvent(taken));
    expect(where).toBe('/books/py-book/two');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(await screen.findByRole('heading', { name: 'Chapter three' })).toBeInTheDocument();
  });

  it('turns with a swipe on a touch screen, not with a mouse drag', async () => {
    open('/books/py-book/two');
    const text = (await screen.findByRole('heading', { name: 'Chapter two' })).closest('article')!;
    fireEvent.pointerDown(text, { pointerType: 'mouse', clientX: 300, clientY: 100, pointerId: 1 });
    fireEvent.pointerUp(text, { pointerType: 'mouse', clientX: 50, clientY: 100, pointerId: 1 });
    expect(where).toBe('/books/py-book/two');
    // Mostly up and down is a scroll
    fireEvent.pointerDown(text, { pointerType: 'touch', clientX: 300, clientY: 100, pointerId: 2 });
    fireEvent.pointerUp(text, { pointerType: 'touch', clientX: 240, clientY: 300, pointerId: 2 });
    expect(where).toBe('/books/py-book/two');
    fireEvent.pointerDown(text, { pointerType: 'touch', clientX: 300, clientY: 100, pointerId: 3 });
    fireEvent.pointerUp(text, { pointerType: 'touch', clientX: 50, clientY: 110, pointerId: 3 });
    expect(await screen.findByRole('heading', { name: 'Chapter three' })).toBeInTheDocument();
    const next = screen.getByRole('heading', { name: 'Chapter three' }).closest('article')!;
    fireEvent.pointerDown(next, { pointerType: 'touch', clientX: 50, clientY: 100, pointerId: 4 });
    fireEvent.pointerCancel(next);
    fireEvent.pointerUp(next, { pointerType: 'touch', clientX: 300, clientY: 100, pointerId: 4 });
    expect(where).toBe('/books/py-book/three');
    fireEvent.pointerDown(next, { pointerType: 'touch', clientX: 50, clientY: 100, pointerId: 5 });
    fireEvent.pointerUp(next, { pointerType: 'touch', clientX: 300, clientY: 100, pointerId: 5 });
    expect(await screen.findByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
  });

  it("leaves a drag in a live example's editor to the editor", async () => {
    open('/books/py-book/two');
    const text = (await screen.findByRole('heading', { name: 'Chapter two' })).closest('article')!;
    const demo = document.createElement('figure');
    demo.className = 'book-demo';
    const editor = document.createElement('div');
    demo.append(editor);
    text.append(demo);
    fireEvent.pointerDown(editor, {
      pointerType: 'touch',
      clientX: 300,
      clientY: 100,
      pointerId: 1,
    });
    fireEvent.pointerUp(editor, { pointerType: 'touch', clientX: 50, clientY: 100, pointerId: 1 });
    expect(where).toBe('/books/py-book/two');
    demo.remove();
  });

  it('opens at a section a link names', async () => {
    const scrolled = vi.fn();
    Element.prototype.scrollIntoView = scrolled;
    open('/books/py-book/two#later');
    await screen.findByRole('heading', { name: 'Later' });
    await waitFor(() => expect(scrolled).toHaveBeenCalled());
    expect(scrolled.mock.contexts[0]).toBe(screen.getByRole('heading', { name: 'Later' }));
  });

  it('says when the chapter fails to load, and tries again', async () => {
    h.chapter.mockRejectedValueOnce(new Error('down'));
    open('/books/py-book/one');
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Chapter one' })).toBeInTheDocument();
  });

  it('loads the math only for a book that turns it on', async () => {
    h.books.mockResolvedValue([book('maths', 'python', { math: true }), book('plain', 'java')]);
    h.chapter.mockResolvedValue('Then $x^2$.');
    const { unmount, container } = open('/books/plain/one');
    await screen.findByText('Then $x^2$.');
    expect(container.querySelector('.katex')).toBeNull();
    unmount();
    const drawn = open('/books/maths/one');
    await waitFor(() => expect(drawn.container.querySelector('.katex')).not.toBeNull());
  });

  it('is not there for a chapter that is not, or while the Books are closed', async () => {
    open('/books/py-book/nine');
    expect(await screen.findByText('Page not found')).toBeInTheDocument();
    h.closed = new Set(['books']);
    open('/books/py-book/one');
    expect(screen.getAllByText('Page not found')).toHaveLength(2);
  });

  it('tries the books again after they fail to load', async () => {
    h.books.mockRejectedValueOnce(new Error('down'));
    open('/books/py-book/one');
    fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Chapter one' })).toBeInTheDocument();
  });
});

describe('another chapter beside the page', () => {
  async function openAside() {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    const link = screen.getByRole('link', { name: "three's end" });
    link.focus();
    fireEvent.click(link);
    return {
      aside: await screen.findByRole('complementary', { name: 'Three, beside the page' }),
      link,
    };
  }

  it('shows the section a link names, the page staying where it is', async () => {
    const { aside } = await openAside();
    expect(where).toBe('/books/py-book/two');
    expect(await within(aside).findByRole('heading', { name: 'Later' })).toBeVisible();
    expect(within(aside).queryByRole('heading', { name: 'Chapter three' })).toBeNull();
    expect(within(aside).getByRole('link', { name: 'Open the chapter' })).toHaveAttribute(
      'href',
      '/books/py-book/three#later',
    );
    expect(aside).toHaveFocus();
    expect(screen.getByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
  });

  it('follows its own links there, and one to the chapter being read on the page', async () => {
    const { aside } = await openAside();
    await within(aside).findByRole('heading', { name: 'Later' });
    fireEvent.click(within(aside).getByRole('link', { name: 'one' }));
    const one = await screen.findByRole('complementary', { name: 'One, beside the page' });
    expect(await within(one).findByRole('heading', { name: 'Chapter one' })).toBeVisible();
    fireEvent.click(within(one).getAllByRole('link', { name: 'here' })[0]);
    expect(within(one).queryByRole('heading', { name: 'Chapter one' })).toBeNull();
    expect(within(one).getByRole('heading', { name: 'Later' })).toBeVisible();
    fireEvent.click(within(one).getAllByRole('link', { name: 'two' })[0]);
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(where).toBe('/books/py-book/two#later');
  });

  it('leaves a link to the page it is on, and a click with a key held, to the page', async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    fireEvent.click(screen.getAllByRole('link', { name: 'me' })[0]);
    expect(where).toBe('/books/py-book/two#later');
    fireEvent.click(screen.getByRole('link', { name: "three's end" }), { ctrlKey: true });
    expect(screen.queryByRole('complementary')).toBeNull();
  });

  it('closes with its X, Escape or a tap beside it, giving the focus back', async () => {
    const first = await openAside();
    fireEvent.click(within(first.aside).getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('complementary')).toBeNull();
    expect(first.link).toHaveFocus();
    fireEvent.click(first.link);
    await screen.findByRole('complementary');
    const demo = document.createElement('figure');
    demo.className = 'book-demo';
    screen.getByRole('complementary').append(demo);
    fireEvent.keyDown(demo, { key: 'Escape' });
    expect(screen.getByRole('complementary')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('complementary')).toBeNull();
    fireEvent.click(first.link);
    await screen.findByRole('complementary');
    fireEvent.click(document.querySelector('.chapter-aside-backdrop')!);
    expect(screen.queryByRole('complementary')).toBeNull();
  });

  it('opens the chapter in full from its link', async () => {
    const { aside } = await openAside();
    fireEvent.click(within(aside).getByRole('link', { name: 'Open the chapter' }));
    expect(await screen.findByRole('heading', { name: 'Chapter three' })).toBeInTheDocument();
    expect(where).toBe('/books/py-book/three#later');
    expect(screen.queryByRole('complementary')).toBeNull();
  });

  it('says when the section fails to load, and tries again', async () => {
    open('/books/py-book/two');
    await screen.findByRole('heading', { name: 'Chapter two' });
    h.chapter.mockRejectedValueOnce(new Error('down'));
    fireEvent.click(screen.getByRole('link', { name: "three's end" }));
    const aside = await screen.findByRole('complementary');
    fireEvent.click(await within(aside).findByRole('button', { name: 'Try again' }));
    expect(await within(aside).findByRole('heading', { name: 'Later' })).toBeVisible();
  });
});

describe('a translated book', () => {
  const RO = {
    title: 'Cartea py',
    translators: ['echipa CyberStars'],
    date: '2026-12-19',
    chapters: { one: 'Unu', two: 'Doi', three: 'Trei' },
    parts: { First: 'Prima' },
    changes: 'convertită în pagini web',
  };
  const TRANSLATED: BookIndex = [
    book('py-book', 'python', { translations: { ro: RO } }),
    book('linux-book', 'linux', {
      notTranslated: { ro: { note: 'Nu se poate traduce.', url: 'https://rules.example' } },
    }),
  ];
  beforeEach(() => {
    h.books.mockResolvedValue(TRANSLATED);
    h.chapter.mockImplementation((_book: string, chapter: string, lang?: string) =>
      Promise.resolve(
        lang === 'ro'
          ? `# Capitolul ${chapter} {#chapter-${chapter}}\n\nVezi [doi](two.md#later).\n\n## Mai târziu {#later}\n\nMai mult.`
          : `# Chapter ${chapter}\n\nSee [two](two.md#later).\n\n## Later\n\nMore.`,
      ),
    );
  });
  afterEach(async () => {
    await i18n.changeLanguage('en');
  });

  it('shows its cover, contents and parts in Romanian, its Sources naming the translation', async () => {
    await i18n.changeLanguage('ro');
    const shelf = open('/books');
    expect(await screen.findByText('Cartea py')).toBeInTheDocument();
    shelf.unmount();
    open('/books/py-book');
    expect(await screen.findByRole('heading', { name: 'Cartea py', level: 1 })).toBeInTheDocument();
    const contents = screen.getByRole('navigation', { name: 'Cuprins' });
    expect(within(contents).getByRole('heading', { name: 'Prima' })).toBeInTheDocument();
    expect(
      within(contents)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['1Unu', '2Doi', 'Trei']);
    const sources = screen.getByRole('region', { name: 'Surse' });
    expect(within(sources).getByText('Book py-book')).toBeInTheDocument();
    expect(
      within(sources).getByText('Tradus din engleză de echipa CyberStars, 19 decembrie 2026'),
    ).toBeInTheDocument();
    expect(within(sources).getByText('Licența traducerii')).toBeInTheDocument();
    expect(within(sources).getByText('convertită în pagini web')).toBeInTheDocument();
  });

  it('opens a chapter in Romanian, its English one a click away at the same place', async () => {
    await i18n.changeLanguage('ro');
    open('/books/py-book/two');
    expect(await screen.findByRole('heading', { name: 'Capitolul two' })).toHaveAttribute(
      'id',
      'chapter-two',
    );
    expect(h.chapter).toHaveBeenCalledWith('py-book', 'two', 'ro');
    expect(screen.getByTestId('topbar')).toHaveTextContent('Cartea py / Doi');
    expect(screen.getByRole('link', { name: '2Doi' })).toHaveAttribute(
      'href',
      '/books/py-book/two',
    );
    const sources = screen.getByRole('region', { name: 'Surse' });
    expect(within(sources).getByText('Traducerea')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Citește în engleză' }));
    expect(await screen.findByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
    expect(where).toBe('/books/py-book/two?lang=en');
    expect(whereState).toEqual({ block: 0 });
    // The book named as its text, in English, its links keeping the English text
    expect(screen.getByRole('link', { name: '1One' })).toHaveAttribute(
      'href',
      '/books/py-book/one?lang=en',
    );
    expect(screen.getByRole('link', { name: 'two' })).toHaveAttribute(
      'href',
      '/books/py-book/two?lang=en#later',
    );
    expect(screen.queryByText('Traducerea')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Citește în română' }));
    expect(await screen.findByRole('heading', { name: 'Capitolul two' })).toBeInTheDocument();
    expect(where).toBe('/books/py-book/two');
    // Switching the language moves the reader nowhere: nothing is saved
    expect(h.saved).not.toHaveBeenCalled();
  });

  it('opens in English with the site in English, with no language to switch to', async () => {
    open('/books/py-book/two');
    expect(await screen.findByRole('heading', { name: 'Chapter two' })).toBeInTheDocument();
    expect(h.chapter).toHaveBeenCalledWith('py-book', 'two');
    expect(screen.getByTestId('topbar')).toHaveTextContent('Book py-book / Two');
    expect(screen.queryByRole('button', { name: /Read/ })).toBeNull();
  });

  it('says in Romanian why a book has no translation, and nothing in English', async () => {
    await i18n.changeLanguage('ro');
    const ro = open('/books/linux-book/one');
    await screen.findByRole('heading', { name: 'Chapter one' });
    expect(screen.getByText('Nu se poate traduce.', { exact: false })).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Regulile autorului pentru traduceri' }),
    ).toHaveAttribute('href', 'https://rules.example');
    expect(screen.queryByRole('button', { name: /Citește/ })).toBeNull();
    ro.unmount();
    await i18n.changeLanguage('en');
    open('/books/linux-book/one');
    await screen.findByRole('heading', { name: 'Chapter one' });
    expect(screen.queryByText('Nu se poate traduce.', { exact: false })).toBeNull();
  });
});

describe('a chapter in pages', () => {
  // A layout jsdom doesn't make: the page is 100px tall and each block of the
  // text 40px (or as `tall` says), 5px apart
  let resized: (() => void) | undefined;
  let width = 600;
  let block = 40;
  const tall = new Map<number, number>();
  const heightOf = (i: number) => tall.get(i) ?? block;
  beforeEach(() => {
    // The chapters around two take 3 pages each at both widths the tests use,
    // so two's pages are numbered 4 to 6 of 9
    for (const w of [600, 400]) {
      for (const chapter of ['one', 'three']) {
        rememberPages('py-book', chapter, { width: w, height: 100 }, 3);
      }
    }
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (
      this: Element,
    ) {
      const parent = this.parentElement;
      const i = parent?.tagName === 'ARTICLE' ? [...parent.children].indexOf(this) : 0;
      let top = 0;
      for (let j = 0; j < i; j++) top += heightOf(j) + 5;
      return { top, bottom: top + heightOf(i) } as DOMRect;
    });
    vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.tagName === 'ARTICLE' ? 100 : 0;
    });
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => width);
    // The box with the scrollbar's room, which the book's pages are counted by
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.tagName === 'ARTICLE' ? 100 : 0;
    });
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockImplementation(() => width);
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resized = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    width = 600;
    block = 40;
    tall.clear();
  });

  it('numbers the pages through the whole book, counting the other chapters', async () => {
    forgetPages();
    h.counter = true;
    open('/books/py-book/two');
    // Until every chapter is counted, the page's number in the chapter
    expect(await screen.findByText('1/3')).toBeInTheDocument();
    expect(await screen.findByText('4/9')).toBeInTheDocument();
    expect(h.chapter).toHaveBeenCalledWith('py-book', 'one');
    expect(h.chapter).toHaveBeenCalledWith('py-book', 'three');
    // Drawn out of sight only while counting
    expect(document.querySelector('.chapter-counter')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getByText('5/9')).toBeInTheDocument();
  });

  it("keeps the chapter's numbers while another chapter fails to load, and tries it again", async () => {
    forgetPages();
    h.counter = true;
    const read = h.chapter.getMockImplementation()!;
    let failures = 1;
    h.chapter.mockImplementation((book: string, chapter: string) =>
      chapter === 'one' && failures-- > 0
        ? Promise.reject(new Error('offline'))
        : read(book, chapter),
    );
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      open('/books/py-book/two');
      await waitFor(() => expect(pagesOf('py-book', 'three', { width: 600, height: 100 })).toBe(3));
      expect(screen.getByText('1/3')).toBeInTheDocument();
      act(() => vi.advanceTimersByTime(5000));
      expect(await screen.findByText('4/9')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('counts the book again only once a new size stays', async () => {
    forgetPages();
    h.counter = true;
    open('/books/py-book/two');
    await screen.findByText('4/9');
    const fetched = h.chapter.mock.calls.length;
    vi.useFakeTimers();
    try {
      for (const w of [590, 580, 400]) {
        width = w;
        act(() => resized?.());
        act(() => vi.advanceTimersByTime(100));
      }
      expect(h.chapter).toHaveBeenCalledTimes(fetched);
      act(() => vi.advanceTimersByTime(300));
    } finally {
      vi.useRealTimers();
    }
    expect(await screen.findByText('4/9')).toBeInTheDocument();
    expect(h.chapter).toHaveBeenCalledTimes(fetched + 2);
    expect(pagesOf('py-book', 'one', { width: 400, height: 100 })).toBe(3);
    expect(pagesOf('py-book', 'one', { width: 590, height: 100 })).toBeUndefined();
  });

  it('keeps the pages of the last four sizes only', () => {
    forgetPages();
    for (const width of [1, 2, 3, 4, 5])
      rememberPages('py-book', 'one', { width, height: 9 }, width);
    expect(pagesOf('py-book', 'one', { width: 1, height: 9 })).toBeUndefined();
    expect(pagesOf('py-book', 'one', { width: 5, height: 9 })).toBe(5);
    // A size counted again is the newest
    rememberPages('py-book', 'two', { width: 2, height: 9 }, 1);
    rememberPages('py-book', 'one', { width: 6, height: 9 }, 6);
    expect(pagesOf('py-book', 'one', { width: 2, height: 9 })).toBe(2);
    expect(pagesOf('py-book', 'one', { width: 3, height: 9 })).toBeUndefined();
  });

  it('shows a page at a time, a heading with the text under it', async () => {
    open('/books/py-book/two');
    await screen.findByText('4/9');
    const article = screen.getByRole('article');
    const shown = () =>
      [...article.children].filter((b) => !(b as HTMLElement).hidden).map((b) => b.tagName);
    expect(shown()).toEqual(['H1', 'P']);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(screen.getByText('5/9')).toBeInTheDocument();
    expect(shown()).toEqual(['H2', 'P']);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(shown()).toEqual(['SECTION']);
    expect(screen.getByRole('button', { name: 'Next chapter' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Previous page' }));
    expect(screen.getByText('5/9')).toBeInTheDocument();

    // Made again for another width, on the same place
    width = 400;
    act(() => resized?.());
    expect(screen.getByText('5/9')).toBeInTheDocument();
    // The same size changes nothing
    act(() => resized?.());
    expect(shown()).toEqual(['H2', 'P']);
  });

  it('opens on the last page coming back from the next chapter, and at a section', async () => {
    const { unmount } = open('/books/py-book/two', { page: 'last' });
    expect(await screen.findByText('6/9')).toBeInTheDocument();
    // Turned back a page, it stays there when the pages are made again
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    width = 400;
    act(() => resized?.());
    expect(screen.getByText('5/9')).toBeInTheDocument();
    unmount();
    open('/books/py-book/two#later');
    expect(await screen.findByText('5/9')).toBeInTheDocument();
  });

  it('keeps the place in either language: a bookmark, and a switch to the other', async () => {
    await i18n.changeLanguage('ro');
    const ro = { title: 'Cartea py', translators: ['echipa'], date: '2026-12-19', chapters: {} };
    h.books.mockResolvedValue([book('py-book', 'python', { translations: { ro } })]);
    // The translation's chapters are counted apart, here as the English ones
    for (const chapter of ['one', 'three']) {
      rememberPages('py-book/ro', chapter, { width: 600, height: 100 }, 3);
    }
    // A bookmark made reading in English opens on the same block in Romanian
    h.bookmark.mockResolvedValue({ chapter: 'two', block: 3 });
    open('/books/py-book');
    fireEvent.click(await screen.findByRole('link', { name: 'Continuă să citești' }));
    expect(await screen.findByText('5/9')).toBeInTheDocument();
    expect(h.chapter).toHaveBeenCalledWith('py-book', 'two', 'ro');
    fireEvent.click(screen.getByRole('button', { name: 'Pagina următoare' }));
    expect(screen.getByText('6/9')).toBeInTheDocument();
    // The English chapter opens on the same page, the place saved as it closes
    fireEvent.click(screen.getByRole('button', { name: 'Citește în engleză' }));
    await waitFor(() => expect(where).toBe('/books/py-book/two?lang=en'));
    expect(await screen.findByText('6/9')).toBeInTheDocument();
    const [, saved] = h.saved.mock.calls[0];
    expect(saved).toEqual({ chapter: 'two', block: 4 });
    expect(whereState).toEqual({ block: 4 });
    await i18n.changeLanguage('en');
  });

  it('opens on the page holding the bookmarked block, from "Continue reading"', async () => {
    h.bookmark.mockResolvedValue({ chapter: 'two', block: 3 });
    const { unmount } = open('/books/py-book');
    fireEvent.click(await screen.findByRole('link', { name: 'Continue reading' }));
    expect(await screen.findByText('5/9')).toBeInTheDocument();
    expect(where).toBe('/books/py-book/two');
    // Only opened, the bookmark stays as it was
    unmount();
    expect(h.saved).not.toHaveBeenCalled();
  });

  it('saves nothing for a chapter only opened: at a section, a block or its last page', async () => {
    h.role = 'USER';
    for (const [path, state] of [
      ['/books/py-book/two#later', undefined],
      ['/books/py-book/two', { block: 3 }],
      ['/books/py-book/two', { page: 'last' }],
    ] as const) {
      const { unmount } = open(path, state);
      await screen.findByText(/^[56]\/9$/);
      vi.useFakeTimers();
      try {
        act(() => vi.advanceTimersByTime(2000));
        // Made again for another width, the reader still hasn't moved
        width = 400;
        act(() => resized?.());
        act(() => vi.advanceTimersByTime(2000));
        fireEvent(window, new Event('pagehide'));
        unmount();
      } finally {
        vi.useRealTimers();
        width = 600;
      }
    }
    expect(h.saved).not.toHaveBeenCalled();
  });

  it('reopens where the reader was after a reload, not where the chapter was opened', async () => {
    const { unmount } = open('/books/py-book/two#later');
    await screen.findByText('5/9');
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
      act(() => vi.advanceTimersByTime(BOOKMARK_DELAY));
    } finally {
      vi.useRealTimers();
    }
    expect(h.saved).toHaveBeenCalledWith('py-book', { chapter: 'two', block: 4 }, false, false);
    expect(where).toBe('/books/py-book/two');
    expect(whereState).toEqual({ block: 4 });
    unmount();
    // The same history entry, opened again
    open(where, whereState);
    expect(await screen.findByText('6/9')).toBeInTheDocument();
  });

  it('writes the place into the history when the page goes away, not once it closed', async () => {
    open('/books/py-book/two');
    await screen.findByText('4/9');
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    fireEvent(window, new Event('pagehide'));
    expect(whereState).toEqual({ block: 2 });
    // Left for another chapter before the place was saved: saved, and the
    // other chapter's address kept
    fireEvent.click(screen.getByRole('button', { name: 'Previous page' }));
    fireEvent.click(screen.getByRole('link', { name: "three's end" }));
    const aside = await screen.findByRole('complementary', { name: 'Three, beside the page' });
    fireEvent.click(within(aside).getByRole('link', { name: 'Open the chapter' }));
    // Three's second page, after two's three
    await screen.findByText('8/9');
    expect(h.saved).toHaveBeenLastCalledWith('py-book', { chapter: 'two', block: 0 }, false, false);
    expect(where).toBe('/books/py-book/three#later');
  });

  it('saves a section followed in the chapter, at its block', async () => {
    const { unmount } = open('/books/py-book/two');
    await screen.findByText('4/9');
    fireEvent.click(screen.getAllByRole('link', { name: 'me' })[0]);
    expect(await screen.findByText('5/9')).toBeInTheDocument();
    unmount();
    expect(h.saved).toHaveBeenCalledTimes(1);
    expect(h.saved).toHaveBeenCalledWith('py-book', { chapter: 'two', block: 2 }, false, false);
  });

  it('saves the chapter a page turn opens, on its first or its last page', async () => {
    const { unmount } = open('/books/py-book/two');
    await screen.findByText('4/9');
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    await screen.findByRole('heading', { name: 'Chapter three' });
    await screen.findByText('7/9');
    expect(h.saved).toHaveBeenLastCalledWith('py-book', { chapter: 'two', block: 4 }, false, false);
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    await waitFor(() => expect(where).toBe('/books/py-book/two'));
    await screen.findByText('6/9');
    expect(h.saved).toHaveBeenLastCalledWith(
      'py-book',
      { chapter: 'three', block: 0 },
      false,
      false,
    );
    unmount();
    expect(h.saved).toHaveBeenLastCalledWith('py-book', { chapter: 'two', block: 4 }, false, false);
  });

  it('saves the block at the top of the page once the pages stay still', async () => {
    h.role = 'USER';
    open('/books/py-book/two');
    await screen.findByText('4/9');
    vi.useFakeTimers();
    try {
      fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
      fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
      act(() => vi.advanceTimersByTime(999));
      expect(h.saved).not.toHaveBeenCalled();
      act(() => vi.advanceTimersByTime(1));
      expect(h.saved).toHaveBeenCalledTimes(1);
      expect(h.saved).toHaveBeenCalledWith('py-book', { chapter: 'two', block: 4 }, true, false);
    } finally {
      vi.useRealTimers();
    }
  });

  it('saves the place at once when the chapter closes, as a guest too', async () => {
    const { unmount } = open('/books/py-book/two');
    await screen.findByText('4/9');
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    unmount();
    expect(h.saved).toHaveBeenCalledTimes(1);
    expect(h.saved).toHaveBeenCalledWith('py-book', { chapter: 'two', block: 2 }, false, false);
  });

  it('saves the place so it outlives the page, when the page goes away', async () => {
    h.role = 'USER';
    open('/books/py-book/two');
    await screen.findByText('4/9');
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    fireEvent(window, new Event('pagehide'));
    expect(h.saved).toHaveBeenCalledTimes(1);
    expect(h.saved).toHaveBeenCalledWith('py-book', { chapter: 'two', block: 2 }, true, true);
  });

  it('scrolls a page taller than the screen with PageDown and PageUp before turning', async () => {
    vi.spyOn(HTMLElement.prototype, 'scrollHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.tagName === 'ARTICLE' ? 250 : 0;
    });
    open('/books/py-book/two');
    await screen.findByText('4/9');
    const article = screen.getByRole('article');
    fireEvent.keyDown(window, { key: 'PageDown' });
    expect(article.scrollTop).toBe(90);
    fireEvent.keyDown(window, { key: 'PageDown' });
    expect(article.scrollTop).toBe(150);
    expect(screen.getByText('4/9')).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'PageUp' });
    expect(article.scrollTop).toBe(60);
    fireEvent.keyDown(window, { key: 'PageDown' });
    fireEvent.keyDown(window, { key: 'PageDown' });
    expect(screen.getByText('5/9')).toBeInTheDocument();
    expect(article.scrollTop).toBe(0);
    fireEvent.keyDown(window, { key: 'PageUp' });
    expect(screen.getByText('4/9')).toBeInTheDocument();
  });

  it('keeps a linked section in view when a picture above it arrives', async () => {
    // Four blocks to a page: the section starts in the middle of page 2
    block = 20;
    h.chapter.mockResolvedValue('# Chapter two\n\nA\n\nB\n\nC\n\nD\n\nE\n\n## Later\n\nF');
    open('/books/py-book/two#later');
    expect(await screen.findByText('5/9')).toBeInTheDocument();
    const later = screen.getByRole('heading', { name: 'Later' });
    expect(later).toBeVisible();
    tall.set(1, 70);
    fireEvent.load(screen.getByText('A'));
    expect(screen.getByText('6/9')).toBeInTheDocument();
    expect(later).toBeVisible();
  });

  it('stays on the last page when a picture on it arrives', async () => {
    block = 20;
    h.chapter.mockResolvedValue('# Chapter two\n\nA\n\nB\n\nC\n\nD\n\nE');
    open('/books/py-book/two', { page: 'last' });
    expect(await screen.findByText('5/8')).toBeInTheDocument();
    tall.set(4, 90);
    fireEvent.load(screen.getByText('D'));
    expect(screen.getByText('6/9')).toBeInTheDocument();
  });

  it('leaves a swipe over a listing that scrolls sideways to the listing', async () => {
    h.chapter.mockResolvedValue('```text\nwide\n```');
    vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.tagName === 'PRE' ? 900 : 0;
    });
    open('/books/py-book/two');
    await screen.findByText('4/7');
    const listing = screen.getByText('wide');
    fireEvent.pointerDown(listing, {
      pointerType: 'touch',
      clientX: 300,
      clientY: 10,
      pointerId: 1,
    });
    fireEvent.pointerUp(listing, { pointerType: 'touch', clientX: 20, clientY: 10, pointerId: 1 });
    expect(where).toBe('/books/py-book/two');
    // From a drawing in it too, as KaTeX's roots are
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    listing.append(svg);
    fireEvent.pointerDown(svg, { pointerType: 'touch', clientX: 300, clientY: 10, pointerId: 2 });
    fireEvent.pointerUp(svg, { pointerType: 'touch', clientX: 20, clientY: 10, pointerId: 2 });
    expect(where).toBe('/books/py-book/two');
  });
});

describe('partsOf', () => {
  it('keeps the chapters of a part together, in order', () => {
    const parts = partsOf(book('a', 'python').chapters);
    expect(parts.map((p) => [p.part, p.chapters.map((c) => c.name)])).toEqual([
      ['First', ['one', 'two']],
      [undefined, ['three']],
    ]);
  });
});
