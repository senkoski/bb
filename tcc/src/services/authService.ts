import bcrypt from 'bcrypt';
import prisma from '../config/database';
import { generateAccessToken, generateRefreshToken } from './tokenService';
import { config } from '../config/environment';

function getRoleFromPermission(nivel: number): string {
  const roles: Record<number, string> = { 1: 'admin', 2: 'manager', 3: 'user' };
  return roles[nivel] || 'user';
}

export async function login(identifier: string, senha: string) {
  // Aceitar email OU id_usuario
  const user = await prisma.usuario.findFirst({
    where: {
      OR: [
        { email: identifier },
        { id_usuario: isNaN(Number(identifier)) ? undefined : Number(identifier) },
      ],
      status_ativo: true,
    },
    include: {
      empresa: true,
      permissao: true,
      cargo: true,
    },
  });

  if (!user) {
    throw new Error('Usuário não encontrado ou inativo');
  }

  const senhaValida = await bcrypt.compare(senha, user.senha_usuario);
  if (!senhaValida) {
    throw new Error('Senha inválida');
  }

  // Registrar último login
  await prisma.usuario.update({
    where: { id_usuario: user.id_usuario },
    data: { ultimo_login: new Date() },
  });

  // Gerar tokens
  const accessToken = generateAccessToken({
    id_usuario: user.id_usuario,
    id_empresa: user.id_empresa,
    id_permissao: user.id_permissao,
    email: user.email,
    role: getRoleFromPermission(user.permissao.nivel_acesso),
  });

  const refreshToken = generateRefreshToken({
    id_usuario: user.id_usuario,
  });

  return {
    success: true,
    data: {
      user: {
        id: user.id_usuario,
        nome: user.nome,
        email: user.email,
        empresa: user.empresa.nome_empresa,
        role: getRoleFromPermission(user.permissao.nivel_acesso),
        permissoes: user.permissao,
      },
      accessToken,
      refreshToken,
    },
  };
}

export async function refreshAccessToken(refreshToken: string) {
  const { verifyRefreshToken } = require('./tokenService');
  const decoded = verifyRefreshToken(refreshToken);

  const user = await prisma.usuario.findUnique({
    where: { id_usuario: decoded.id_usuario },
    include: { permissao: true, empresa: true },
  });

  if (!user || !user.status_ativo) {
    throw new Error('Usuário não encontrado ou inativo');
  }

  const newAccessToken = generateAccessToken({
    id_usuario: user.id_usuario,
    id_empresa: user.id_empresa,
    id_permissao: user.id_permissao,
    email: user.email,
    role: getRoleFromPermission(user.permissao.nivel_acesso),
  });

  return {
    success: true,
    data: {
      accessToken: newAccessToken,
    },
  };
}

export async function getMe(userId: number) {
  const user = await prisma.usuario.findUnique({
    where: { id_usuario: userId },
    include: {
      empresa: true,
      permissao: true,
      cargo: {
        include: {
          departamentoRel: true,
        },
      },
    },
  });

  if (!user) {
    throw new Error('Usuário não encontrado');
  }

  return {
    success: true,
    data: {
      id: user.id_usuario,
      nome: user.nome,
      email: user.email,
      telefone: user.telefone,
      empresa: {
        id: user.empresa.id_empresa,
        nome: user.empresa.nome_empresa,
        cnpj: user.empresa.cnpj,
      },
      cargo: user.cargo
        ? {
            id: user.cargo.id_cargo,
            nome: user.cargo.nome_cargo,
            departamento: user.cargo.departamentoRel?.nome_departamento,
          }
        : null,
      permissao: {
        id: user.permissao.id_permissao,
        nome: user.permissao.nome_permissao,
        nivel: user.permissao.nivel_acesso,
        role: getRoleFromPermission(user.permissao.nivel_acesso),
      },
      ultimo_login: user.ultimo_login,
    },
  };
}