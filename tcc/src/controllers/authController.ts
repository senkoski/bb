import { Request, Response } from 'express';
import * as authService from '../services/authService';
import { errorResponse } from '../utils/responseFormatter';
import { AuthenticatedRequest } from '../types';

export async function login(req: Request, res: Response) {
  try {
    const { identifier, senha } = req.body;

    if (!identifier || !senha) {
      return res.status(400).json(errorResponse('Identifier e senha são obrigatórios'));
    }

    const result = await authService.login(identifier, senha);
    res.json(result);
  } catch (error: any) {
    res.status(401).json(errorResponse(error.message));
  }
}

export async function refresh(req: Request, res: Response) {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json(errorResponse('Refresh token é obrigatório'));
    }

    const result = await authService.refreshAccessToken(refreshToken);
    res.json(result);
  } catch (error: any) {
    res.status(401).json(errorResponse(error.message));
  }
}

export async function logout(req: Request, res: Response) {
  res.json({
    success: true,
    message: 'Logout realizado com sucesso',
  });
}

export async function me(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await authService.getMe(req.user.id_usuario);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}