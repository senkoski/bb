import prisma from '../config/database';

export async function getAllProdutos(companyId: number) {
  const produtos = await prisma.estoqueProduto.findMany({
    where: { id_empresa: companyId, status_ativo: true },
    include: {
      categoria: true,
    },
    orderBy: { descricao: 'asc' },
  });

  return {
    success: true,
    data: produtos.map((p) => ({
      ...p,
      valor: p.valor ? parseFloat(p.valor.toString()) : null,
      status_estoque:
        p.quantidade_estoque === 0
          ? 'CRÍTICO'
          : p.quantidade_estoque < p.estoque_minimo
          ? 'BAIXO'
          : 'NORMAL',
    })),
  };
}

export async function getProdutoById(id: number, companyId: number) {
  const produto = await prisma.estoqueProduto.findFirst({
    where: {
      id_produto: id,
      id_empresa: companyId,
    },
    include: {
      categoria: true,
    },
  });

  if (!produto) {
    throw new Error('Produto não encontrado');
  }

  return {
    success: true,
    data: {
      ...produto,
      valor: produto.valor ? parseFloat(produto.valor.toString()) : null,
    },
  };
}

export async function getProdutosByCategoria(categoriaId: number, companyId: number) {
  const produtos = await prisma.estoqueProduto.findMany({
    where: {
      id_categoria: categoriaId,
      id_empresa: companyId,
      status_ativo: true,
    },
    include: {
      categoria: true,
    },
  });

  return {
    success: true,
    data: produtos,
  };
}

export async function getProdutosAlertas(companyId: number) {
  const produtos = await prisma.estoqueProduto.findMany({
    where: {
      id_empresa: companyId,
      status_ativo: true,
      quantidade_estoque: {
        lte: prisma.estoqueProduto.fields.estoque_minimo,
      },
    },
    include: {
      categoria: true,
    },
    orderBy: { quantidade_estoque: 'asc' },
  });

  return {
    success: true,
    data: produtos.map((p) => ({
      ...p,
      status: p.quantidade_estoque === 0 ? 'CRÍTICO' : 'BAIXO',
    })),
  };
}

export async function createProduto(data: any, companyId: number) {
  const produto = await prisma.estoqueProduto.create({
    data: {
      ...data,
      id_empresa: companyId,
    },
    include: {
      categoria: true,
    },
  });

  return {
    success: true,
    data: produto,
  };
}

export async function updateProduto(id: number, data: any, companyId: number) {
  const existing = await prisma.estoqueProduto.findFirst({
    where: {
      id_produto: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Produto não encontrado');
  }

  const produto = await prisma.estoqueProduto.update({
    where: { id_produto: id },
    data,
    include: {
      categoria: true,
    },
  });

  return {
    success: true,
    data: produto,
  };
}

export async function deleteProduto(id: number, companyId: number) {
  const existing = await prisma.estoqueProduto.findFirst({
    where: {
      id_produto: id,
      id_empresa: companyId,
    },
  });

    if (!existing) {
    throw new Error('Produto não encontrado');
  }

  await prisma.estoqueProduto.delete({
    where: { id_produto: id },
  });

  return {
    success: true,
    message: 'Produto deletado com sucesso',
  };
}