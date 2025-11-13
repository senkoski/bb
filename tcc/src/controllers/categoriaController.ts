import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as categoriaService from '../services/categoriaService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await categoriaService.getAllCategorias(req.user.id_empresa);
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
    const result = await categoriaService.getCategoriaById(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(404).json(errorResponse(error.message));
  }
}

export async function create(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await categoriaService.createCategoria(req.body, req.user.id_empresa);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function update(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const result = await categoriaService.updateCategoria(parseInt(id), req.body, req.user.id_empresa);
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
    const result = await categoriaService.deleteCategoria(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}