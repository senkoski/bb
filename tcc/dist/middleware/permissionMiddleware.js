"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAdmin = exports.isOwnerOrAdmin = exports.canGenerateReports = exports.canManageFiscal = exports.canManageEstoque = exports.canManagePatrimonio = exports.canManageCompanies = exports.canManageUsers = exports.requirePermission = void 0;
exports.requireRole = requireRole;
exports.preventSelfRoleChange = preventSelfRoleChange;
const database_1 = __importDefault(require("../config/database"));
const responseFormatter_1 = require("../utils/responseFormatter");
// Funções de permissão baseadas em propriedades
const requirePermission = (permission) => {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
            }
            // Buscar permissões do usuário
            const usuario = await database_1.default.usuario.findUnique({
                where: { id_usuario: req.user.id_usuario },
                include: {
                    permissao: true,
                },
            });
            if (!usuario || !usuario.permissao) {
                return res.status(403).json((0, responseFormatter_1.errorResponse)('Permissões não encontradas'));
            }
            // Verificar permissão específica
            const hasPermission = usuario.permissao[permission];
            if (!hasPermission) {
                return res.status(403).json({
                    error: `Permissão "${permission}" necessária`
                });
            }
            next();
        }
        catch (error) {
            console.error('Erro ao verificar permissão:', error);
            res.status(500).json((0, responseFormatter_1.errorResponse)('Erro interno do servidor'));
        }
    };
};
exports.requirePermission = requirePermission;
// Funções baseadas em nível de acesso (roles)
function requireRole(...roles) {
    return async (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
            }
            const user = await database_1.default.usuario.findUnique({
                where: { id_usuario: req.user.id_usuario },
                include: { permissao: true },
            });
            if (!user) {
                return res.status(404).json((0, responseFormatter_1.errorResponse)('Usuário não encontrado'));
            }
            const roleMap = {
                1: 'admin',
                2: 'manager',
                3: 'user',
            };
            const userRole = roleMap[user.permissao.nivel_acesso];
            if (!roles.includes(userRole)) {
                return res.status(403).json((0, responseFormatter_1.errorResponse)('Você não tem permissão para acessar este recurso'));
            }
            next();
        }
        catch (error) {
            return res.status(500).json((0, responseFormatter_1.errorResponse)('Erro ao verificar permissões'));
        }
    };
}
async function preventSelfRoleChange(req, res, next) {
    const { id } = req.params;
    const { id_cargo, id_permissao } = req.body;
    if (!req.user) {
        return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
    }
    if (req.user.id_usuario === parseInt(id) &&
        (id_cargo !== undefined || id_permissao !== undefined)) {
        return res.status(403).json((0, responseFormatter_1.errorResponse)('Você não pode alterar seu próprio cargo ou permissão'));
    }
    next();
}
// Middlewares pré-definidos para permissões específicas
exports.canManageUsers = (0, exports.requirePermission)('pode_gerenciar_usuarios');
exports.canManageCompanies = (0, exports.requirePermission)('pode_gerenciar_empresas');
exports.canManagePatrimonio = (0, exports.requirePermission)('pode_gerenciar_patrimonio');
exports.canManageEstoque = (0, exports.requirePermission)('pode_gerenciar_estoque');
exports.canManageFiscal = (0, exports.requirePermission)('pode_gerenciar_fiscal');
exports.canGenerateReports = (0, exports.requirePermission)('pode_gerar_relatorios');
// Middlewares para verificações específicas
const isOwnerOrAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
    }
    const { id } = req.params;
    // Se é admin (nivel_acesso 1) ou é o próprio usuário
    if (req.user.id_permissao === 1 ||
        req.user.id_usuario === parseInt(id)) {
        return next();
    }
    res.status(403).json((0, responseFormatter_1.errorResponse)('Acesso negado. Apenas administradores ou o próprio usuário'));
};
exports.isOwnerOrAdmin = isOwnerOrAdmin;
const requireAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
    }
    if (req.user.id_permissao !== 1) {
        return res.status(403).json((0, responseFormatter_1.errorResponse)('Acesso restrito a administradores'));
    }
    next();
};
exports.requireAdmin = requireAdmin;
