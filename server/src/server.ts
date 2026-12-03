import type { Express } from 'express';
import { createApp } from './createApp.js';
import { env } from './config/env.js';
import { prisma } from './config/prisma.js';

const app: Express = createApp();

if (!process.env.VERCEL) {
  const server = app.listen(env.PORT, async () => {
    console.info(
      `[HIDIG API] Listening on http://localhost:${env.PORT}/api/v1 (${env.NODE_ENV})`,
    );
    try {
      await prisma.$connect();
      await prisma.$queryRaw`SELECT 1`;
      console.info('[HIDIG DB] Connected to PostgreSQL database successfully.');
    } catch (err) {
      console.error(
        '[HIDIG DB] PostgreSQL connection failed:',
        err instanceof Error ? err.message : err,
      );
    }
  });

  const shutdown = async (signal: string) => {
    console.info(`[HIDIG API] ${signal} received; closing HTTP server and database pool...`);
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

export default app;
