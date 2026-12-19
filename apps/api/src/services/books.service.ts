import fs from 'fs';
import path from 'path';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { BOOKS_DIR } from '@cyberstars/content/paths';
import { BOOK_NAME, type Book } from '@cyberstars/shared/books';
import { courseFeature } from '@cyberstars/shared/constants';
import { canAccessFeature } from '@cyberstars/shared/features';
import * as booksRepo from '../repositories/books.repository.js';
import * as userRepo from '../repositories/user.repository.js';
import { config } from '../config/index.js';
import type { Bookmark, BookmarkWriter } from '../repositories/books.repository.js';

// A book's book.json, as gen:content checked it, or null when there is no
// such book. Read each time: it is small, and a bookmark is saved at most
// once a page turn
function readBook(name: string): Pick<Book, 'course' | 'chapters'> | null {
  if (!BOOK_NAME.test(name)) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(BOOKS_DIR, name, 'book.json'), 'utf8'));
  } catch {
    return null;
  }
}

// The book, when this account may read it: the book of a course in preview
// stays hidden like the course (as on the reader's pages). The Books feature
// itself is gated by the route
async function bookFor(userId: number, name: string) {
  const book = readBook(name);
  const feature = book && courseFeature(book.course);
  if (
    !book ||
    (feature && !canAccessFeature(feature, await userRepo.getRole(userId), config.isProduction))
  ) {
    throw new AppError(404, 'Book not found');
  }
  return book;
}

export async function getBookmark(userId: number, name: string): Promise<Bookmark | null> {
  await bookFor(userId, name);
  return booksRepo.getBookmark(userId, name);
}

export async function saveBookmark(
  userId: number,
  name: string,
  mark: Bookmark,
  writer: BookmarkWriter,
): Promise<void> {
  const book = await bookFor(userId, name);
  if (!book.chapters.some((c) => c.name === mark.chapter)) {
    throw new AppError(400, 'No such chapter');
  }
  await booksRepo.saveBookmark(userId, name, mark, writer);
}
