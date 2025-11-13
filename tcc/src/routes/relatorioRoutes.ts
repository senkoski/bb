import { Router } from 'express';
import * as relatorioController from '../controllers/relatorioController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, requireRole('admin', 'manager'), relatorioController.getAll);
router.post(
  '/gerar',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('relatorios', 'generate'),
  relatorioController.generate
);
router.get(
  '/:id/download',
  authenticateToken,
  requireRole('admin', 'manager'),
  relatorioController.download
);

export default router;