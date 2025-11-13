"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = getDashboardStats;
const database_1 = __importDefault(require("../config/database"));
async function getDashboardStats(companyId) {
    // Total de produtos
    const totalProdutos = await database_1.default.estoqueProduto.count({
        where: { id_empresa: companyId, status_ativo: true },
    });
    // Produtos com estoque baixo
    const produtosBaixoEstoque = await database_1.default.estoqueProduto.count({
        where: {
            id_empresa: companyId,
            status_ativo: true,
            quantidade_estoque: {
                lt: database_1.default.estoqueProduto.fields.estoque_minimo,
            },
        },
    });
    // Produtos em estoque crítico
    const produtosCriticos = await database_1.default.estoqueProduto.count({
        where: {
            id_empresa: companyId,
            status_ativo: true,
            quantidade_estoque: 0,
        },
    });
    // Total de usuários ativos
    const totalUsuarios = await database_1.default.usuario.count({
        where: { id_empresa: companyId, status_ativo: true },
    });
    // Tickets pendentes
    const ticketsPendentes = await database_1.default.ticket.count({
        where: {
            id_empresa: companyId,
            status_ticket: {
                in: ['aberto', 'em_andamento'],
            },
        },
    });
    // Tickets urgentes
    const ticketsUrgentes = await database_1.default.ticket.count({
        where: {
            id_empresa: companyId,
            prioridade: 'urgente',
            status_ticket: {
                in: ['aberto', 'em_andamento'],
            },
        },
    });
    // Movimentações hoje
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const movimentacoesHoje = await database_1.default.movimentacaoEstoque.count({
        where: {
            produto: { id_empresa: companyId },
            data_mov: {
                gte: hoje,
            },
        },
    });
    // Valor total em estoque
    const produtos = await database_1.default.estoqueProduto.findMany({
        where: { id_empresa: companyId, status_ativo: true },
        select: {
            valor: true,
            quantidade_estoque: true,
        },
    });
    const valorTotalEstoque = produtos.reduce((sum, p) => {
        const valor = p.valor ? parseFloat(p.valor.toString()) : 0;
        return sum + valor * p.quantidade_estoque;
    }, 0);
    // Notas fiscais este mês
    const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    const notasFiscaisMes = await database_1.default.notaFiscal.count({
        where: {
            id_empresa: companyId,
            data_criacao: {
                gte: inicioMes,
            },
        },
    });
    return {
        success: true,
        data: {
            produtos: {
                total: totalProdutos,
                baixoEstoque: produtosBaixoEstoque,
                criticos: produtosCriticos,
                valorTotal: valorTotalEstoque,
            },
            usuarios: {
                total: totalUsuarios,
            },
            tickets: {
                pendentes: ticketsPendentes,
                urgentes: ticketsUrgentes,
            },
            movimentacoes: {
                hoje: movimentacoesHoje,
            },
            notasFiscais: {
                esteMes: notasFiscaisMes,
            },
        },
    };
}
