import { Router } from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { getUpdates } from '../controllers/updates.controller.js';

const router = Router();

// Only the dashboard shows them, and it needs an account
router.get('/', authenticateToken, getUpdates);

export default router;
