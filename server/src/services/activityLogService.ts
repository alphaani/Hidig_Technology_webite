import { prisma } from '../config/prisma.js';

export async function recordActivity(params: {
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary: string;
}) {
  try {
    await prisma.activityLog.create({
      data: {
        actorId: params.actorId ?? null,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId ?? null,
        summary: params.summary,
      },
    });
  } catch (err) {
    console.error('[ActivityLog] Failed to record entry:', err);
  }
}

