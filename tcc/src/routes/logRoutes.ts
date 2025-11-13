import { Router } from 'express';
import * as logController from '../controllers/logController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';

const router = Router();

router.get('/', authenticateToken, requireRole('admin', 'manager'), logController.getAll);
router.get('/usuario/:id', authenticateToken, requireRole('admin', 'manager'), logController.getByUsuario);
router.get('/modulo/:modulo', authenticateToken, requireRole('admin', 'manager'), logController.getByModulo);

export default router;