import { Response, NextFunction } from 'express';
import prisma from '../config/database';
import { AuthenticatedRequest } from '../types';

export function auditLog(modulo: string, acao: string) {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const originalJson = res.json.bind(res);

    res.json = (body: any) => {
      // Log apenas em operações bem-sucedidas
      if (body.success !== false && req.user) {
        prisma.logAuditoria
          .create({
            data: {
              id_empresa: req.user.id_empresa,
              id_usuario: req.user.id_usuario,
              modulo,
              acao,
              descricao: `${acao} em ${modulo}`,
              ip_address: req.ip || req.socket.remoteAddress || 'unknown',
              user_agent: req.get('user-agent') || 'unknown',
              dados_novos: body.data || {},
            },
          })
          .catch((error) => {
            console.error('Erro ao registrar log de auditoria:', error);
          });
      }

      return originalJson(body);
    };

    next();
  };
}