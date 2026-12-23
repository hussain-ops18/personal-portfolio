import { Router } from 'express';
import { loginAdmin, verifyAdmin } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { createRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = Router();

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many failed login attempts.',
  skipSuccessfulRequests: true,
});

router.post('/login', loginLimiter, loginAdmin);
router.get('/verify', requireAdmin, verifyAdmin);

export default router;
