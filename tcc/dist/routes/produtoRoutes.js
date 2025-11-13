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
const express_1 = require("express");
const produtoController = __importStar(require("../controllers/produtoController"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const permissionMiddleware_1 = require("../middleware/permissionMiddleware");
const auditMiddleware_1 = require("../middleware/auditMiddleware");
const router = (0, express_1.Router)();
router.get('/', authMiddleware_1.authenticateToken, produtoController.getAll);
router.get('/alertas', authMiddleware_1.authenticateToken, produtoController.getAlertas);
router.get('/categoria/:id', authMiddleware_1.authenticateToken, produtoController.getByCategoria);
router.get('/:id', authMiddleware_1.authenticateToken, produtoController.getById);
router.post('/', authMiddleware_1.authenticateToken, (0, permissionMiddleware_1.requireRole)('admin', 'manager'), (0, auditMiddleware_1.auditLog)('produtos', 'create'), produtoController.create);
router.put('/:id', authMiddleware_1.authenticateToken, (0, permissionMiddleware_1.requireRole)('admin', 'manager'), (0, auditMiddleware_1.auditLog)('produtos', 'update'), produtoController.update);
router.delete('/:id', authMiddleware_1.authenticateToken, (0, permissionMiddleware_1.requireRole)('admin'), (0, auditMiddleware_1.auditLog)('produtos', 'delete'), produtoController.remove);
exports.default = router;
