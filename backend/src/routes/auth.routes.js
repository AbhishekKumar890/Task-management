import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { User } from '../models/index.js'
import { authenticate } from '../middlewares/auth.js'
import { adminOnly } from '../middlewares/adminOnly.js'
import { validateBody } from '../middlewares/validateRequest.js';
import { authLogin, authRegister, getLoginUserInfo } from '../controllers/auth.controller.js'
import { loginValidation, registrationValidation } from '../joi/authValidation.js'

const router = Router();

router.post('/login', validateBody(loginValidation), authLogin);
router.post('/register', authenticate, adminOnly, validateBody(registrationValidation), authRegister);
router.get('/me', authenticate, getLoginUserInfo);

export default router;
