import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as movimentacaoService from '../services/movimentacaoService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await movimentacaoService.getAllMovimentacoes(req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function getByProduto(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await movimentacaoService.getMovimentacoesByProduto(parseInt(id), req.user.id_empresa);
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
    const result = await movimentacaoService.getMovimentacoesByUsuario(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function create(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await movimentacaoService.createMovimentacao(
      req.body,
      req.user.id_usuario,
      req.user.id_empresa
    );
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}