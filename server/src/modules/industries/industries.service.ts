import { Prisma, PublishStatus } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { industriesRepository } from './industries.repository.js';

export const industriesService = {
  async list(query: PaginationQuery & { status?: PublishStatus }, publicOnly: boolean) {
    const where: Prisma.IndustryWhereInput = {
      ...(publicOnly
        ? { status: PublishStatus.PUBLISHED }
        : query.status
          ? { status: query.status }
          : {}),
      ...(query.search
        ? {
            OR: [
              { name: { contains: query.search, mode: 'insensitive' } },
              { headline: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder === 'desc' && !query.sortBy ? 'asc' : query.sortOrder,
      ['sortOrder', 'name', 'createdAt'],
      'sortOrder',
    );

    const [items, total] = await industriesRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async create(input: Prisma.IndustryCreateInput, actorId: string) {
    const created = await industriesRepository.create(input);
    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'Industry',
      entityId: created.id,
      summary: `Created industry "${created.name}"`,
    });
    return created;
  },

  async update(id: string, input: Prisma.IndustryUpdateInput, actorId: string) {
    const existing = await industriesRepository.findById(id);
    if (!existing) throw Errors.notFound('Industry');
    const updated = await industriesRepository.update(id, input);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'Industry',
      entityId: id,
      summary: `Updated industry "${updated.name}"`,
    });
    return updated;
  },

  async remove(id: string, actorId: string) {
    const existing = await industriesRepository.findById(id);
    if (!existing) throw Errors.notFound('Industry');
    await industriesRepository.remove(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'Industry',
      entityId: id,
      summary: `Deleted industry "${existing.name}"`,
    });
  },
};

