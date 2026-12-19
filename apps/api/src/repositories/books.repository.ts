import { prisma } from '../config/db.js';

export interface Bookmark {
  chapter: string;
  block: number;
}

export async function getBookmark(userId: number, book: string): Promise<Bookmark | null> {
  return prisma.userBookmark.findUnique({
    where: { userId_book: { userId, book } },
    select: { chapter: true, block: true },
  });
}

export interface BookmarkWriter {
  writer: string;
  seq: number;
}

// A save that arrives after a newer one of the same tab (each is a request
// of its own: the one a second after the pages stop, the one on close, the
// one as the page goes away) is dropped, so an older place never replaces a
// newer one. Another tab's save is taken whatever its number
export async function saveBookmark(
  userId: number,
  book: string,
  { chapter, block }: Bookmark,
  { writer, seq }: BookmarkWriter,
): Promise<void> {
  await prisma.$executeRaw`
    INSERT INTO user_bookmarks (user_id, book, chapter, block, writer, seq, updated_at)
    VALUES (${userId}, ${book}, ${chapter}, ${block}, ${writer}, ${seq}, NOW())
    ON CONFLICT (user_id, book) DO UPDATE
      SET chapter = EXCLUDED.chapter, block = EXCLUDED.block, writer = EXCLUDED.writer,
        seq = EXCLUDED.seq, updated_at = NOW()
      WHERE user_bookmarks.writer IS DISTINCT FROM EXCLUDED.writer
        OR user_bookmarks.seq < EXCLUDED.seq`;
}
