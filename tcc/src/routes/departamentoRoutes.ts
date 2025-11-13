    import { Router } from 'express';
import * as departamentoController from '../controllers/departamentoController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, departamentoController.getAll);
router.post(
  '/',
  authenticateToken,
  requireRole('admin'),
  auditLog('departamentos', 'create'),
  departamentoController.create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('departamentos', 'update'),
  departamentoController.update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('departamentos', 'delete'),
  departamentoController.remove
);

export default router;