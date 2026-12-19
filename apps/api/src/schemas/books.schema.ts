import { z } from 'zod';
import { BOOK_NAME } from '@cyberstars/shared/books';

// Where a reader stopped: a chapter of the book, and the block at the top of
// the page, counted from 0
export const bookmarkSchema = z.object({
  chapter: z.string().max(100).regex(BOOK_NAME),
  block: z.number().int().min(0).max(100_000),
});
