import { Request, Response } from 'express';
import * as empresaService from '../services/empresaService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: Request, res: Response) {
  try {
    const result = await empresaService.getAllEmpresas();
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function getById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const result = await empresaService.getEmpresaById(parseInt(id));
    res.json(result);
  } catch (error: any) {
    res.status(404).json(errorResponse(error.message));
  }
}

export async function create(req: Request, res: Response) {
  try {
    const result = await empresaService.createEmpresa(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function update(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const result = await empresaService.updateEmpresa(parseInt(id), req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function remove(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const result = await empresaService.deleteEmpresa(parseInt(id));
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}