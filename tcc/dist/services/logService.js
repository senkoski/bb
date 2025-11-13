"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllLogs = getAllLogs;
exports.getLogsByUsuario = getLogsByUsuario;
exports.getLogsByModulo = getLogsByModulo;
const database_1 = __importDefault(require("../config/database"));
async function getAllLogs(companyId) {
    const logs = await database_1.default.logAuditoria.findMany({
        where: { id_empresa: companyId },
        include: {
            usuario: {
                select: {
                    id_usuario: true,
                    nome: true,
                    email: true,
                },
            },
        },
        orderBy: { data_hora: 'desc' },
        take: 1000,
    });
    return {
        success: true,
        data: logs,
    };
}
async function getLogsByUsuario(usuarioId, companyId) {
    const logs = await database_1.default.logAuditoria.findMany({
        where: {
            id_usuario: usuarioId,
            id_empresa: companyId,
        },
        orderBy: { data_hora: 'desc' },
    });
    return {
        success: true,
        data: logs,
    };
}
async function getLogsByModulo(modulo, companyId) {
    const logs = await database_1.default.logAuditoria.findMany({
        where: {
            modulo,
            id_empresa: companyId,
        },
        include: {
            usuario: {
                select: {
                    id_usuario: true,
                    nome: true,
                    email: true,
                },
            },
        },
        orderBy: { data_hora: 'desc' },
    });
    return {
        success: true,
        data: logs,
    };
}
