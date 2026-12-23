import { Router } from 'express';
import {
  createMessage,
  listMessages,
  toggleMessageRead,
  deleteMessage,
} from '../controllers/messageController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { createRateLimiter } from '../middleware/rateLimitMiddleware.js';

const router = Router();

const contactLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many contact submissions.',
});

router.post('/', contactLimiter, createMessage);
router.get('/', requireAdmin, listMessages);
router.patch('/:id/read', requireAdmin, toggleMessageRead);
router.delete('/:id', requireAdmin, deleteMessage);

export default router;
