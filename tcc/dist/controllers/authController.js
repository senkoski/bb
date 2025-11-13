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
exports.login = login;
exports.refresh = refresh;
exports.logout = logout;
exports.me = me;
const authService = __importStar(require("../services/authService"));
const responseFormatter_1 = require("../utils/responseFormatter");
async function login(req, res) {
    try {
        const { identifier, senha } = req.body;
        if (!identifier || !senha) {
            return res.status(400).json((0, responseFormatter_1.errorResponse)('Identifier e senha são obrigatórios'));
        }
        const result = await authService.login(identifier, senha);
        res.json(result);
    }
    catch (error) {
        res.status(401).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function refresh(req, res) {
    try {
        const { refreshToken } = req.body;
        if (!refreshToken) {
            return res.status(400).json((0, responseFormatter_1.errorResponse)('Refresh token é obrigatório'));
        }
        const result = await authService.refreshAccessToken(refreshToken);
        res.json(result);
    }
    catch (error) {
        res.status(401).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
async function logout(req, res) {
    res.json({
        success: true,
        message: 'Logout realizado com sucesso',
    });
}
async function me(req, res) {
    try {
        if (!req.user) {
            return res.status(401).json((0, responseFormatter_1.errorResponse)('Não autenticado'));
        }
        const result = await authService.getMe(req.user.id_usuario);
        res.json(result);
    }
    catch (error) {
        res.status(500).json((0, responseFormatter_1.errorResponse)(error.message));
    }
}
