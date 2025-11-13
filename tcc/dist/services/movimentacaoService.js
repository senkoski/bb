"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllMovimentacoes = getAllMovimentacoes;
exports.getMovimentacoesByProduto = getMovimentacoesByProduto;
exports.getMovimentacoesByUsuario = getMovimentacoesByUsuario;
exports.createMovimentacao = createMovimentacao;
const database_1 = __importDefault(require("../config/database"));
async function getAllMovimentacoes(companyId) {
    const movimentacoes = await database_1.default.movimentacaoEstoque.findMany({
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
async function getMovimentacoesByProduto(produtoId, companyId) {
    const movimentacoes = await database_1.default.movimentacaoEstoque.findMany({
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
async function getMovimentacoesByUsuario(usuarioId, companyId) {
    const movimentacoes = await database_1.default.movimentacaoEstoque.findMany({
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
async function createMovimentacao(data, userId, companyId) {
    return await database_1.default.$transaction(async (tx) => {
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
                throw new Error(`Estoque insuficiente. Disponível: ${produto.quantidade_estoque}, Solicitado: ${data.quantidade}`);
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
                saldo_atual: data.tipo_mov === 'Entrada'
                    ? produto.quantidade_estoque + data.quantidade
                    : produto.quantidade_estoque - data.quantidade,
            },
        });
        // Atualizar estoque
        const novoEstoque = data.tipo_mov === 'Entrada'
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
