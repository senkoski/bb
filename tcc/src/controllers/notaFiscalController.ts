import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as notaFiscalService from '../services/notaFiscalService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await notaFiscalService.getAllNotasFiscais(req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function getById(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await notaFiscalService.getNotaFiscalById(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(404).json(errorResponse(error.message));
  }
}

export async function uploadXML(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    if (!req.file) {
      return res.status(400).json(errorResponse('Arquivo XML não fornecido'));
    }

    const xmlContent = req.file.buffer.toString('utf-8');
    const result = await notaFiscalService.uploadNotaFiscal(
      xmlContent,
      req.user.id_usuario,
      req.user.id_empresa
    );
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function downloadXML(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await notaFiscalService.getNotaFiscalXML(parseInt(id), req.user.id_empresa);

    res.setHeader('Content-Type', 'text/xml');
    res.setHeader('Content-Disposition', `attachment; filename="NF-${result.data.numero_nf}.xml"`);
    res.send(result.data.xml);
  } catch (error: any) {
    res.status(404).json(errorResponse(error.message));
  }
}

export async function update(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await notaFiscalService.updateNotaFiscal(parseInt(id), req.body, req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function remove(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await notaFiscalService.deleteNotaFiscal(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}