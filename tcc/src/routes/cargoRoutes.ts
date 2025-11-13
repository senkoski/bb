import { Router } from 'express';
import * as cargoController from '../controllers/cargoController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, cargoController.getAll);
router.post(
  '/',
  authenticateToken,
  requireRole('admin'),
  auditLog('cargos', 'create'),
  cargoController.create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('cargos', 'update'),
  cargoController.update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('cargos', 'delete'),
  cargoController.remove
);

export default router;