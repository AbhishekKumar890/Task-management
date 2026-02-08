import { Router } from 'express';
import authRoutes from './auth.routes.js'
import userRoutes from './users.routes.js'
import stageRoutes from './stages.routes.js'
import taskRoutes from './tasks.routes.js'
import notificationRoutes from './notifications.routes.js'

const router = Router()

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/stages', stageRoutes);
router.use('/tasks', taskRoutes);
router.use('/notifications', notificationRoutes);

export default router;