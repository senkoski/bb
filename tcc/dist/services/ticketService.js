"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllTickets = getAllTickets;
exports.getTicketById = getTicketById;
exports.createTicket = createTicket;
exports.updateTicket = updateTicket;
exports.approveTicket = approveTicket;
exports.rejectTicket = rejectTicket;
exports.deleteTicket = deleteTicket;
const database_1 = __importDefault(require("../config/database"));
async function getAllTickets(companyId, userId, userRole) {
    // Usuários comuns veem apenas seus tickets
    const where = { id_empresa: companyId };
    if (userRole === 'user') {
        where.id_usuario_solicitante = userId;
    }
    const tickets = await database_1.default.ticket.findMany({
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
async function getTicketById(id, companyId) {
    const ticket = await database_1.default.ticket.findFirst({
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
async function createTicket(data, userId, companyId) {
    const ticket = await database_1.default.ticket.create({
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
async function updateTicket(id, data, companyId) {
    const existing = await database_1.default.ticket.findFirst({
        where: {
            id_ticket: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Ticket não encontrado');
    }
    const ticket = await database_1.default.ticket.update({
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
async function approveTicket(ticketId, userId, companyId, observacoes) {
    return await database_1.default.$transaction(async (tx) => {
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
            const produto = ticket.produto;
            if (produto.quantidade_estoque < ticket.quantidade) {
                throw new Error(`Estoque insuficiente para aprovação. Disponível: ${produto.quantidade_estoque}, Solicitado: ${ticket.quantidade}`);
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
async function rejectTicket(ticketId, userId, companyId, observacoes) {
    return await database_1.default.$transaction(async (tx) => {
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
async function deleteTicket(id, companyId) {
    const existing = await database_1.default.ticket.findFirst({
        where: {
            id_ticket: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Ticket não encontrado');
    }
    await database_1.default.ticket.delete({
        where: { id_ticket: id },
    });
    return {
        success: true,
        message: 'Ticket deletado com sucesso',
    };
}
