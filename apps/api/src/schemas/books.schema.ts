import { z } from 'zod';
import { BOOK_NAME } from '@cyberstars/shared/books';

// Where a reader stopped: a chapter of the book, and the block they are at,
// counted from 0; with the tab that sends it and the save's number in that tab
export const bookmarkSchema = z.object({
  chapter: z.string().max(100).regex(BOOK_NAME),
  block: z.number().int().min(0).max(100_000),
  writer: z.string().uuid(),
  seq: z.number().int().nonnegative(),
});
