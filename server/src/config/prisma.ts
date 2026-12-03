import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

// Cache singleton across hot-reloads in dev and warm serverless invocations in production
globalForPrisma.prisma = prisma;

/** Probes live PostgreSQL/Neon connectivity for health and root status endpoints. */
export async function checkDatabaseStatus(): Promise<'connected' | 'unreachable'> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return 'connected';
  } catch {
    return 'unreachable';
  }
}

