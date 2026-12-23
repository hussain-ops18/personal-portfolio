import { Router } from 'express';
import { skillController } from '../controllers/skillController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', skillController.list);
router.post('/', requireAdmin, skillController.create);
router.put('/:id', requireAdmin, skillController.update);
router.delete('/:id', requireAdmin, skillController.remove);

export default router;
