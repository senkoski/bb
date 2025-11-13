"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const environment_1 = require("./config/environment");
const routes_1 = __importDefault(require("./routes"));
const errorHandler_1 = require("./middleware/errorHandler");
const rateLimiter_1 = require("./middleware/rateLimiter");
const app = (0, express_1.default)();
// Middlewares de segurança
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({ origin: environment_1.config.corsOrigin }));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Rate limiting
app.use('/api', rateLimiter_1.limiter);
// Rotas
app.use('/api', routes_1.default);
// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Error handler (deve ser o último middleware)
app.use(errorHandler_1.errorHandler);
// Iniciar servidor
app.listen(environment_1.config.port, () => {
    console.log('🚀 WorkBox Backend iniciado!');
    console.log(`📡 Servidor rodando em http://localhost:${environment_1.config.port}`);
    console.log(`🌍 Ambiente: ${environment_1.config.nodeEnv}`);
    console.log(`🔐 CORS habilitado para: ${environment_1.config.corsOrigin}`);
});
exports.default = app;
