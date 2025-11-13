"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseNFeXML = parseNFeXML;
const xml2js_1 = __importDefault(require("xml2js"));
async function parseNFeXML(xmlContent) {
    const parser = new xml2js_1.default.Parser({ explicitArray: false });
    try {
        const result = await parser.parseStringPromise(xmlContent);
        // Navegação no XML NFe (estrutura padrão brasileira)
        const nfe = result.nfeProc || result.NFe;
        const infNFe = nfe?.NFe?.infNFe || nfe?.infNFe;
        const ide = infNFe?.ide;
        const emit = infNFe?.emit;
        const total = infNFe?.total?.ICMSTot;
        return {
            numero_nf: ide?.nNF || '',
            serie: ide?.serie || '',
            tipo_nf: 'NF-e',
            valor_total: total?.vNF ? parseFloat(total.vNF) : 0,
            fornecedor_nome: emit?.xNome || '',
            fornecedor_cnpj: emit?.CNPJ || emit?.CPF || '',
            data_emissao: ide?.dhEmi || ide?.dEmi || new Date().toISOString(),
            xml: xmlContent,
        };
    }
    catch (error) {
        throw new Error('Erro ao fazer parse do XML: ' + error.message);
    }
}
