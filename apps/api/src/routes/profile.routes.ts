import { Router } from 'express';
import type { Request, RequestHandler } from 'express';
import multer from 'multer';
import { limiter } from '../middleware/rateLimit.js';
import { authenticateToken } from '../middleware/auth.js';
import { AppError } from '@cyberstars-framework/server-kit/errors';
import { validateBody } from '@cyberstars-framework/server-kit/validate';
import {
  updateProfileSchema,
  saveInterestsSchema,
  saveCodeLanguageSchema,
  saveShowEmojiSchema,
  changePasswordSchema,
  requestEmailChangeSchema,
  confirmEmailChangeSchema,
} from '../schemas/profile.schema.js';
import * as profileController from '../controllers/profile.controller.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
});

// multer's errors carry no status. The picture is only read into memory, so
// when that fails the request is at fault: too big, or not a proper form.
const readAvatar: RequestHandler = (req, res, next) => {
  upload.single('avatar')(req, res, (err?: unknown) => {
    if (!err) {
      next();
      return;
    }
    const tooBig = err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE';
    next(
      tooBig
        ? new AppError(413, 'This picture is too big. Try a smaller one.')
        : new AppError(400, 'Invalid request'),
    );
  });
};

// Caps password guessing on the change endpoint: ten tries every 15 minutes.
const passwordLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { error: 'Too many attempts, try again later' },
});

// Every upload is decoded and encoded again (cleanAvatar), which costs the
// server's one CPU far more than saving it did. Keyed per account, since a class
// shares one school IP; authenticateToken runs first, so req.user is set.
const avatarLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  keyGenerator: (req: Request) => String(req.user!.id),
  message: { error: 'Too many new pictures, try again in a few minutes' },
});

const router = Router();

router.patch(
  '/',
  authenticateToken,
  validateBody(updateProfileSchema),
  profileController.updateProfile,
);
router.put(
  '/interests',
  authenticateToken,
  validateBody(saveInterestsSchema),
  profileController.saveInterests,
);
router.post('/skip-tour', authenticateToken, profileController.skipTour);
router.put(
  '/code-language',
  authenticateToken,
  validateBody(saveCodeLanguageSchema),
  profileController.saveCodeLanguage,
);
router.put(
  '/show-emoji',
  authenticateToken,
  validateBody(saveShowEmojiSchema),
  profileController.saveShowEmoji,
);
router.post(
  '/avatar',
  authenticateToken,
  avatarLimiter,
  readAvatar,
  profileController.uploadAvatar,
);
router.delete('/avatar', authenticateToken, profileController.deleteAvatar);
router.post(
  '/password',
  authenticateToken,
  passwordLimiter,
  validateBody(changePasswordSchema),
  profileController.changePassword,
);
router.post(
  '/email/request',
  authenticateToken,
  passwordLimiter,
  validateBody(requestEmailChangeSchema),
  profileController.requestEmailChange,
);
router.post(
  '/email/confirm',
  authenticateToken,
  passwordLimiter,
  validateBody(confirmEmailChangeSchema),
  profileController.confirmEmailChange,
);
router.delete('/email/pending', authenticateToken, profileController.cancelEmailChange);
router.get('/activity', authenticateToken, profileController.getActivity);

export default router;
