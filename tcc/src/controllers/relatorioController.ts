import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as relatorioService from '../services/relatorioService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await relatorioService.getAllRelatorios(req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function generate(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { type, filters } = req.body;

    if (!type) {
      return res.status(400).json(errorResponse('Tipo de relatório é obrigatório'));
    }

    const result = await relatorioService.generateReport(
      type,
      req.user.id_empresa,
      req.user.id_usuario,
      filters
    );
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function download(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await relatorioService.downloadRelatorio(parseInt(id), req.user.id_empresa);

    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="relatorio-${id}.json"`);
    res.send(result.data.json);
  } catch (error: any) {
    res.status(404).json(errorResponse(error.message));
  }
}