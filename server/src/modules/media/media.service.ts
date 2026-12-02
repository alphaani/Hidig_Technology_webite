import { Prisma } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { mediaStorageService } from '../../services/mediaStorageService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { mediaRepository } from './media.repository.js';

export const mediaService = {
  getStorageStatus() {
    return mediaStorageService.getStatus();
  },

  async list(query: PaginationQuery & { folder?: string }) {
    const where: Prisma.MediaWhereInput = {
      ...(query.folder ? { folder: query.folder } : {}),
      ...(query.search
        ? {
            OR: [
              { originalName: { contains: query.search, mode: 'insensitive' } },
              { altText: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder,
      ['createdAt', 'originalName', 'sizeBytes'],
      'createdAt',
    );

    const [items, total] = await mediaRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async createFromUpload(
    file: Express.Multer.File | undefined,
    meta: { altText?: string; folder?: string },
    actorId: string,
  ) {
    if (!file) {
      throw Errors.badRequest('File upload is required');
    }

    const stored = await mediaStorageService.upload(file, meta.folder);

    const created = await mediaRepository.create({
      filename: stored.filename,
      originalName: file.originalname,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      url: stored.url,
      storageProvider: stored.storageProvider,
      storageKey: stored.storageKey,
      altText: meta.altText || null,
      folder: meta.folder || 'general',
    });

    await recordActivity({
      actorId,
      action: 'UPLOAD',
      entityType: 'Media',
      entityId: created.id,
      summary: `Uploaded "${created.originalName}" to ${stored.storageProvider}`,
    });

    return created;
  },

  async remove(id: string, actorId: string) {
    const existing = await mediaRepository.findById(id);
    if (!existing) throw Errors.notFound('Media file');

    await mediaRepository.remove(id);

    await mediaStorageService.delete({
      storageProvider: existing.storageProvider,
      storageKey: existing.storageKey,
      filename: existing.filename,
    });

    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'Media',
      entityId: id,
      summary: `Deleted media "${existing.originalName}"`,
    });
  },
};
