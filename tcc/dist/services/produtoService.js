"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllProdutos = getAllProdutos;
exports.getProdutoById = getProdutoById;
exports.getProdutosByCategoria = getProdutosByCategoria;
exports.getProdutosAlertas = getProdutosAlertas;
exports.createProduto = createProduto;
exports.updateProduto = updateProduto;
exports.deleteProduto = deleteProduto;
const database_1 = __importDefault(require("../config/database"));
async function getAllProdutos(companyId) {
    const produtos = await database_1.default.estoqueProduto.findMany({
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
            status_estoque: p.quantidade_estoque === 0
                ? 'CRÍTICO'
                : p.quantidade_estoque < p.estoque_minimo
                    ? 'BAIXO'
                    : 'NORMAL',
        })),
    };
}
async function getProdutoById(id, companyId) {
    const produto = await database_1.default.estoqueProduto.findFirst({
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
async function getProdutosByCategoria(categoriaId, companyId) {
    const produtos = await database_1.default.estoqueProduto.findMany({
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
async function getProdutosAlertas(companyId) {
    const produtos = await database_1.default.estoqueProduto.findMany({
        where: {
            id_empresa: companyId,
            status_ativo: true,
            quantidade_estoque: {
                lte: database_1.default.estoqueProduto.fields.estoque_minimo,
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
async function createProduto(data, companyId) {
    const produto = await database_1.default.estoqueProduto.create({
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
async function updateProduto(id, data, companyId) {
    const existing = await database_1.default.estoqueProduto.findFirst({
        where: {
            id_produto: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Produto não encontrado');
    }
    const produto = await database_1.default.estoqueProduto.update({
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
async function deleteProduto(id, companyId) {
    const existing = await database_1.default.estoqueProduto.findFirst({
        where: {
            id_produto: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Produto não encontrado');
    }
    await database_1.default.estoqueProduto.delete({
        where: { id_produto: id },
    });
    return {
        success: true,
        message: 'Produto deletado com sucesso',
    };
}
