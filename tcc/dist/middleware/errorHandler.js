"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const responseFormatter_1 = require("../utils/responseFormatter");
function errorHandler(err, req, res, next) {
    console.error('❌ Erro:', err);
    // Erro de validação do Prisma
    if (err.code === 'P2002') {
        return res.status(409).json((0, responseFormatter_1.errorResponse)('Registro duplicado'));
    }
    if (err.code === 'P2025') {
        return res.status(404).json((0, responseFormatter_1.errorResponse)('Registro não encontrado'));
    }
    // Erro de validação do Zod
    if (err.name === 'ZodError') {
        return res.status(400).json({
            success: false,
            error: 'Dados inválidos',
            details: err.errors,
        });
    }
    // Erro genérico
    res.status(500).json((0, responseFormatter_1.errorResponse)(err.message || 'Erro interno do servidor'));
}
