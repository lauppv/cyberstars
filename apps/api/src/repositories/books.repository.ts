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

export async function saveBookmark(
  userId: number,
  book: string,
  { chapter, block }: Bookmark,
): Promise<void> {
  await prisma.userBookmark.upsert({
    where: { userId_book: { userId, book } },
    create: { userId, book, chapter, block },
    update: { chapter, block, updatedAt: new Date() },
  });
}
