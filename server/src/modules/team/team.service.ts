import { Prisma } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { teamRepository } from './team.repository.js';

export const teamService = {
  async list(query: PaginationQuery & { isPublished?: boolean }, publicOnly: boolean) {
    const where: Prisma.TeamMemberWhereInput = {
      ...(publicOnly
        ? { isPublished: true }
        : query.isPublished !== undefined
          ? { isPublished: query.isPublished }
          : {}),
      ...(query.search
        ? {
            OR: [
              { fullName: { contains: query.search, mode: 'insensitive' } },
              { roleTitle: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder === 'desc' && !query.sortBy ? 'asc' : query.sortOrder,
      ['sortOrder', 'fullName', 'createdAt'],
      'sortOrder',
    );

    const [items, total] = await teamRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async create(input: Prisma.TeamMemberCreateInput, actorId: string) {
    const created = await teamRepository.create(input);
    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'TeamMember',
      entityId: created.id,
      summary: `Added team member "${created.fullName}"`,
    });
    return created;
  },

  async update(id: string, input: Prisma.TeamMemberUpdateInput, actorId: string) {
    const existing = await teamRepository.findById(id);
    if (!existing) throw Errors.notFound('Team member');
    const updated = await teamRepository.update(id, input);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'TeamMember',
      entityId: id,
      summary: `Updated team member "${updated.fullName}"`,
    });
    return updated;
  },

  async remove(id: string, actorId: string) {
    const existing = await teamRepository.findById(id);
    if (!existing) throw Errors.notFound('Team member');
    await teamRepository.remove(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'TeamMember',
      entityId: id,
      summary: `Removed team member "${existing.fullName}"`,
    });
  },
};

