"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateInventoryReport = generateInventoryReport;
exports.generateFiscalReport = generateFiscalReport;
exports.generateUsersReport = generateUsersReport;
exports.generateMovementsReport = generateMovementsReport;
const database_1 = __importDefault(require("../config/database"));
async function generateInventoryReport(companyId, filters) {
    const products = await database_1.default.estoqueProduto.findMany({
        where: {
            id_empresa: companyId,
            status_ativo: true,
            ...filters,
        },
        include: {
            categoria: true,
        },
    });
    const company = await database_1.default.empresa.findUnique({
        where: { id_empresa: companyId },
    });
    return {
        reportType: 'Relatório de Estoque',
        generatedAt: new Date().toISOString(),
        company: {
            nome: company?.nome_empresa,
            cnpj: company?.cnpj,
        },
        summary: {
            totalProducts: products.length,
            totalStock: products.reduce((sum, p) => sum + p.quantidade_estoque, 0),
            lowStock: products.filter((p) => p.quantidade_estoque < p.estoque_minimo).length,
            criticalStock: products.filter((p) => p.quantidade_estoque === 0).length,
            totalValue: products.reduce((sum, p) => sum + (p.valor ? parseFloat(p.valor.toString()) : 0) * p.quantidade_estoque, 0),
        },
        products: products.map((p) => ({
            id: p.id_produto,
            codigo: p.codigo,
            descricao: p.descricao,
            categoria: p.categoria?.nome_categoria,
            estoque: p.quantidade_estoque,
            minimo: p.estoque_minimo,
            maximo: p.estoque_maximo,
            valor: p.valor ? parseFloat(p.valor.toString()) : null,
            status: p.quantidade_estoque === 0
                ? 'CRÍTICO'
                : p.quantidade_estoque < p.estoque_minimo
                    ? 'BAIXO'
                    : 'NORMAL',
        })),
    };
}
async function generateFiscalReport(companyId, filters) {
    const invoices = await database_1.default.notaFiscal.findMany({
        where: {
            id_empresa: companyId,
            ...filters,
        },
        orderBy: { data_criacao: 'desc' },
    });
    const company = await database_1.default.empresa.findUnique({
        where: { id_empresa: companyId },
    });
    return {
        reportType: 'Relatório Fiscal',
        generatedAt: new Date().toISOString(),
        company: {
            nome: company?.nome_empresa,
            cnpj: company?.cnpj,
        },
        summary: {
            totalInvoices: invoices.length,
            totalValue: invoices.reduce((sum, inv) => sum + (inv.valor_total ? parseFloat(inv.valor_total.toString()) : 0), 0),
        },
        invoices: invoices.map((inv) => ({
            id: inv.id_nf,
            numero: inv.numero_nf,
            serie: inv.serie,
            tipo: inv.tipo_nf,
            valor: inv.valor_total ? parseFloat(inv.valor_total.toString()) : null,
            fornecedor: inv.fornecedor_nome,
            cnpj: inv.fornecedor_cnpj,
            data: inv.data_criacao,
        })),
    };
}
async function generateUsersReport(companyId, filters) {
    const users = await database_1.default.usuario.findMany({
        where: {
            id_empresa: companyId,
            ...filters,
        },
        include: {
            permissao: true,
            cargo: true,
        },
    });
    const company = await database_1.default.empresa.findUnique({
        where: { id_empresa: companyId },
    });
    return {
        reportType: 'Relatório de Usuários',
        generatedAt: new Date().toISOString(),
        company: {
            nome: company?.nome_empresa,
            cnpj: company?.cnpj,
        },
        summary: {
            totalUsers: users.length,
            activeUsers: users.filter((u) => u.status_ativo).length,
            admins: users.filter((u) => u.permissao.nivel_acesso === 1).length,
            managers: users.filter((u) => u.permissao.nivel_acesso === 2).length,
            regularUsers: users.filter((u) => u.permissao.nivel_acesso === 3).length,
        },
        users: users.map((u) => ({
            id: u.id_usuario,
            nome: u.nome,
            email: u.email,
            telefone: u.telefone,
            cargo: u.cargo?.nome_cargo,
            permissao: u.permissao.nome_permissao,
            status: u.status_ativo ? 'Ativo' : 'Inativo',
            ultimoLogin: u.ultimo_login,
        })),
    };
}
async function generateMovementsReport(companyId, filters) {
    const movements = await database_1.default.movimentacaoEstoque.findMany({
        where: {
            produto: { id_empresa: companyId },
            ...filters,
        },
        include: {
            produto: true,
            usuario: true,
        },
        orderBy: { data_mov: 'desc' },
        take: 500,
    });
    const company = await database_1.default.empresa.findUnique({
        where: { id_empresa: companyId },
    });
    return {
        reportType: 'Relatório de Movimentações',
        generatedAt: new Date().toISOString(),
        company: {
            nome: company?.nome_empresa,
            cnpj: company?.cnpj,
        },
        summary: {
            totalMovements: movements.length,
            entries: movements.filter((m) => m.tipo_mov === 'Entrada').length,
            exits: movements.filter((m) => m.tipo_mov === 'Saida').length,
        },
        movements: movements.map((m) => ({
            id: m.id_mov_estoque,
            tipo: m.tipo_mov,
            produto: m.produto.descricao,
            quantidade: m.quantidade,
            usuario: m.usuario.nome,
            data: m.data_mov,
            motivo: m.motivo,
            saldoAnterior: m.saldo_anterior,
            saldoAtual: m.saldo_atual,
        })),
    };
}
