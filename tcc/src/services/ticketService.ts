import prisma from '../config/database';

export async function getAllTickets(companyId: number, userId: number, userRole: string) {
  // Usuários comuns veem apenas seus tickets
  const where: any = { id_empresa: companyId };

  if (userRole === 'user') {
    where.id_usuario_solicitante = userId;
  }

  const tickets = await prisma.ticket.findMany({
    where,
    include: {
      solicitante: true,
      setor: true,
      categoria: true,
      produto: true,
      responsavel: true,
    },
    orderBy: { data_abertura: 'desc' },
  });

  return {
    success: true,
    data: tickets,
  };
}

export async function getTicketById(id: number, companyId: number) {
  const ticket = await prisma.ticket.findFirst({
    where: {
      id_ticket: id,
      id_empresa: companyId,
    },
    include: {
      solicitante: true,
      setor: true,
      categoria: true,
      produto: true,
      responsavel: true,
    },
  });

  if (!ticket) {
    throw new Error('Ticket não encontrado');
  }

  return {
    success: true,
    data: ticket,
  };
}

export async function createTicket(data: any, userId: number, companyId: number) {
  const ticket = await prisma.ticket.create({
    data: {
      ...data,
      id_empresa: companyId,
      id_usuario_solicitante: userId,
      status_ticket: 'aberto',
    },
    include: {
      solicitante: true,
      categoria: true,
      produto: true,
    },
  });

  return {
    success: true,
    data: ticket,
  };
}

export async function updateTicket(id: number, data: any, companyId: number) {
  const existing = await prisma.ticket.findFirst({
    where: {
      id_ticket: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Ticket não encontrado');
  }

  const ticket = await prisma.ticket.update({
    where: { id_ticket: id },
    data,
    include: {
      solicitante: true,
      categoria: true,
      produto: true,
      responsavel: true,
    },
  });

  return {
    success: true,
    data: ticket,
  };
}

export async function approveTicket(
  ticketId: number,
  userId: number,
  companyId: number,
  observacoes?: string
) {
  return await prisma.$transaction(async (tx) => {
    // Buscar ticket
    const ticket = await tx.ticket.findFirst({
      where: {
        id_ticket: ticketId,
        id_empresa: companyId,
      },
      include: {
        produto: true,
        solicitante: true,
      },
    });

    if (!ticket) {
      throw new Error('Requisição não encontrada');
    }

    if (ticket.status_ticket !== 'aberto' && ticket.status_ticket !== 'em_andamento') {
      throw new Error('Requisição já foi processada');
    }

    // Verificar permissão
    const user = await tx.usuario.findUnique({
      where: { id_usuario: userId },
      include: { permissao: true },
    });

    if (!user || user.permissao.nivel_acesso > 2) {
      throw new Error('Apenas administradores e gerentes podem aprovar requisições');
    }

    // Verificar estoque se houver produto
    if (ticket.id_produto && ticket.quantidade) {
      const produto = ticket.produto!;
      if (produto.quantidade_estoque < ticket.quantidade) {
        throw new Error(
          `Estoque insuficiente para aprovação. Disponível: ${produto.quantidade_estoque}, Solicitado: ${ticket.quantidade}`
        );
      }

      // Criar movimentação de saída automática
      await tx.movimentacaoEstoque.create({
        data: {
          id_produto: ticket.id_produto,
          id_usuario: userId,
          tipo_mov: 'Saida',
          quantidade: ticket.quantidade,
          motivo: `Requisição aprovada: ${ticket.titulo}`,
          observacoes: `Ticket #${ticketId} - Solicitante: ${ticket.solicitante.nome}`,
          saldo_anterior: produto.quantidade_estoque,
          saldo_atual: produto.quantidade_estoque - ticket.quantidade,
        },
      });

      // Atualizar estoque
      await tx.estoqueProduto.update({
        where: { id_produto: ticket.id_produto },
        data: {
          quantidade_estoque: produto.quantidade_estoque - ticket.quantidade,
        },
      });
    }

    // Atualizar ticket
    const updatedTicket = await tx.ticket.update({
      where: { id_ticket: ticketId },
      data: {
        status_ticket: 'aprovado',
        id_usuario_responsavel: userId,
        observacoes_resolucao: observacoes,
        data_conclusao: new Date(),
      },
    });

    // Log de auditoria
    await tx.logAuditoria.create({
      data: {
        id_empresa: companyId,
        id_usuario: userId,
        modulo: 'tickets',
        acao: 'aprovar',
        descricao: `Requisição #${ticketId} aprovada`,
        dados_anteriores: { status: ticket.status_ticket },
        dados_novos: { status: 'aprovado', responsavel: userId },
      },
    });

    return {
      success: true,
      data: updatedTicket,
    };
  });
}

export async function rejectTicket(
  ticketId: number,
  userId: number,
  companyId: number,
  observacoes: string
) {
  return await prisma.$transaction(async (tx) => {
    const ticket = await tx.ticket.findFirst({
      where: {
        id_ticket: ticketId,
        id_empresa: companyId,
      },
    });

    if (!ticket) {
      throw new Error('Requisição não encontrada');
    }

    if (ticket.status_ticket !== 'aberto' && ticket.status_ticket !== 'em_andamento') {
      throw new Error('Requisição já foi processada');
    }

    // Verificar permissão
    const user = await tx.usuario.findUnique({
      where: { id_usuario: userId },
      include: { permissao: true },
    });

    if (!user || user.permissao.nivel_acesso > 2) {
      throw new Error('Apenas administradores e gerentes podem rejeitar requisições');
    }

    const updatedTicket = await tx.ticket.update({
      where: { id_ticket: ticketId },
      data: {
        status_ticket: 'rejeitado',
        id_usuario_responsavel: userId,
        observacoes_resolucao: observacoes,
        data_conclusao: new Date(),
      },
    });

    // Log de auditoria
    await tx.logAuditoria.create({
      data: {
        id_empresa: companyId,
        id_usuario: userId,
        modulo: 'tickets',
        acao: 'rejeitar',
        descricao: `Requisição #${ticketId} rejeitada`,
        dados_anteriores: { status: ticket.status_ticket },
        dados_novos: { status: 'rejeitado', responsavel: userId },
      },
    });

    return {
      success: true,
      data: updatedTicket,
    };
  });
}

export async function deleteTicket(id: number, companyId: number) {
  const existing = await prisma.ticket.findFirst({
    where: {
      id_ticket: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Ticket não encontrado');
  }

  await prisma.ticket.delete({
    where: { id_ticket: id },
  });

  return {
    success: true,
    message: 'Ticket deletado com sucesso',
  };
}