import { Router, type Request } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { requireFeatureAccess } from '../middleware/features.js';
import { limiter } from '../middleware/rateLimit.js';
import { validateBody } from '@cyberstars-framework/server-kit/validate';
import { bookmarkSchema } from '../schemas/books.schema.js';
import * as booksController from '../controllers/books.controller.js';

// The reader saves its place a second after the pages stop turning, so a
// reader turning fast stays far under it. Per account: a class shares one IP
const bookmarkLimiter = limiter({
  windowMs: 60_000,
  limit: 60,
  keyGenerator: (req: Request) => String(req.user!.id),
});

const router = Router();

// The books are static files (/books/); only a signed-in reader's place is
// kept here. A guest's stays in the browser
router.use(authenticateToken, requireFeatureAccess('books'));

router.get('/:book/bookmark', booksController.getBookmark);
router.put(
  '/:book/bookmark',
  bookmarkLimiter,
  validateBody(bookmarkSchema),
  booksController.saveBookmark,
);

export default router;
