import { Prisma, PublishStatus } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { servicesRepository } from './services.repository.js';

export const servicesService = {
  async list(
    query: PaginationQuery & { categorySlug?: string; status?: PublishStatus },
    publicOnly: boolean,
  ) {
    const where: Prisma.ServiceWhereInput = {
      ...(publicOnly
        ? { status: PublishStatus.PUBLISHED }
        : query.status
          ? { status: query.status }
          : {}),
      ...(query.categorySlug ? { category: { slug: query.categorySlug } } : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search, mode: 'insensitive' } },
              { shortDescription: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder === 'desc' && !query.sortBy ? 'asc' : query.sortOrder,
      ['sortOrder', 'title', 'createdAt'],
      'sortOrder',
    );

    const [items, total] = await servicesRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async getBySlug(slug: string, publicOnly: boolean) {
    const service = await servicesRepository.findBySlug(slug);
    if (!service || (publicOnly && service.status !== PublishStatus.PUBLISHED)) {
      throw Errors.notFound('Service');
    }
    return service;
  },

  async create(input: Prisma.ServiceUncheckedCreateInput, actorId: string) {
    const created = await servicesRepository.create(input);
    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'Service',
      entityId: created.id,
      summary: `Created service "${created.title}"`,
    });
    return created;
  },

  async update(id: string, input: Prisma.ServiceUncheckedUpdateInput, actorId: string) {
    const existing = await servicesRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('Service');
    }
    const updated = await servicesRepository.update(id, input);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'Service',
      entityId: id,
      summary: `Updated service "${updated.title}"`,
    });
    return updated;
  },

  async remove(id: string, actorId: string) {
    const existing = await servicesRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('Service');
    }
    await servicesRepository.remove(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'Service',
      entityId: id,
      summary: `Deleted service "${existing.title}"`,
    });
  },
};

