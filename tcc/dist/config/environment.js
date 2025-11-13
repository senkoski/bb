"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.config = {
    port: process.env.PORT || 3001,
    nodeEnv: process.env.NODE_ENV || 'development',
    jwtSecret: process.env.JWT_SECRET || '',
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || '',
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS || '10'),
    rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
    rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
};
// Validar variáveis críticas
if (!exports.config.jwtSecret || exports.config.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET deve ter no mínimo 32 caracteres');
}
if (!exports.config.jwtRefreshSecret || exports.config.jwtRefreshSecret.length < 32) {
    throw new Error('JWT_REFRESH_SECRET deve ter no mínimo 32 caracteres');
}
