import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as dashboardService from '../services/dashboardService';
import { errorResponse } from '../utils/responseFormatter';

export async function getStats(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await dashboardService.getDashboardStats(req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}