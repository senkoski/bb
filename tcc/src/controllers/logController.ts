import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as logService from '../services/logService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await logService.getAllLogs(req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function getByUsuario(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await logService.getLogsByUsuario(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function getByModulo(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { modulo } = req.params;
    const result = await logService.getLogsByModulo(modulo, req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}