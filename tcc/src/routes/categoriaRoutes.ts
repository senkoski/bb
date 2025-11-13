import { Router } from 'express';
import * as categoriaController from '../controllers/categoriaController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, categoriaController.getAll);
router.get('/:id', authenticateToken, categoriaController.getById);
router.post(
  '/',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('categorias', 'create'),
  categoriaController.create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('categorias', 'update'),
  categoriaController.update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('categorias', 'delete'),
  categoriaController.remove
);

export default router;