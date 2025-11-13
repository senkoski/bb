import { Router } from 'express';
import * as ticketController from '../controllers/ticketController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, ticketController.getAll);
router.get('/:id', authenticateToken, ticketController.getById);
router.post('/', authenticateToken, auditLog('tickets', 'create'), ticketController.create);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('tickets', 'update'),
  ticketController.update
);
router.put(
  '/:id/aprovar',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('tickets', 'approve'),
  ticketController.approve
);
router.put(
  '/:id/rejeitar',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('tickets', 'reject'),
  ticketController.reject
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('tickets', 'delete'),
  ticketController.remove
);

export default router;