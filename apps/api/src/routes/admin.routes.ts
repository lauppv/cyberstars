import { Router } from 'express';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { validateBody } from '@cyberstars-framework/server-kit/validate';
import { announcementSchema, pollSchema, updateUserRoleSchema } from '../schemas/admin.schema.js';
import * as adminController from '../controllers/admin.controller.js';
import { getGuestVisits, getVisits } from '../controllers/visits.controller.js';

const router = Router();

router.get('/stats', authenticateToken, requireAdmin, adminController.getStats);
router.get('/visits', authenticateToken, requireAdmin, getVisits);
router.get('/visits/guests', authenticateToken, requireAdmin, getGuestVisits);
router.get('/announcements', authenticateToken, requireAdmin, adminController.getAnnouncements);
router.post(
  '/announcements',
  authenticateToken,
  requireAdmin,
  validateBody(announcementSchema),
  adminController.sendAnnouncement,
);
router.get('/polls', authenticateToken, requireAdmin, adminController.getPolls);
router.post(
  '/polls',
  authenticateToken,
  requireAdmin,
  validateBody(pollSchema),
  adminController.sendPoll,
);
router.put(
  '/users/:userId/role',
  authenticateToken,
  requireAdmin,
  validateBody(updateUserRoleSchema),
  adminController.updateUserRole,
);

export default router;
