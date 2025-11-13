import { Request, Response, NextFunction } from 'express';
import { errorResponse } from '../utils/responseFormatter';

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error('❌ Erro:', err);

  // Erro de validação do Prisma
  if (err.code === 'P2002') {
    return res.status(409).json(errorResponse('Registro duplicado'));
  }

  if (err.code === 'P2025') {
    return res.status(404).json(errorResponse('Registro não encontrado'));
  }

  // Erro de validação do Zod
  if (err.name === 'ZodError') {
    return res.status(400).json({
      success: false,
      error: 'Dados inválidos',
      details: err.errors,
    });
  }

  // Erro genérico
  res.status(500).json(errorResponse(err.message || 'Erro interno do servidor'));
}