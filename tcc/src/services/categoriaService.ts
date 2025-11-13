import prisma from '../config/database';

export async function getAllCategorias(companyId: number) {
  const categorias = await prisma.categoriasProdutos.findMany({
    where: { id_empresa: companyId, status_ativo: true },
    orderBy: { nome_categoria: 'asc' },
  });

  return {
    success: true,
    data: categorias,
  };
}

export async function getCategoriaById(id: number, companyId: number) {
  const categoria = await prisma.categoriasProdutos.findFirst({
    where: {
      id_categoria: id,
      id_empresa: companyId,
    },
  });

  if (!categoria) {
    throw new Error('Categoria não encontrada');
  }

  return {
    success: true,
    data: categoria,
  };
}

export async function createCategoria(data: any, companyId: number) {
  const categoria = await prisma.categoriasProdutos.create({
    data: {
      ...data,
      id_empresa: companyId,
    },
  });

  return {
    success: true,
    data: categoria,
  };
}

export async function updateCategoria(id: number, data: any, companyId: number) {
  const existing = await prisma.categoriasProdutos.findFirst({
    where: {
      id_categoria: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Categoria não encontrada');
  }

  const categoria = await prisma.categoriasProdutos.update({
    where: { id_categoria: id },
    data,
  });

  return {
    success: true,
    data: categoria,
  };
}

export async function deleteCategoria(id: number, companyId: number) {
  const existing = await prisma.categoriasProdutos.findFirst({
    where: {
      id_categoria: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Categoria não encontrada');
  }

  await prisma.categoriasProdutos.delete({
    where: { id_categoria: id },
  });

  return {
    success: true,
    message: 'Categoria deletada com sucesso',
  };
}