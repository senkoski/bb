"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCategorias = getAllCategorias;
exports.getCategoriaById = getCategoriaById;
exports.createCategoria = createCategoria;
exports.updateCategoria = updateCategoria;
exports.deleteCategoria = deleteCategoria;
const database_1 = __importDefault(require("../config/database"));
async function getAllCategorias(companyId) {
    const categorias = await database_1.default.categoriasProdutos.findMany({
        where: { id_empresa: companyId, status_ativo: true },
        orderBy: { nome_categoria: 'asc' },
    });
    return {
        success: true,
        data: categorias,
    };
}
async function getCategoriaById(id, companyId) {
    const categoria = await database_1.default.categoriasProdutos.findFirst({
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
async function createCategoria(data, companyId) {
    const categoria = await database_1.default.categoriasProdutos.create({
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
async function updateCategoria(id, data, companyId) {
    const existing = await database_1.default.categoriasProdutos.findFirst({
        where: {
            id_categoria: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Categoria não encontrada');
    }
    const categoria = await database_1.default.categoriasProdutos.update({
        where: { id_categoria: id },
        data,
    });
    return {
        success: true,
        data: categoria,
    };
}
async function deleteCategoria(id, companyId) {
    const existing = await database_1.default.categoriasProdutos.findFirst({
        where: {
            id_categoria: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Categoria não encontrada');
    }
    await database_1.default.categoriasProdutos.delete({
        where: { id_categoria: id },
    });
    return {
        success: true,
        message: 'Categoria deletada com sucesso',
    };
}
