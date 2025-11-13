import prisma from '../config/database';

export async function getAllPermissoes() {
  const permissoes = await prisma.permissao.findMany({
    orderBy: { nivel_acesso: 'asc' },
  });

  return {
    success: true,
    data: permissoes,
  };
}

export async function getPermissaoById(id: number) {
  const permissao = await prisma.permissao.findUnique({
    where: { id_permissao: id },
  });

  if (!permissao) {
    throw new Error('Permissão não encontrada');
  }

  return {
    success: true,
    data: permissao,
  };
}

export async function createPermissao(data: any) {
  const permissao = await prisma.permissao.create({
    data,
  });

  return {
    success: true,
    data: permissao,
  };
}

export async function updatePermissao(id: number, data: any) {
  const existing = await prisma.permissao.findUnique({
    where: { id_permissao: id },
  });

  if (!existing) {
    throw new Error('Permissão não encontrada');
  }

  const permissao = await prisma.permissao.update({
    where: { id_permissao: id },
    data,
  });

  return {
    success: true,
    data: permissao,
  };
}