import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/environment';
import routes from './routes';
import { errorHandler } from './middleware/errorHandler';
import { limiter } from './middleware/rateLimiter';

const app = express();

// Middlewares de segurança
app.use(helmet());
// CORS com múltiplas origens (ex.: http://localhost:3000, http://localhost:3002)
const allowedOrigins = new Set(config.corsOrigins);
app.use(
  cors({
    origin: (origin, callback) => {
      // Permitir requisições sem origin (ex.: curl, ferramentas internas)
      if (!origin) return callback(null, true);
      if (allowedOrigins.has(origin)) return callback(null, true);
      return callback(new Error(`Origin ${origin} não permitido pelo CORS`));
    },
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
app.use('/api', limiter);

// Rotas
app.use('/api', routes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handler (deve ser o último middleware)
app.use(errorHandler);

// Iniciar servidor
app.listen(config.port, () => {
  console.log('🚀 WorkBox Backend iniciado!');
  console.log(`📡 Servidor rodando em http://localhost:${config.port}`);
  console.log(`🌍 Ambiente: ${config.nodeEnv}`);
  console.log(`🔐 CORS habilitado para: ${Array.from(allowedOrigins).join(', ')}`);
});

export default app;