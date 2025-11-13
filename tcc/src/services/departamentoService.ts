import prisma from '../config/database';

export async function getAllDepartamentos(companyId: number) {
  const departamentos = await prisma.departamento.findMany({
    where: { id_empresa: companyId, status_ativo: true },
    orderBy: { nome_departamento: 'asc' },
  });

  return {
    success: true,
    data: departamentos,
  };
}

export async function createDepartamento(data: any, companyId: number) {
  const departamento = await prisma.departamento.create({
    data: {
      ...data,
      id_empresa: companyId,
    },
  });

  return {
    success: true,
    data: departamento,
  };
}

export async function updateDepartamento(id: number, data: any, companyId: number) {
  const existing = await prisma.departamento.findFirst({
    where: {
      id_departamento: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Departamento não encontrado');
  }

  const departamento = await prisma.departamento.update({
    where: { id_departamento: id },
    data,
  });

  return {
    success: true,
    data: departamento,
  };
}

export async function deleteDepartamento(id: number, companyId: number) {
  const existing = await prisma.departamento.findFirst({
    where: {
      id_departamento: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Departamento não encontrado');
  }

  await prisma.departamento.delete({
    where: { id_departamento: id },
  });

  return {
    success: true,
    message: 'Departamento deletado com sucesso',
  };
}