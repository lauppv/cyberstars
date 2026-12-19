import { useCallback, useEffect, useState } from 'react';
import type { Book, BookIndex } from '@cyberstars/shared/books';
import type { UserRole } from '@cyberstars/shared/auth';
import { canAccessFeature } from '@cyberstars/shared/features';
import { courseFeature } from '@cyberstars/shared/constants';
import { useAuth } from '../../context/AuthContext';
import { fetchBooks } from '../../services/booksService';

const isProd = import.meta.env.PROD;

// Whether the Books are open to this account: in preview only admins and the
// founder (everyone on dev)
export function canReadBooks(role: UserRole | undefined): boolean {
  return canAccessFeature('books', role, isProd);
}

// A course in preview keeps its book hidden like the course itself
function canSeeBook(book: Pick<Book, 'course'>, role: UserRole | undefined): boolean {
  const feature = courseFeature(book.course);
  return canReadBooks(role) && (feature === null || canAccessFeature(feature, role, isProd));
}

export type BooksState =
  | { status: 'loading' }
  | { status: 'failed'; retry: () => void }
  | { status: 'ready'; books: BookIndex };

// The books this account may read, from /books/index.json
export function useBooks(): BooksState {
  const { user, isLoading } = useAuth();
  const role = user?.role;
  const [loaded, setLoaded] = useState<BookIndex | 'failed' | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => {
    setLoaded(null);
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let current = true;
    fetchBooks()
      .then((books) => current && setLoaded(books))
      .catch(() => current && setLoaded('failed'));
    return () => {
      current = false;
    };
  }, [attempt]);

  // Which books an account sees waits for the account
  if (loaded === null || isLoading) return { status: 'loading' };
  if (loaded === 'failed') return { status: 'failed', retry };
  return { status: 'ready', books: loaded.filter((book) => canSeeBook(book, role)) };
}
