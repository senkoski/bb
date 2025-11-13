"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auditLog = auditLog;
const database_1 = __importDefault(require("../config/database"));
function auditLog(modulo, acao) {
    return async (req, res, next) => {
        const originalJson = res.json.bind(res);
        res.json = (body) => {
            // Log apenas em operações bem-sucedidas
            if (body.success !== false && req.user) {
                database_1.default.logAuditoria
                    .create({
                    data: {
                        id_empresa: req.user.id_empresa,
                        id_usuario: req.user.id_usuario,
                        modulo,
                        acao,
                        descricao: `${acao} em ${modulo}`,
                        ip_address: req.ip || req.socket.remoteAddress || 'unknown',
                        user_agent: req.get('user-agent') || 'unknown',
                        dados_novos: body.data || {},
                    },
                })
                    .catch((error) => {
                    console.error('Erro ao registrar log de auditoria:', error);
                });
            }
            return originalJson(body);
        };
        next();
    };
}
