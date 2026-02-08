import { Router } from 'express'
import { authenticate } from '../middlewares/auth.js'
import { adminOnly } from '../middlewares/adminOnly.js'
import { createTask, getAllTasks, shallowUpdateTask } from '../controllers/tasks.controller.js';
import { validateBody } from '../middlewares/validateRequest.js';
import { createTaskValidation, validateStageId } from '../joi/taskValidation.js';

const router = Router();

// Get tasks (Admin: all, User: only assigned)
router.get('/', authenticate, getAllTasks);

// Create task (Admin only)
router.post('/', authenticate, adminOnly, validateBody(createTaskValidation), createTask);

// Update task stage (Admin or assigned user)
router.put('/:id/stage', authenticate, validateBody(validateStageId), shallowUpdateTask);

export default router;
