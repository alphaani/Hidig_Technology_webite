import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type RequestHandler } from 'express';
import * as helmetNamespace from 'helmet';
import type { HelmetOptions } from 'helmet';
import { env } from './config/env.js';
import { checkDatabaseStatus } from './config/prisma.js';
import { csrfOriginGuard } from './middleware/csrfOriginGuard.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { generalApiLimiter } from './middleware/rateLimiters.js';
import { requestLogger } from './middleware/requestLogger.js';
import { uploadRoot } from './middleware/upload.js';
import { v1Router } from './routes/v1.routes.js';
import { Errors } from './utils/AppError.js';
import { resolveCallableDefault } from './utils/resolveCallableDefault.js';

type HelmetMiddlewareFactory = (options?: Readonly<HelmetOptions>) => RequestHandler;
const helmet = resolveCallableDefault<HelmetMiddlewareFactory>(helmetNamespace);

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  // Security Headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  );

  // CORS Configuration
  const allowedOrigins = env.CLIENT_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(Errors.forbidden('Origin not allowed by CORS'));
      },
      credentials: true,
    }),
  );

  app.use(compression());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());
  app.use(requestLogger);

  // Static uploaded media assets
  app.use('/uploads', express.static(uploadRoot));

  // Root API status endpoint (also reports live Neon/PostgreSQL connectivity)
  app.get('/', async (_req, res) => {
    const database = await checkDatabaseStatus();

    res.status(200).json({
      success: true,
      data: {
        service: 'hidig-technologies-api',
        version: 'v1',
        database,
        health: '/api/v1/health',
      },
    });
  });

  // Rate-limited & CSRF-guarded API v1 routes
  app.use('/api/v1', generalApiLimiter, csrfOriginGuard, v1Router);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
