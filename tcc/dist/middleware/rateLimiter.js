"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.limiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const environment_1 = require("../config/environment");
exports.limiter = (0, express_rate_limit_1.default)({
    windowMs: environment_1.config.rateLimitWindowMs,
    max: environment_1.config.rateLimitMaxRequests,
    message: {
        success: false,
        error: 'Muitas requisições. Tente novamente mais tarde.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});
