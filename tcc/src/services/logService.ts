import prisma from '../config/database';

export async function getAllLogs(companyId: number) {
  const logs = await prisma.logAuditoria.findMany({
    where: { id_empresa: companyId },
    include: {
      usuario: {
        select: {
          id_usuario: true,
          nome: true,
          email: true,
        },
      },
    },
    orderBy: { data_hora: 'desc' },
    take: 1000,
  });

  return {
    success: true,
    data: logs,
  };
}

export async function getLogsByUsuario(usuarioId: number, companyId: number) {
  const logs = await prisma.logAuditoria.findMany({
    where: {
      id_usuario: usuarioId,
      id_empresa: companyId,
    },
    orderBy: { data_hora: 'desc' },
  });

  return {
    success: true,
    data: logs,
  };
}

export async function getLogsByModulo(modulo: string, companyId: number) {
  const logs = await prisma.logAuditoria.findMany({
    where: {
      modulo,
      id_empresa: companyId,
    },
    include: {
      usuario: {
        select: {
          id_usuario: true,
          nome: true,
          email: true,
        },
      },
    },
    orderBy: { data_hora: 'desc' },
  });

  return {
    success: true,
    data: logs,
  };
}