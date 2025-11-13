import { Router } from 'express';
import authRoutes from './authRoutes';
import usuarioRoutes from './usuarioRoutes';
import empresaRoutes from './empresaRoutes';
import produtoRoutes from './produtoRoutes';
import categoriaRoutes from './categoriaRoutes';
import movimentacaoRoutes from './movimentacaoRoutes';
import ticketRoutes from './ticketRoutes';
import notaFiscalRoutes from './notaFiscalRoutes';
import relatorioRoutes from './relatorioRoutes';
import logRoutes from './logRoutes';
import dashboardRoutes from './dashboardRoutes';
import permissaoRoutes from './permissaoRoutes';
import cargoRoutes from './cargoRoutes';
import departamentoRoutes from './departamentoRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/usuarios', usuarioRoutes);
router.use('/empresas', empresaRoutes);
router.use('/produtos', produtoRoutes);
router.use('/categorias', categoriaRoutes);
router.use('/movimentacoes', movimentacaoRoutes);
router.use('/tickets', ticketRoutes);
router.use('/notas', notaFiscalRoutes);
router.use('/relatorios', relatorioRoutes);
router.use('/logs', logRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/permissoes', permissaoRoutes);
router.use('/cargos', cargoRoutes);
router.use('/departamentos', departamentoRoutes);

export default router;