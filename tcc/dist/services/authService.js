"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.refreshAccessToken = refreshAccessToken;
exports.getMe = getMe;
const bcrypt_1 = __importDefault(require("bcrypt"));
const database_1 = __importDefault(require("../config/database"));
const tokenService_1 = require("./tokenService");
function getRoleFromPermission(nivel) {
    const roles = { 1: 'admin', 2: 'manager', 3: 'user' };
    return roles[nivel] || 'user';
}
async function login(identifier, senha) {
    // Aceitar email OU id_usuario
    const user = await database_1.default.usuario.findFirst({
        where: {
            OR: [
                { email: identifier },
                { id_usuario: isNaN(Number(identifier)) ? undefined : Number(identifier) },
            ],
            status_ativo: true,
        },
        include: {
            empresa: true,
            permissao: true,
            cargo: true,
        },
    });
    if (!user) {
        throw new Error('Usuário não encontrado ou inativo');
    }
    const senhaValida = await bcrypt_1.default.compare(senha, user.senha_usuario);
    if (!senhaValida) {
        throw new Error('Senha inválida');
    }
    // Registrar último login
    await database_1.default.usuario.update({
        where: { id_usuario: user.id_usuario },
        data: { ultimo_login: new Date() },
    });
    // Gerar tokens
    const accessToken = (0, tokenService_1.generateAccessToken)({
        id_usuario: user.id_usuario,
        id_empresa: user.id_empresa,
        id_permissao: user.id_permissao,
        email: user.email,
        role: getRoleFromPermission(user.permissao.nivel_acesso),
    });
    const refreshToken = (0, tokenService_1.generateRefreshToken)({
        id_usuario: user.id_usuario,
    });
    return {
        success: true,
        data: {
            user: {
                id: user.id_usuario,
                nome: user.nome,
                email: user.email,
                empresa: user.empresa.nome_empresa,
                role: getRoleFromPermission(user.permissao.nivel_acesso),
                permissoes: user.permissao,
            },
            accessToken,
            refreshToken,
        },
    };
}
async function refreshAccessToken(refreshToken) {
    const { verifyRefreshToken } = require('./tokenService');
    const decoded = verifyRefreshToken(refreshToken);
    const user = await database_1.default.usuario.findUnique({
        where: { id_usuario: decoded.id_usuario },
        include: { permissao: true, empresa: true },
    });
    if (!user || !user.status_ativo) {
        throw new Error('Usuário não encontrado ou inativo');
    }
    const newAccessToken = (0, tokenService_1.generateAccessToken)({
        id_usuario: user.id_usuario,
        id_empresa: user.id_empresa,
        id_permissao: user.id_permissao,
        email: user.email,
        role: getRoleFromPermission(user.permissao.nivel_acesso),
    });
    return {
        success: true,
        data: {
            accessToken: newAccessToken,
        },
    };
}
async function getMe(userId) {
    const user = await database_1.default.usuario.findUnique({
        where: { id_usuario: userId },
        include: {
            empresa: true,
            permissao: true,
            cargo: {
                include: {
                    departamentoRel: true,
                },
            },
        },
    });
    if (!user) {
        throw new Error('Usuário não encontrado');
    }
    return {
        success: true,
        data: {
            id: user.id_usuario,
            nome: user.nome,
            email: user.email,
            telefone: user.telefone,
            empresa: {
                id: user.empresa.id_empresa,
                nome: user.empresa.nome_empresa,
                cnpj: user.empresa.cnpj,
            },
            cargo: user.cargo
                ? {
                    id: user.cargo.id_cargo,
                    nome: user.cargo.nome_cargo,
                    departamento: user.cargo.departamentoRel?.nome_departamento,
                }
                : null,
            permissao: {
                id: user.permissao.id_permissao,
                nome: user.permissao.nome_permissao,
                nivel: user.permissao.nivel_acesso,
                role: getRoleFromPermission(user.permissao.nivel_acesso),
            },
            ultimo_login: user.ultimo_login,
        },
    };
}
