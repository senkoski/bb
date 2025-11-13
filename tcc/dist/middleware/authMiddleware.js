"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.companyFilter = exports.requireAuth = exports.authenticateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const authenticateToken = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) {
        return res.status(401).json({ error: 'Token de acesso requerido' });
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        req.user = {
            id_usuario: decoded.id_usuario,
            id_empresa: decoded.id_empresa,
            id_permissao: decoded.id_permissao,
            email: decoded.email,
            role: decoded.role
        };
        next();
    }
    catch (error) {
        res.status(401).json({ error: 'Token inválido' });
    }
};
exports.authenticateToken = authenticateToken;
const requireAuth = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ error: 'Acesso não autorizado' });
    }
    next();
};
exports.requireAuth = requireAuth;
const companyFilter = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ error: 'Acesso não autorizado' });
    }
    req.companyFilter = {
        id_empresa: req.user.id_empresa
    };
    next();
};
exports.companyFilter = companyFilter;
