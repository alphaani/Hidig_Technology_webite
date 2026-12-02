import { Prisma, PublishStatus } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { projectsRepository } from './projects.repository.js';

export const projectsService = {
  async list(
    query: PaginationQuery & {
      categorySlug?: string;
      status?: PublishStatus;
      featured?: boolean;
    },
    publicOnly: boolean,
  ) {
    const where: Prisma.ProjectWhereInput = {
      ...(publicOnly
        ? { status: PublishStatus.PUBLISHED }
        : query.status
          ? { status: query.status }
          : {}),
      ...(query.categorySlug ? { category: { slug: query.categorySlug } } : {}),
      ...(query.featured !== undefined ? { featured: query.featured } : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search, mode: 'insensitive' } },
              { shortDescription: { contains: query.search, mode: 'insensitive' } },
              { industry: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder,
      ['createdAt', 'projectDate', 'title', 'featured'],
      'createdAt',
    );

    const [items, total] = await projectsRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async getBySlug(slug: string, publicOnly: boolean) {
    const project = await projectsRepository.findBySlug(slug);
    if (!project || (publicOnly && project.status !== PublishStatus.PUBLISHED)) {
      throw Errors.notFound('Project');
    }
    return project;
  },

  async create(input: Prisma.ProjectUncheckedCreateInput, actorId: string) {
    const created = await projectsRepository.create(input);
    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'Project',
      entityId: created.id,
      summary: `Created project "${created.title}" (${created.status})`,
    });
    return created;
  },

  async update(id: string, input: Prisma.ProjectUncheckedUpdateInput, actorId: string) {
    const existing = await projectsRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('Project');
    }
    const updated = await projectsRepository.update(id, input);
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'Project',
      entityId: id,
      summary: `Updated project "${updated.title}" (${updated.status})`,
    });
    return updated;
  },

  async remove(id: string, actorId: string) {
    const existing = await projectsRepository.findById(id);
    if (!existing) {
      throw Errors.notFound('Project');
    }
    await projectsRepository.remove(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'Project',
      entityId: id,
      summary: `Deleted project "${existing.title}"`,
    });
  },
};

