import { BlogStatus, Prisma } from '@prisma/client';
import { recordActivity } from '../../services/activityLogService.js';
import { Errors } from '../../utils/AppError.js';
import { buildPaginationMeta, buildSafeOrderBy, type PaginationQuery } from '../../utils/queryParams.js';
import { blogRepository } from './blog.repository.js';

export const blogService = {
  async list(
    query: PaginationQuery & { categorySlug?: string; status?: BlogStatus; featured?: boolean },
    publicOnly: boolean,
  ) {
    const where: Prisma.BlogPostWhereInput = {
      ...(publicOnly
        ? {
            status: BlogStatus.PUBLISHED,
            OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
          }
        : query.status
          ? { status: query.status }
          : {}),
      ...(query.categorySlug ? { category: { slug: query.categorySlug } } : {}),
      ...(query.featured !== undefined ? { featured: query.featured } : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search, mode: 'insensitive' } },
              { excerpt: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const orderBy = buildSafeOrderBy(
      query.sortBy,
      query.sortOrder,
      ['publishedAt', 'createdAt', 'title', 'featured'],
      'createdAt',
    );

    const [items, total] = await blogRepository.findMany({
      where,
      orderBy,
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    });

    return { items, meta: buildPaginationMeta(query.page, query.limit, total) };
  },

  async getBySlug(slug: string, publicOnly: boolean) {
    const post = await blogRepository.findBySlug(slug);
    if (!post || (publicOnly && post.status !== BlogStatus.PUBLISHED)) {
      throw Errors.notFound('Blog post');
    }
    return post;
  },

  async create(
    input: {
      title: string;
      slug: string;
      excerpt: string;
      content: Record<string, unknown>;
      coverImageUrl?: string;
      readingMinutes: number;
      featured: boolean;
      isSampleContent: boolean;
      status: BlogStatus;
      publishedAt?: Date;
      scheduledFor?: Date;
      seoTitle?: string;
      seoDescription?: string;
      categoryId: string;
      tagIds?: string[];
    },
    actorId: string,
  ) {
    const { tagIds, content, ...rest } = input;
    const publishedAt =
      rest.status === BlogStatus.PUBLISHED && !rest.publishedAt ? new Date() : rest.publishedAt;

    const created = await blogRepository.create(
      {
        ...rest,
        content: content as Prisma.InputJsonValue,
        publishedAt,
        authorId: actorId,
      },
      tagIds,
    );

    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: 'BlogPost',
      entityId: created.id,
      summary: `Created blog post "${created.title}" (${created.status})`,
    });

    return created;
  },

  async update(
    id: string,
    input: Partial<{
      title: string;
      slug: string;
      excerpt: string;
      content: Record<string, unknown>;
      coverImageUrl?: string;
      readingMinutes: number;
      featured: boolean;
      isSampleContent: boolean;
      status: BlogStatus;
      publishedAt?: Date;
      scheduledFor?: Date;
      seoTitle?: string;
      seoDescription?: string;
      categoryId: string;
      tagIds?: string[];
    }>,
    actorId: string,
  ) {
    const existing = await blogRepository.findById(id);
    if (!existing) throw Errors.notFound('Blog post');

    const { tagIds, content, ...rest } = input;
    const publishedAt =
      rest.status === BlogStatus.PUBLISHED && !existing.publishedAt && !rest.publishedAt
        ? new Date()
        : rest.publishedAt;

    const updated = await blogRepository.update(
      id,
      {
        ...rest,
        ...(content !== undefined ? { content: content as Prisma.InputJsonValue } : {}),
        ...(publishedAt !== undefined ? { publishedAt } : {}),
      },
      tagIds,
    );

    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: 'BlogPost',
      entityId: id,
      summary: `Updated blog post "${updated.title}"`,
    });

    return updated;
  },

  async remove(id: string, actorId: string) {
    const existing = await blogRepository.findById(id);
    if (!existing) throw Errors.notFound('Blog post');
    await blogRepository.remove(id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: 'BlogPost',
      entityId: id,
      summary: `Deleted blog post "${existing.title}"`,
    });
  },
};

