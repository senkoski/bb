"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllRelatorios = getAllRelatorios;
exports.generateReport = generateReport;
exports.downloadRelatorio = downloadRelatorio;
const database_1 = __importDefault(require("../config/database"));
const reportGenerator_1 = require("../utils/reportGenerator");
async function getAllRelatorios(companyId) {
    const relatorios = await database_1.default.relatorio.findMany({
        where: { id_empresa: companyId },
        include: {
            usuario: true,
        },
        orderBy: { data_geracao: 'desc' },
    });
    return {
        success: true,
        data: relatorios,
    };
}
async function generateReport(type, companyId, userId, filters) {
    let reportData = {};
    switch (type) {
        case 'inventory':
            reportData = await (0, reportGenerator_1.generateInventoryReport)(companyId, filters);
            break;
        case 'fiscal':
            reportData = await (0, reportGenerator_1.generateFiscalReport)(companyId, filters);
            break;
        case 'users':
            reportData = await (0, reportGenerator_1.generateUsersReport)(companyId, filters);
            break;
        case 'movements':
            reportData = await (0, reportGenerator_1.generateMovementsReport)(companyId, filters);
            break;
        default:
            throw new Error('Tipo de relatório inválido');
    }
    // Salvar referência do relatório
    const relatorio = await database_1.default.relatorio.create({
        data: {
            id_empresa: companyId,
            id_usuario_gerador: userId,
            tipo_relatorio: type,
            nome_relatorio: reportData.reportType,
            parametros: filters || {},
            status_geracao: 'concluido',
        },
    });
    // Log de auditoria
    await database_1.default.logAuditoria.create({
        data: {
            id_empresa: companyId,
            id_usuario: userId,
            modulo: 'relatorios',
            acao: 'gerar',
            descricao: `Relatório ${type} gerado`,
            dados_novos: { relatorio_id: relatorio.id_relatorio },
        },
    });
    return {
        success: true,
        data: {
            reportId: relatorio.id_relatorio,
            reportData: reportData,
            json: JSON.stringify(reportData, null, 2),
        },
    };
}
async function downloadRelatorio(id, companyId) {
    const relatorio = await database_1.default.relatorio.findFirst({
        where: {
            id_relatorio: id,
            id_empresa: companyId,
        },
    });
    if (!relatorio) {
        throw new Error('Relatório não encontrado');
    }
    // Regenerar o relatório com os mesmos parâmetros
    const type = relatorio.tipo_relatorio;
    const filters = relatorio.parametros;
    let reportData = {};
    switch (type) {
        case 'inventory':
            reportData = await (0, reportGenerator_1.generateInventoryReport)(companyId, filters);
            break;
        case 'fiscal':
            reportData = await (0, reportGenerator_1.generateFiscalReport)(companyId, filters);
            break;
        case 'users':
            reportData = await (0, reportGenerator_1.generateUsersReport)(companyId, filters);
            break;
        case 'movements':
            reportData = await (0, reportGenerator_1.generateMovementsReport)(companyId, filters);
            break;
    }
    return {
        success: true,
        data: {
            reportId: relatorio.id_relatorio,
            json: JSON.stringify(reportData, null, 2),
            reportData: reportData,
        },
    };
}
