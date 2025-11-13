"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllCargos = getAllCargos;
exports.createCargo = createCargo;
exports.updateCargo = updateCargo;
exports.deleteCargo = deleteCargo;
const database_1 = __importDefault(require("../config/database"));
async function getAllCargos(companyId) {
    const cargos = await database_1.default.cargo.findMany({
        where: { id_empresa: companyId, status_ativo: true },
        include: {
            departamentoRel: true,
        },
        orderBy: { nome_cargo: 'asc' },
    });
    return {
        success: true,
        data: cargos,
    };
}
async function createCargo(data, companyId) {
    const cargo = await database_1.default.cargo.create({
        data: {
            ...data,
            id_empresa: companyId,
        },
        include: {
            departamentoRel: true,
        },
    });
    return {
        success: true,
        data: cargo,
    };
}
async function updateCargo(id, data, companyId) {
    const existing = await database_1.default.cargo.findFirst({
        where: {
            id_cargo: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Cargo não encontrado');
    }
    const cargo = await database_1.default.cargo.update({
        where: { id_cargo: id },
        data,
        include: {
            departamentoRel: true,
        },
    });
    return {
        success: true,
        data: cargo,
    };
}
async function deleteCargo(id, companyId) {
    const existing = await database_1.default.cargo.findFirst({
        where: {
            id_cargo: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Cargo não encontrado');
    }
    await database_1.default.cargo.delete({
        where: { id_cargo: id },
    });
    return {
        success: true,
        message: 'Cargo deletado com sucesso',
    };
}
