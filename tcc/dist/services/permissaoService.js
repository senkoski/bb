"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllPermissoes = getAllPermissoes;
exports.getPermissaoById = getPermissaoById;
exports.createPermissao = createPermissao;
exports.updatePermissao = updatePermissao;
const database_1 = __importDefault(require("../config/database"));
async function getAllPermissoes() {
    const permissoes = await database_1.default.permissao.findMany({
        orderBy: { nivel_acesso: 'asc' },
    });
    return {
        success: true,
        data: permissoes,
    };
}
async function getPermissaoById(id) {
    const permissao = await database_1.default.permissao.findUnique({
        where: { id_permissao: id },
    });
    if (!permissao) {
        throw new Error('Permissão não encontrada');
    }
    return {
        success: true,
        data: permissao,
    };
}
async function createPermissao(data) {
    const permissao = await database_1.default.permissao.create({
        data,
    });
    return {
        success: true,
        data: permissao,
    };
}
async function updatePermissao(id, data) {
    const existing = await database_1.default.permissao.findUnique({
        where: { id_permissao: id },
    });
    if (!existing) {
        throw new Error('Permissão não encontrada');
    }
    const permissao = await database_1.default.permissao.update({
        where: { id_permissao: id },
        data,
    });
    return {
        success: true,
        data: permissao,
    };
}
