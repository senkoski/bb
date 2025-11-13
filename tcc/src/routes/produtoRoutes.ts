import { Router } from 'express';
import * as produtoController from '../controllers/produtoController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, produtoController.getAll);
router.get('/alertas', authenticateToken, produtoController.getAlertas);
router.get('/categoria/:id', authenticateToken, produtoController.getByCategoria);
router.get('/:id', authenticateToken, produtoController.getById);
router.post(
  '/',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('produtos', 'create'),
  produtoController.create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('produtos', 'update'),
  produtoController.update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('produtos', 'delete'),
  produtoController.remove
);

export default router;