import { Router } from 'express';
import * as empresaController from '../controllers/empresaController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, requireRole('admin'), empresaController.getAll);
router.get('/:id', authenticateToken, requireRole('admin'), empresaController.getById);
router.post(
  '/',
  authenticateToken,
  requireRole('admin'),
  auditLog('empresas', 'create'),
  empresaController.create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('empresas', 'update'),
  empresaController.update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('empresas', 'delete'),
  empresaController.remove
);

export default router;