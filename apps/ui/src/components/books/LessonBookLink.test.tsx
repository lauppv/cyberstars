import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import i18n from 'i18next';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import type { BookIndex } from '@cyberstars/shared/books';

const h = vi.hoisted(() => ({
  role: 'USER' as string | undefined,
  authLoading: false,
  // Feature keys this account may not open
  closed: new Set<string>(),
  books: vi.fn(),
}));

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ user: h.role ? { role: h.role } : null, isLoading: h.authLoading }),
}));
vi.mock('@cyberstars/shared/features', () => ({
  canAccessFeature: (feature: string) => !h.closed.has(feature),
  PREVIEW_FEATURES: {},
}));
vi.mock('../../services/booksService', () => ({ fetchBooks: () => h.books() }));

import { LessonBookLink } from './LessonBookLink';

function book(name: string, course: string, lessons: BookIndex[number]['lessons']) {
  return {
    name,
    title: `Book ${name}`,
    authors: ['Ada'],
    edition: '1',
    course,
    licence: { name: 'CC BY 4.0', url: 'https://licence.example' },
    source: { url: 'https://source.example', version: 'v1' },
    changes: 'none',
    chapters: [{ name: 'one', title: 'One', original: 'https://source.example/one' }],
    lessons,
  };
}

const SHELF: BookIndex = [
  book('c-first', 'c', [{ lesson: 'pointers', chapter: 'one' }]),
  book('c-second', 'c', [{ lesson: 'threads', chapter: 'one', section: 'a lock' }]),
  book('rover-book', 'embedded', [{ lesson: 'blink', chapter: 'one' }]),
];

function show(course: string, lesson: string) {
  return render(
    <MemoryRouter>
      <LessonBookLink course={course} lesson={lesson} />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  h.role = 'USER';
  h.authLoading = false;
  h.closed = new Set();
  h.books.mockReset().mockResolvedValue(SHELF);
});

describe('LessonBookLink', () => {
  it("leads to the chapter of the book that links the lesson, among the course's books", async () => {
    show('c', 'pointers');
    expect(await screen.findByRole('link', { name: 'Read more in Book c-first' })).toHaveAttribute(
      'href',
      '/books/c-first/one',
    );
  });

  it('leads to the section, when the book names one', async () => {
    show('c', 'threads');
    expect(await screen.findByRole('link', { name: 'Read more in Book c-second' })).toHaveAttribute(
      'href',
      '/books/c-second/one#a%20lock',
    );
  });

  it('shows nothing for a lesson no book links to, or one of another course', async () => {
    const { container, unmount } = show('c', 'loops');
    await waitFor(() => expect(h.books).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
    unmount();
    const other = show('python', 'pointers');
    await waitFor(() => expect(h.books).toHaveBeenCalledTimes(2));
    expect(other.container).toBeEmptyDOMElement();
  });

  it('shows the book of a course in preview only to who sees the course', async () => {
    h.closed = new Set(['embeddedCourse']);
    const { container } = show('embedded', 'blink');
    await waitFor(() => expect(h.books).toHaveBeenCalled());
    expect(container).toBeEmptyDOMElement();
  });

  it('fetches nothing while the Books are closed, or the account is not known yet', () => {
    h.closed = new Set(['books']);
    const { container, unmount } = show('c', 'pointers');
    expect(container).toBeEmptyDOMElement();
    unmount();
    h.closed = new Set();
    h.authLoading = true;
    show('c', 'pointers');
    expect(h.books).not.toHaveBeenCalled();
  });

  describe('in Romanian', () => {
    afterEach(async () => {
      await i18n.changeLanguage('en');
    });

    it('names a translated book by its Romanian title, which the link opens in', async () => {
      const translations = {
        ro: { title: 'Prima carte', translators: ['echipa'], date: '2026-12-19', chapters: {} },
      };
      h.books.mockResolvedValue([
        { ...book('c-first', 'c', [{ lesson: 'pointers', chapter: 'one' }]), translations },
      ]);
      await i18n.changeLanguage('ro');
      show('c', 'pointers');
      expect(
        await screen.findByRole('link', { name: 'Citește mai mult în Prima carte' }),
      ).toHaveAttribute('href', '/books/c-first/one');
    });

    it('keeps the English title of a book with no translation', async () => {
      await i18n.changeLanguage('ro');
      show('c', 'pointers');
      expect(await screen.findByText('Citește mai mult în Book c-first')).toBeInTheDocument();
    });
  });
});
