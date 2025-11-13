"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAccessToken = generateAccessToken;
exports.generateRefreshToken = generateRefreshToken;
exports.verifyRefreshToken = verifyRefreshToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../config/environment");
function generateAccessToken(payload) {
    return jsonwebtoken_1.default.sign(payload, environment_1.config.jwtSecret, { expiresIn: '8h' });
}
function generateRefreshToken(payload) {
    return jsonwebtoken_1.default.sign(payload, environment_1.config.jwtRefreshSecret, { expiresIn: '7d' });
}
function verifyRefreshToken(token) {
    try {
        return jsonwebtoken_1.default.verify(token, environment_1.config.jwtRefreshSecret);
    }
    catch (error) {
        throw new Error('Refresh token inválido');
    }
}
