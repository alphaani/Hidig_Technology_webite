import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { recordActivity } from '../../services/activityLogService.js';
import { emailService } from '../../services/emailService.js';
import { mediaStorageService } from '../../services/mediaStorageService.js';
import { Errors } from '../../utils/AppError.js';
import { settingsRepository } from './settings.repository.js';

export const settingsService = {
  getSettings(groupName?: string) {
    return settingsRepository.getAllSettings(groupName);
  },

  async upsertSetting(
    input: { key: string; value: unknown; groupName: string },
    actorId: string,
  ) {
    const updated = await settingsRepository.upsertSetting(
      input.key,
      input.value as Prisma.InputJsonValue,
      input.groupName,
    );
    await recordActivity({
      actorId,
      action: 'UPSERT',
      entityType: 'WebsiteSetting',
      entityId: updated.id,
      summary: `Updated setting "${updated.key}"`,
    });
    return updated;
  },

  getAllSeo() {
    return settingsRepository.getAllSeo();
  },

  async getSeoByRoute(routePath: string) {
    const record = await settingsRepository.getSeoByPath(routePath);
    if (!record) throw Errors.notFound('SEO metadata');
    return record;
  },

  async upsertSeo(
    input: {
      routePath: string;
      title: string;
      description: string;
      canonicalUrl?: string;
      ogImageUrl?: string;
      noIndex: boolean;
    },
    actorId: string,
  ) {
    const updated = await settingsRepository.upsertSeo({
      routePath: input.routePath,
      title: input.title,
      description: input.description,
      canonicalUrl: input.canonicalUrl || null,
      ogImageUrl: input.ogImageUrl || null,
      noIndex: input.noIndex,
    });

    await recordActivity({
      actorId,
      action: 'UPSERT',
      entityType: 'SeoMetadata',
      entityId: updated.id,
      summary: `Updated SEO metadata for "${updated.routePath}"`,
    });

    return updated;
  },

  async deleteSeo(id: string, actorId: string) {
    await settingsRepository.deleteSeo(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'SeoMetadata',
      entityId: id,
      summary: 'Deleted SEO metadata entry',
    });
  },

  getDashboardOverview() {
    return settingsRepository.getDashboardOverview();
  },

  async getIntegrationStatus() {
    let databaseConnected = false;
    try {
      await prisma.$queryRaw`SELECT 1`;
      databaseConnected = true;
    } catch {
      databaseConnected = false;
    }

    return {
      database: {
        connected: databaseConnected,
        engine: 'PostgreSQL 16 (Prisma)',
      },
      email: emailService.getIntegrationStatus(),
      mediaStorage: mediaStorageService.getStatus(),
    };
  },

  async sendTestEmail(toEmail: string | undefined, actorId: string) {
    const status = emailService.getIntegrationStatus();
    if (!status.configured) {
      throw Errors.badRequest(
        'Gmail / SMTP credentials are not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD in .env.',
      );
    }

    try {
      const result = await emailService.sendTestEmail(toEmail || undefined);
      await recordActivity({
        actorId,
        action: 'TEST_EMAIL',
        entityType: 'WebsiteSetting',
        summary: `Verified ${result.provider.toUpperCase()} delivery to ${result.recipient}`,
      });
      return result;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'SMTP verification failed';
      if (msg.includes('535') || msg.toLowerCase().includes('badcredentials') || msg.toLowerCase().includes('invalid login')) {
        throw Errors.badRequest(
          'Gmail rejected the credentials (535-5.7.8 BadCredentials). Generate a new 16-character Google 2FA App Password for GMAIL_USER and update GMAIL_APP_PASSWORD in .env.',
        );
      }
      throw Errors.badRequest(`Email delivery check failed: ${msg}`);
    }
  },
};

