import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as cargoService from '../services/cargoService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await cargoService.getAllCargos(req.user.id_empresa);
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

    const result = await cargoService.createCargo(req.body, req.user.id_empresa);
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
    const result = await cargoService.updateCargo(parseInt(id), req.body, req.user.id_empresa);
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
    const result = await cargoService.deleteCargo(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}