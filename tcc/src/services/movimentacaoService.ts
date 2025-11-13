import prisma from '../config/database';

export async function getAllMovimentacoes(companyId: number) {
  const movimentacoes = await prisma.movimentacaoEstoque.findMany({
    where: {
      produto: { id_empresa: companyId },
    },
    include: {
      produto: true,
      usuario: true,
      departamento: true,
    },
    orderBy: { data_mov: 'desc' },
  });

  return {
    success: true,
    data: movimentacoes,
  };
}

export async function getMovimentacoesByProduto(produtoId: number, companyId: number) {
  const movimentacoes = await prisma.movimentacaoEstoque.findMany({
    where: {
      id_produto: produtoId,
      produto: { id_empresa: companyId },
    },
    include: {
      usuario: true,
      departamento: true,
    },
    orderBy: { data_mov: 'desc' },
  });

  return {
    success: true,
    data: movimentacoes,
  };
}

export async function getMovimentacoesByUsuario(usuarioId: number, companyId: number) {
  const movimentacoes = await prisma.movimentacaoEstoque.findMany({
    where: {
      id_usuario: usuarioId,
      produto: { id_empresa: companyId },
    },
    include: {
      produto: true,
      departamento: true,
    },
    orderBy: { data_mov: 'desc' },
  });

  return {
    success: true,
    data: movimentacoes,
  };
}

export async function createMovimentacao(data: any, userId: number, companyId: number) {
  return await prisma.$transaction(async (tx) => {
    // Buscar produto
    const produto = await tx.estoqueProduto.findFirst({
      where: {
        id_produto: data.id_produto,
        id_empresa: companyId,
      },
    });

    if (!produto) {
      throw new Error('Produto não encontrado');
    }

    // Validar estoque se for saída
    if (data.tipo_mov === 'Saida') {
      if (produto.quantidade_estoque < data.quantidade) {
        throw new Error(
          `Estoque insuficiente. Disponível: ${produto.quantidade_estoque}, Solicitado: ${data.quantidade}`
        );
      }
    }

    // Criar movimentação
    const movimentacao = await tx.movimentacaoEstoque.create({
      data: {
        id_produto: data.id_produto,
        id_usuario: userId,
        id_departamento: data.id_departamento,
        tipo_mov: data.tipo_mov,
        quantidade: data.quantidade,
        motivo: data.motivo,
        observacoes: data.observacoes,
        saldo_anterior: produto.quantidade_estoque,
        saldo_atual:
          data.tipo_mov === 'Entrada'
            ? produto.quantidade_estoque + data.quantidade
            : produto.quantidade_estoque - data.quantidade,
      },
    });

    // Atualizar estoque
    const novoEstoque =
      data.tipo_mov === 'Entrada'
        ? produto.quantidade_estoque + data.quantidade
        : produto.quantidade_estoque - data.quantidade;

    await tx.estoqueProduto.update({
      where: { id_produto: data.id_produto },
      data: { quantidade_estoque: novoEstoque },
    });

    // Verificar se ficou abaixo do mínimo e criar log
    if (novoEstoque < produto.estoque_minimo) {
      await tx.logAuditoria.create({
        data: {
          id_empresa: companyId,
          id_usuario: userId,
          modulo: 'estoque',
          acao: 'alerta_estoque_baixo',
          descricao: `Produto ${produto.descricao} ficou com estoque baixo (${novoEstoque} unidades)`,
          dados_novos: { produto_id: produto.id_produto, estoque_atual: novoEstoque },
        },
      });
    }

    return {
      success: true,
      data: movimentacao,
    };
  });
}