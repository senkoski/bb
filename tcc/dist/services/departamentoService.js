"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllDepartamentos = getAllDepartamentos;
exports.createDepartamento = createDepartamento;
exports.updateDepartamento = updateDepartamento;
exports.deleteDepartamento = deleteDepartamento;
const database_1 = __importDefault(require("../config/database"));
async function getAllDepartamentos(companyId) {
    const departamentos = await database_1.default.departamento.findMany({
        where: { id_empresa: companyId, status_ativo: true },
        orderBy: { nome_departamento: 'asc' },
    });
    return {
        success: true,
        data: departamentos,
    };
}
async function createDepartamento(data, companyId) {
    const departamento = await database_1.default.departamento.create({
        data: {
            ...data,
            id_empresa: companyId,
        },
    });
    return {
        success: true,
        data: departamento,
    };
}
async function updateDepartamento(id, data, companyId) {
    const existing = await database_1.default.departamento.findFirst({
        where: {
            id_departamento: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Departamento não encontrado');
    }
    const departamento = await database_1.default.departamento.update({
        where: { id_departamento: id },
        data,
    });
    return {
        success: true,
        data: departamento,
    };
}
async function deleteDepartamento(id, companyId) {
    const existing = await database_1.default.departamento.findFirst({
        where: {
            id_departamento: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Departamento não encontrado');
    }
    await database_1.default.departamento.delete({
        where: { id_departamento: id },
    });
    return {
        success: true,
        message: 'Departamento deletado com sucesso',
    };
}
