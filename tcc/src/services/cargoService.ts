import prisma from '../config/database';

export async function getAllCargos(companyId: number) {
  const cargos = await prisma.cargo.findMany({
    where: { id_empresa: companyId, status_ativo: true },
    include: {
      departamentoRel: true,
    },
    orderBy: { nome_cargo: 'asc' },
  });

  return {
    success: true,
    data: cargos,
  };
}

export async function createCargo(data: any, companyId: number) {
  const cargo = await prisma.cargo.create({
    data: {
      ...data,
      id_empresa: companyId,
    },
    include: {
      departamentoRel: true,
    },
  });

  return {
    success: true,
    data: cargo,
  };
}

export async function updateCargo(id: number, data: any, companyId: number) {
  const existing = await prisma.cargo.findFirst({
    where: {
      id_cargo: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Cargo não encontrado');
  }

  const cargo = await prisma.cargo.update({
    where: { id_cargo: id },
    data,
    include: {
      departamentoRel: true,
    },
  });

  return {
    success: true,
    data: cargo,
  };
}
export async function deleteCargo(id: number, companyId: number) {
  const existing = await prisma.cargo.findFirst({
    where: {
      id_cargo: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Cargo não encontrado');
  }

  await prisma.cargo.delete({
    where: { id_cargo: id },
  });

  return {
    success: true,
    message: 'Cargo deletado com sucesso',
  };
}