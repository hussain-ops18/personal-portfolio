import { Router } from 'express';
import { projectController } from '../controllers/projectController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', projectController.list);
router.post('/', requireAdmin, projectController.create);
router.put('/:id', requireAdmin, projectController.update);
router.delete('/:id', requireAdmin, projectController.remove);

export default router;
