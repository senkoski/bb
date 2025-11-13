import prisma from '../config/database';

export async function getAllEmpresas() {
  const empresas = await prisma.empresa.findMany({
    orderBy: { nome_empresa: 'asc' },
  });

  return {
    success: true,
    data: empresas,
  };
}

export async function getEmpresaById(id: number) {
  const empresa = await prisma.empresa.findUnique({
    where: { id_empresa: id },
  });

  if (!empresa) {
    throw new Error('Empresa não encontrada');
  }

  return {
    success: true,
    data: empresa,
  };
}

export async function createEmpresa(data: any) {
  // Verificar se CNPJ já existe
  const existing = await prisma.empresa.findUnique({
    where: { cnpj: data.cnpj },
  });

  if (existing) {
    throw new Error('CNPJ já cadastrado');
  }

  const empresa = await prisma.empresa.create({
    data,
  });

  return {
    success: true,
    data: empresa,
  };
}

export async function updateEmpresa(id: number, data: any) {
  const existing = await prisma.empresa.findUnique({
    where: { id_empresa: id },
  });

  if (!existing) {
    throw new Error('Empresa não encontrada');
  }

  // Se está mudando CNPJ, verificar se não está em uso
  if (data.cnpj && data.cnpj !== existing.cnpj) {
    const cnpjInUse = await prisma.empresa.findUnique({
      where: { cnpj: data.cnpj },
    });

    if (cnpjInUse) {
      throw new Error('CNPJ já cadastrado');
    }
  }

  const empresa = await prisma.empresa.update({
    where: { id_empresa: id },
    data,
  });

  return {
    success: true,
    data: empresa,
  };
}

export async function deleteEmpresa(id: number) {
  const existing = await prisma.empresa.findUnique({
    where: { id_empresa: id },
  });

  if (!existing) {
    throw new Error('Empresa não encontrada');
  }

  await prisma.empresa.delete({
    where: { id_empresa: id },
  });

  return {
    success: true,
    message: 'Empresa deletada com sucesso',
  };
}