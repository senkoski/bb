import { Router } from 'express';
import multer from 'multer';
import * as notaFiscalController from '../controllers/notaFiscalController';
import { authenticateToken } from '../middleware/authMiddleware';
import { requireRole } from '../middleware/permissionMiddleware';
import { auditLog } from '../middleware/auditMiddleware';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', authenticateToken, notaFiscalController.getAll);
router.get('/:id', authenticateToken, notaFiscalController.getById);
router.get('/:id/xml', authenticateToken, notaFiscalController.downloadXML);
router.post(
  '/upload',
  authenticateToken,
  requireRole('admin', 'manager'),
  upload.single('xml'),
  auditLog('notas_fiscais', 'upload'),
  notaFiscalController.uploadXML
);
router.put(
  '/:id',
  authenticateToken,
  requireRole('admin', 'manager'),
  auditLog('notas_fiscais', 'update'),
  notaFiscalController.update
);
router.delete(
  '/:id',
  authenticateToken,
  requireRole('admin'),
  auditLog('notas_fiscais', 'delete'),
  notaFiscalController.remove
);

export default router;