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
exports.getById = getById;
exports.create = create;
exports.update = update;
exports.approve = approve;
exports.reject = reject;
exports.remove = remove;
const ticketService = __importStar(require("../services/ticketService"));
const responseFormatter_1 = require("../utils/responseFormatter");
async function getAll(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const result = await ticketService.getAllTickets(req.user.id_empresa, req.user.id_usuario, req.user.role);
        res.json(result);
    }
    catch (error) {
        res.status(500).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function getById(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { id } = req.params;
        const result = await ticketService.getTicketById(parseInt(id), req.user.id_empresa);
        res.json(result);
    }
    catch (error) {
        res.status(404).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function create(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const result = await ticketService.createTicket(req.body, req.user.id_usuario, req.user.id_empresa);
        res.status(201).json(result);
    }
    catch (error) {
        res.status(400).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function update(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { id } = req.params;
        const result = await ticketService.updateTicket(parseInt(id), req.body, req.user.id_empresa);
        res.json(result);
    }
    catch (error) {
        res.status(400).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function approve(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { id } = req.params;
        const { observacoes } = req.body;
        const result = await ticketService.approveTicket(parseInt(id), req.user.id_usuario, req.user.id_empresa, observacoes);
        res.json(result);
    }
    catch (error) {
        res.status(400).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function reject(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { id } = req.params;
        const { observacoes } = req.body;
        if (!observacoes) {
            return res.status(400).json((0, responseFormatter_1.errorResponse)('Observações são obrigatórias para rejeitar'));
        }
        const result = await ticketService.rejectTicket(parseInt(id), req.user.id_usuario, req.user.id_empresa, observacoes);
        res.json(result);
    }
    catch (error) {
        res.status(400).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function remove(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const { id } = req.params;
        const result = await ticketService.deleteTicket(parseInt(id), req.user.id_empresa);
        res.json(result);
    }
    catch (error) {
        res.status(400).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
