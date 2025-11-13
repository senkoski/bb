import { Request } from 'express';

// Interfaces de Autenticação
export interface AuthenticatedUser {
  id_usuario: number;
  id_empresa: number;
  id_permissao: number;
  email: string;
  role: string;
}

export interface CompanyFilter {
  id_empresa: number;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
  companyFilter?: CompanyFilter;
}

// Suas interfaces existentes
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface LoginRequest {
  identifier: string;
  senha: string;
}

export interface LoginResponse {
  user: {
    id: number;
    nome: string;
    email: string;
    empresa: string;
    role: string;
    permissoes: any;
  };
  accessToken: string;
  refreshToken: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface MovimentacaoRequest {
  id_produto: number;
  tipo_mov: 'Entrada' | 'Saida';
  quantidade: number;
  id_departamento?: number;
  motivo?: string;
  observacoes?: string;
}

export interface TicketApprovalRequest {
  observacoes?: string;
}

export interface RelatorioRequest {
  type: 'inventory' | 'fiscal' | 'users' | 'movements';
  filters?: any;
}