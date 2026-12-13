import { Router } from 'express';
import { passportCall } from '../middlewares/passport.middleware.js';
import { auth } from '../middlewares/auth.middleware.js';
import { register, login, current, logout } from '../controllers/sessions.controller.js';

const router = Router();

router.post('/register', passportCall('register', { missingStatus: 400 }), register);
router.post('/login', passportCall('login', { missingStatus: 400 }), login);
router.get('/current', auth, current);
router.post('/logout', logout);

export default router;
