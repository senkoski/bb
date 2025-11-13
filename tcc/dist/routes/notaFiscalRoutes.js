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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const notaFiscalController = __importStar(require("../controllers/notaFiscalController"));
const authMiddleware_1 = require("../middleware/authMiddleware");
const permissionMiddleware_1 = require("../middleware/permissionMiddleware");
const auditMiddleware_1 = require("../middleware/auditMiddleware");
const router = (0, express_1.Router)();
const upload = (0, multer_1.default)({ storage: multer_1.default.memoryStorage() });
router.get('/', authMiddleware_1.authenticateToken, notaFiscalController.getAll);
router.get('/:id', authMiddleware_1.authenticateToken, notaFiscalController.getById);
router.get('/:id/xml', authMiddleware_1.authenticateToken, notaFiscalController.downloadXML);
router.post('/upload', authMiddleware_1.authenticateToken, (0, permissionMiddleware_1.requireRole)('admin', 'manager'), upload.single('xml'), (0, auditMiddleware_1.auditLog)('notas_fiscais', 'upload'), notaFiscalController.uploadXML);
router.put('/:id', authMiddleware_1.authenticateToken, (0, permissionMiddleware_1.requireRole)('admin', 'manager'), (0, auditMiddleware_1.auditLog)('notas_fiscais', 'update'), notaFiscalController.update);
router.delete('/:id', authMiddleware_1.authenticateToken, (0, permissionMiddleware_1.requireRole)('admin'), (0, auditMiddleware_1.auditLog)('notas_fiscais', 'delete'), notaFiscalController.remove);
exports.default = router;
