import { Router } from 'express'
import { authenticate } from '../middlewares/auth.js'
import { getNotificationForCurrentUser, shallowUpdateNotification } from '../controllers/notification.controller.js';

const router = Router();

// Get notifications for current user
router.get('/', authenticate, getNotificationForCurrentUser);

// Mark notification as read
router.put('/:id/read', authenticate, shallowUpdateNotification);

export default router;
