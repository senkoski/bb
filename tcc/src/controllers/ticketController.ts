import { Request, Response } from 'express';
import { AuthenticatedRequest } from '../types';
import * as ticketService from '../services/ticketService';
import { errorResponse } from '../utils/responseFormatter';

export async function getAll(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const result = await ticketService.getAllTickets(
      req.user.id_empresa,
      req.user.id_usuario,
      req.user.role
    );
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
    const result = await ticketService.getTicketById(parseInt(id), req.user.id_empresa);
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

    const result = await ticketService.createTicket(req.body, req.user.id_usuario, req.user.id_empresa);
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
    const result = await ticketService.updateTicket(parseInt(id), req.body, req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function approve(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const { observacoes } = req.body;

    const result = await ticketService.approveTicket(
      parseInt(id),
      req.user.id_usuario,
      req.user.id_empresa,
      observacoes
    );
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}

export async function reject(req: AuthenticatedRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('Não autenticado'));
    }

    const { id } = req.params;
    const { observacoes } = req.body;

    if (!observacoes) {
      return res.status(400).json(errorResponse('Observações são obrigatórias para rejeitar'));
    }

    const result = await ticketService.rejectTicket(
      parseInt(id),
      req.user.id_usuario,
      req.user.id_empresa,
      observacoes
    );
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
    const result = await ticketService.deleteTicket(parseInt(id), req.user.id_empresa);
    res.json(result);
  } catch (error: any) {
    res.status(400).json(errorResponse(error.message));
  }
}