import { Router } from 'express'
import { authenticate } from '../middlewares/auth.js'
import { adminOnly } from '../middlewares/adminOnly.js'
import { createStage, getAllStages, shallowUpdateStage } from '../controllers/stages.controller.js';
import { createStageValidation } from '../joi/stageValidation.js';
import { validateBody, validateParams } from '../middlewares/validateRequest.js';

const router = Router();

// Get all stages
router.get('/', authenticate, getAllStages);

// Create stage (Admin only)
router.post('/', authenticate, adminOnly, validateBody(createStageValidation), createStage);

// Update stage (Admin only)
router.put('/:id', authenticate, adminOnly, validateBody(createStageValidation), shallowUpdateStage);

export default router;
