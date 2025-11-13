import { Router } from 'express';
import * as permissaoController from '../controllers/permissaoController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, permissaoController.getAll);
router.get('/:id', authenticateToken, permissaoController.getById);
router.post(
  '/',
  authenticateToken,
  requireRole('admin'),
  auditLog('permissoes', 'create'),
  permissaoController.create
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('permissoes', 'update'),
  permissaoController.update
);

export default router;