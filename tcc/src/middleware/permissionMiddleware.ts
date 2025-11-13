import { Response, NextFunction } from 'express';
import prisma from '../config/database';
import { errorResponse } from '../utils/responseFormatter';
import { AuthenticatedRequest } from '../types';

// Funções de permissão baseadas em propriedades
export const requirePermission = (permission: string) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json(errorResponse('Não autenticado'));
      }

      // Buscar permissões do usuário
      const usuario = await prisma.usuario.findUnique({
        where: { id_usuario: req.user.id_usuario },
        include: {
          permissao: true,
        },
      });

      if (!usuario || !usuario.permissao) {
        return res.status(403).json(errorResponse('Permissões não encontradas'));
      }

      // Verificar permissão específica
      const hasPermission = usuario.permissao[permission as keyof typeof usuario.permissao];
      
      if (!hasPermission) {
        return res.status(403).json({ 
          error: `Permissão "${permission}" necessária` 
        });
      }

      next();
    } catch (error) {
      console.error('Erro ao verificar permissão:', error);
      res.status(500).json(errorResponse('Erro interno do servidor'));
    }
  };
};

// Funções baseadas em nível de acesso (roles)
export function requireRole(...roles: string[]) {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json(errorResponse('Não autenticado'));
      }

      const user = await prisma.usuario.findUnique({
        where: { id_usuario: req.user.id_usuario },
        include: { permissao: true },
      });

      if (!user) {
        return res.status(404).json(errorResponse('Usuário não encontrado'));
      }

      const roleMap: Record<number, string> = {
        1: 'admin',
        2: 'manager', 
        3: 'user',
      };

      const userRole = roleMap[user.permissao.nivel_acesso];

      if (!roles.includes(userRole)) {
        return res.status(403).json(errorResponse('Você não tem permissão para acessar este recurso'));
      }

      next();
    } catch (error) {
      return res.status(500).json(errorResponse('Erro ao verificar permissões'));
    }
  };
}

export async function preventSelfRoleChange(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const { id } = req.params;
  const { id_cargo, id_permissao } = req.body;

  if (!req.user) {
    return res.status(401).json(errorResponse('Não autenticado'));
  }

  if (
    req.user.id_usuario === parseInt(id) &&
    (id_cargo !== undefined || id_permissao !== undefined)
  ) {
    return res.status(403).json(
      errorResponse('Você não pode alterar seu próprio cargo ou permissão')
    );
  }

  next();
}

// Middlewares pré-definidos para permissões específicas
export const canManageUsers = requirePermission('pode_gerenciar_usuarios');
export const canManageCompanies = requirePermission('pode_gerenciar_empresas');
export const canManagePatrimonio = requirePermission('pode_gerenciar_patrimonio');
export const canManageEstoque = requirePermission('pode_gerenciar_estoque');
export const canManageFiscal = requirePermission('pode_gerenciar_fiscal');
export const canGenerateReports = requirePermission('pode_gerar_relatorios');

// Middlewares para verificações específicas
export const isOwnerOrAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json(errorResponse('Não autenticado'));
  }

  const { id } = req.params;
  
  // Se é admin (nivel_acesso 1) ou é o próprio usuário
  if (req.user.id_permissao === 1 || 
      req.user.id_usuario === parseInt(id)) {
    return next();
  }

  res.status(403).json(errorResponse('Acesso negado. Apenas administradores ou o próprio usuário'));
};

export const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.status(401).json(errorResponse('Não autenticado'));
  }

  if (req.user.id_permissao !== 1) {
    return res.status(403).json(errorResponse('Acesso restrito a administradores'));
  }

  next();
};