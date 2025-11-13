"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllNotasFiscais = getAllNotasFiscais;
exports.getNotaFiscalById = getNotaFiscalById;
exports.uploadNotaFiscal = uploadNotaFiscal;
exports.updateNotaFiscal = updateNotaFiscal;
exports.deleteNotaFiscal = deleteNotaFiscal;
exports.getNotaFiscalXML = getNotaFiscalXML;
const database_1 = __importDefault(require("../config/database"));
const xmlParser_1 = require("../utils/xmlParser");
async function getAllNotasFiscais(companyId) {
    const notas = await database_1.default.notaFiscal.findMany({
        where: { id_empresa: companyId },
        orderBy: { data_criacao: 'desc' },
    });
    return {
        success: true,
        data: notas.map((n) => ({
            ...n,
            valor_total: n.valor_total ? parseFloat(n.valor_total.toString()) : null,
        })),
    };
}
async function getNotaFiscalById(id, companyId) {
    const nota = await database_1.default.notaFiscal.findFirst({
        where: {
            id_nf: id,
            id_empresa: companyId,
        },
    });
    if (!nota) {
        throw new Error('Nota fiscal não encontrada');
    }
    return {
        success: true,
        data: {
            ...nota,
            valor_total: nota.valor_total ? parseFloat(nota.valor_total.toString()) : null,
        },
    };
}
async function uploadNotaFiscal(xmlContent, userId, companyId) {
    const parsedData = await (0, xmlParser_1.parseNFeXML)(xmlContent);
    const notaFiscal = await database_1.default.notaFiscal.create({
        data: {
            ...parsedData,
            id_empresa: companyId,
        },
    });
    // Log de auditoria
    await database_1.default.logAuditoria.create({
        data: {
            id_empresa: companyId,
            id_usuario: userId,
            modulo: 'notas_fiscais',
            acao: 'upload_xml',
            descricao: `Upload de NF-e ${parsedData.numero_nf}`,
            dados_novos: { nf_id: notaFiscal.id_nf },
        },
    });
    return {
        success: true,
        data: notaFiscal,
    };
}
async function updateNotaFiscal(id, data, companyId) {
    const existing = await database_1.default.notaFiscal.findFirst({
        where: {
            id_nf: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Nota fiscal não encontrada');
    }
    const nota = await database_1.default.notaFiscal.update({
        where: { id_nf: id },
        data: {
            ...data,
            data_atualizacao: new Date(),
        },
    });
    return {
        success: true,
        data: nota,
    };
}
async function deleteNotaFiscal(id, companyId) {
    const existing = await database_1.default.notaFiscal.findFirst({
        where: {
            id_nf: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Nota fiscal não encontrada');
    }
    await database_1.default.notaFiscal.delete({
        where: { id_nf: id },
    });
    return {
        success: true,
        message: 'Nota fiscal deletada com sucesso',
    };
}
async function getNotaFiscalXML(id, companyId) {
    const nota = await database_1.default.notaFiscal.findFirst({
        where: {
            id_nf: id,
            id_empresa: companyId,
        },
    });
    if (!nota || !nota.xml) {
        throw new Error('Nota fiscal ou XML não encontrado');
    }
    return {
        success: true,
        data: {
            xml: nota.xml,
            numero_nf: nota.numero_nf,
        },
    };
}
