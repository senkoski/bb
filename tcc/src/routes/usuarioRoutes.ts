import { Router } from 'express';
import { getAll, getById, create, update, remove } from '../controllers/usuarioController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole, preventSelfRoleChange } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, getAll);
router.get('/:id', authenticateToken, getById);
router.post(
  '/',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('usuarios', 'create'),
  create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  preventSelfRoleChange,
  auditLog('usuarios', 'update'),
  update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('usuarios', 'delete'),
  remove
);

export default router;