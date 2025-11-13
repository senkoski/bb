"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsuarios = getAllUsuarios;
exports.getUsuarioById = getUsuarioById;
exports.createUsuario = createUsuario;
exports.updateUsuario = updateUsuario;
exports.deleteUsuario = deleteUsuario;
const bcrypt_1 = __importDefault(require("bcrypt"));
const database_1 = __importDefault(require("../config/database"));
const environment_1 = require("../config/environment");
async function getAllUsuarios(companyId) {
    const usuarios = await database_1.default.usuario.findMany({
        where: { id_empresa: companyId },
        include: {
            permissao: true,
            cargo: {
                include: {
                    departamentoRel: true,
                },
            },
        },
        orderBy: { nome: 'asc' },
    });
    return {
        success: true,
        data: usuarios.map((u) => ({
            id: u.id_usuario,
            nome: u.nome,
            email: u.email,
            telefone: u.telefone,
            status_ativo: u.status_ativo,
            cargo: u.cargo
                ? {
                    id: u.cargo.id_cargo,
                    nome: u.cargo.nome_cargo,
                    departamento: u.cargo.departamentoRel?.nome_departamento,
                }
                : null,
            permissao: {
                id: u.permissao.id_permissao,
                nome: u.permissao.nome_permissao,
                nivel: u.permissao.nivel_acesso,
            },
            ultimo_login: u.ultimo_login,
            data_criacao: u.data_criacao,
        })),
    };
}
async function getUsuarioById(id, companyId) {
    const usuario = await database_1.default.usuario.findFirst({
        where: {
            id_usuario: id,
            id_empresa: companyId,
        },
        include: {
            permissao: true,
            cargo: {
                include: {
                    departamentoRel: true,
                },
            },
        },
    });
    if (!usuario) {
        throw new Error('Usuário não encontrado');
    }
    return {
        success: true,
        data: {
            id: usuario.id_usuario,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
            status_ativo: usuario.status_ativo,
            id_cargo: usuario.id_cargo,
            id_permissao: usuario.id_permissao,
            cargo: usuario.cargo
                ? {
                    id: usuario.cargo.id_cargo,
                    nome: usuario.cargo.nome_cargo,
                    departamento: usuario.cargo.departamentoRel?.nome_departamento,
                }
                : null,
            permissao: {
                id: usuario.permissao.id_permissao,
                nome: usuario.permissao.nome_permissao,
                nivel: usuario.permissao.nivel_acesso,
            },
            ultimo_login: usuario.ultimo_login,
            data_criacao: usuario.data_criacao,
        },
    };
}
async function createUsuario(data, companyId) {
    // Verificar se email já existe
    const existingUser = await database_1.default.usuario.findUnique({
        where: { email: data.email },
    });
    if (existingUser) {
        throw new Error('Email já cadastrado');
    }
    // Hash da senha
    const hashedPassword = await bcrypt_1.default.hash(data.senha_usuario, environment_1.config.bcryptRounds);
    const usuario = await database_1.default.usuario.create({
        data: {
            ...data,
            id_empresa: companyId,
            senha_usuario: hashedPassword,
        },
        include: {
            permissao: true,
            cargo: true,
        },
    });
    return {
        success: true,
        data: {
            id: usuario.id_usuario,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
            status_ativo: usuario.status_ativo,
            cargo: usuario.cargo?.nome_cargo,
            permissao: usuario.permissao.nome_permissao,
        },
    };
}
async function updateUsuario(id, data, companyId) {
    // Verificar se usuário existe e pertence à empresa
    const existing = await database_1.default.usuario.findFirst({
        where: {
            id_usuario: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Usuário não encontrado');
    }
    // Se está mudando email, verificar se não está em uso
    if (data.email && data.email !== existing.email) {
        const emailInUse = await database_1.default.usuario.findUnique({
            where: { email: data.email },
        });
        if (emailInUse) {
            throw new Error('Email já cadastrado');
        }
    }
    // Se está mudando senha, fazer hash
    if (data.senha_usuario) {
        data.senha_usuario = await bcrypt_1.default.hash(data.senha_usuario, environment_1.config.bcryptRounds);
    }
    const usuario = await database_1.default.usuario.update({
        where: { id_usuario: id },
        data,
        include: {
            permissao: true,
            cargo: true,
        },
    });
    return {
        success: true,
        data: {
            id: usuario.id_usuario,
            nome: usuario.nome,
            email: usuario.email,
            telefone: usuario.telefone,
            status_ativo: usuario.status_ativo,
            cargo: usuario.cargo?.nome_cargo,
            permissao: usuario.permissao.nome_permissao,
        },
    };
}
async function deleteUsuario(id, companyId) {
    // Verificar se usuário existe e pertence à empresa
    const existing = await database_1.default.usuario.findFirst({
        where: {
            id_usuario: id,
            id_empresa: companyId,
        },
    });
    if (!existing) {
        throw new Error('Usuário não encontrado');
    }
    await database_1.default.usuario.delete({
        where: { id_usuario: id },
    });
    return {
        success: true,
        message: 'Usuário deletado com sucesso',
    };
}
