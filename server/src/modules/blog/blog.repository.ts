import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

const blogInclude = {
  category: true,
  author: {
    select: { id: true, fullName: true },
  },
  tags: {
    include: { tag: true },
  },
} satisfies Prisma.BlogPostInclude;

export const blogRepository = {
  findMany(params: {
    where: Prisma.BlogPostWhereInput;
    orderBy: Prisma.BlogPostOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.blogPost.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
        include: blogInclude,
      }),
      prisma.blogPost.count({ where: params.where }),
    ]);
  },

  findBySlug(slug: string) {
    return prisma.blogPost.findUnique({ where: { slug }, include: blogInclude });
  },

  findById(id: string) {
    return prisma.blogPost.findUnique({ where: { id }, include: blogInclude });
  },

  create(data: Prisma.BlogPostUncheckedCreateInput, tagIds?: string[]) {
    return prisma.blogPost.create({
      data: {
        ...data,
        ...(tagIds && tagIds.length > 0
          ? {
              tags: {
                create: tagIds.map((tagId) => ({ tagId })),
              },
            }
          : {}),
      },
      include: blogInclude,
    });
  },

  async update(id: string, data: Prisma.BlogPostUncheckedUpdateInput, tagIds?: string[]) {
    if (tagIds !== undefined) {
      await prisma.blogPostTag.deleteMany({ where: { postId: id } });
    }
    return prisma.blogPost.update({
      where: { id },
      data: {
        ...data,
        ...(tagIds && tagIds.length > 0
          ? {
              tags: {
                create: tagIds.map((tagId) => ({ tagId })),
              },
            }
          : {}),
      },
      include: blogInclude,
    });
  },

  remove(id: string) {
    return prisma.blogPost.delete({ where: { id } });
  },
};

