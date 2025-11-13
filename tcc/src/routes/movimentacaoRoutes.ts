import { Router } from 'express';
import * as movimentacaoController from '../controllers/movimentacaoController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();

router.get('/', authenticateToken, movimentacaoController.getAll);
router.get('/produto/:id', authenticateToken, movimentacaoController.getByProduto);
router.get('/usuario/:id', authenticateToken, movimentacaoController.getByUsuario);
router.post(
  '/',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('movimentacoes', 'create'),
  movimentacaoController.create
);

export default router;