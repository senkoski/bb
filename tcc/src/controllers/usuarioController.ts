import { Request, Response } from 'express';
import * as usuarioService from '../services/usuarioService';
import { errorResponse } from '../utils/responseFormatter';
import { AuthenticatedRequest } from '../types';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    const result = await usuarioService.getAllUsuarios(req.user!.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(500).json(errorResponse(error.message));
  }
}

export async function getById(req: AuthenticatedRequest, res: Response) {
  try {
    const { id } = req.params;
    const result = await usuarioService.getUsuarioById(parseInt(id), req.user!.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(404).json(errorResponse(error.message));
  }
}

export async function create(req: AuthenticatedRequest, res: Response) {
  try {
    const result = await usuarioService.createUsuario(req.body, req.user!.id_empresa);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function update(req: AuthenticatedRequest, res: Response) {
  try {
    const { id } = req.params;
    const result = await usuarioService.updateUsuario(parseInt(id), req.body, req.user!.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function remove(req: AuthenticatedRequest, res: Response) {
  try {
    const { id } = req.params;
    const result = await usuarioService.deleteUsuario(parseInt(id), req.user!.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}
