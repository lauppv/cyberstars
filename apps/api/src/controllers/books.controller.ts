import type { Request, Response } from 'express';
import * as booksService from '../services/books.service.js';

export async function getBookmark(req: Request, res: Response): Promise<void> {
  const bookmark = await booksService.getBookmark(req.user!.id, req.params.book as string);
  res.json({ bookmark });
}

export async function saveBookmark(req: Request, res: Response): Promise<void> {
  const { chapter, block, writer, seq } = req.body;
  await booksService.saveBookmark(
    req.user!.id,
    req.params.book as string,
    { chapter, block },
    { writer, seq },
  );
  res.json({ message: 'Bookmark saved' });
}
