import { Router } from 'express'
import { authenticate } from '../middlewares/auth.js'
import { adminOnly } from '../middlewares/adminOnly.js'
import { createUser, getAllUsers } from '../controllers/users.controller.js';
import { registrationValidation } from '../joi/authValidation.js';
import { validateBody } from '../middlewares/validateRequest.js';

const router = Router();

// Get all users (Admin only)
router.get('/', authenticate, adminOnly, getAllUsers);

// Create user (Admin only)
router.post('/', authenticate, adminOnly, validateBody(registrationValidation), createUser);

export default router;
