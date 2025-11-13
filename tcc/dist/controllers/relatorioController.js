"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAll = getAll;
exports.generate = generate;
exports.download = download;
const relatorioService = __importStar(require("../services/relatorioService"));
const responseFormatter_1 = require("../utils/responseFormatter");
async function getAll(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const result = await relatorioService.getAllRelatorios(req.user.id_empresa);
        res.json(result);
    }
    catch (error) {
        res.status(500).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function generate(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { type, filters } = req.body;
        if (!type) {
            return res.status(400).json((0, responseFormatter_1.errorResponse)('Tipo de relatório é obrigatório'));
        }
        const result = await relatorioService.generateReport(type, req.user.id_empresa, req.user.id_usuario, filters);
        res.json(result);
    }
    catch (error) {
        res.status(400).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function download(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { id } = req.params;
        const result = await relatorioService.downloadRelatorio(parseInt(id), req.user.id_empresa);
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename="relatorio-${id}.json"`);
        res.send(result.data.json);
    }
    catch (error) {
        res.status(404).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
