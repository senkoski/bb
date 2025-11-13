import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || '',
  // Suporte a múltiplas origens: separar por vírgula
  corsOrigins: (process.env.CORS_ORIGIN || 'http://localhost:3000')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0),
  bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS || '10'),
  rateLimitWindowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  rateLimitMaxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
};

// Validar variáveis críticas
if (!config.jwtSecret || config.jwtSecret.length < 32) {
  throw new Error('JWT_SECRET deve ter no mínimo 32 caracteres');
}

if (!config.jwtRefreshSecret || config.jwtRefreshSecret.length < 32) {
  throw new Error('JWT_REFRESH_SECRET deve ter no mínimo 32 caracteres');
}