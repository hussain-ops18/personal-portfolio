import { Router } from 'express';
import {
  getSettings,
  updateSettings,
  downloadResumePdf,
} from '../controllers/settingController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getSettings);
router.put('/', requireAdmin, updateSettings);
router.get('/resume', downloadResumePdf);

export default router;
