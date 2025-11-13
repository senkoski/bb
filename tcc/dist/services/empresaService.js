"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllEmpresas = getAllEmpresas;
exports.getEmpresaById = getEmpresaById;
exports.createEmpresa = createEmpresa;
exports.updateEmpresa = updateEmpresa;
exports.deleteEmpresa = deleteEmpresa;
const database_1 = __importDefault(require("../config/database"));
async function getAllEmpresas() {
    const empresas = await database_1.default.empresa.findMany({
        orderBy: { nome_empresa: 'asc' },
    });
    return {
        success: true,
        data: empresas,
    };
}
async function getEmpresaById(id) {
    const empresa = await database_1.default.empresa.findUnique({
        where: { id_empresa: id },
    });
    if (!empresa) {
        throw new Error('Empresa não encontrada');
    }
    return {
        success: true,
        data: empresa,
    };
}
async function createEmpresa(data) {
    // Verificar se CNPJ já existe
    const existing = await database_1.default.empresa.findUnique({
        where: { cnpj: data.cnpj },
    });
    if (existing) {
        throw new Error('CNPJ já cadastrado');
    }
    const empresa = await database_1.default.empresa.create({
        data,
    });
    return {
        success: true,
        data: empresa,
    };
}
async function updateEmpresa(id, data) {
    const existing = await database_1.default.empresa.findUnique({
        where: { id_empresa: id },
    });
    if (!existing) {
        throw new Error('Empresa não encontrada');
    }
    // Se está mudando CNPJ, verificar se não está em uso
    if (data.cnpj && data.cnpj !== existing.cnpj) {
        const cnpjInUse = await database_1.default.empresa.findUnique({
            where: { cnpj: data.cnpj },
        });
        if (cnpjInUse) {
            throw new Error('CNPJ já cadastrado');
        }
    }
    const empresa = await database_1.default.empresa.update({
        where: { id_empresa: id },
        data,
    });
    return {
        success: true,
        data: empresa,
    };
}
async function deleteEmpresa(id) {
    const existing = await database_1.default.empresa.findUnique({
        where: { id_empresa: id },
    });
    if (!existing) {
        throw new Error('Empresa não encontrada');
    }
    await database_1.default.empresa.delete({
        where: { id_empresa: id },
    });
    return {
        success: true,
        message: 'Empresa deletada com sucesso',
    };
}
