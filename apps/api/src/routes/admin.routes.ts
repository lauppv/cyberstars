import { Router } from 'express';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';
import { validateBody } from '@cyberstars-framework/server-kit/validate';
import { announcementSchema, pollSchema } from '../schemas/admin.schema.js';
import { updateSchema } from '../schemas/updates.schema.js';
import * as adminController from '../controllers/admin.controller.js';
import { getGuestVisits, getVisits } from '../controllers/visits.controller.js';
import { getRunTimes, getServerHealth } from '../controllers/server.controller.js';
import {
  changeUpdate,
  createUpdate,
  deleteUpdate,
  getAdminUpdates,
} from '../controllers/updates.controller.js';

const router = Router();

router.get('/stats', authenticateToken, requireAdmin, adminController.getStats);
router.get('/visits', authenticateToken, requireAdmin, getVisits);
router.get('/visits/guests', authenticateToken, requireAdmin, getGuestVisits);
router.get('/server', authenticateToken, requireAdmin, getServerHealth);
router.get('/runs', authenticateToken, requireAdmin, getRunTimes);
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
router.get('/updates', authenticateToken, requireAdmin, getAdminUpdates);
router.post('/updates', authenticateToken, requireAdmin, validateBody(updateSchema), createUpdate);
router.put(
  '/updates/:id',
  authenticateToken,
  requireAdmin,
  validateBody(updateSchema),
  changeUpdate,
);
router.delete('/updates/:id', authenticateToken, requireAdmin, deleteUpdate);

export default router;
