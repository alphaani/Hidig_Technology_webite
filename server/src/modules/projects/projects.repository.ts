import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const projectsRepository = {
  findMany(params: {
    where: Prisma.ProjectWhereInput;
    orderBy: Prisma.ProjectOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.project.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
        include: { category: true },
      }),
      prisma.project.count({ where: params.where }),
    ]);
  },

  findBySlug(slug: string) {
    return prisma.project.findUnique({ where: { slug }, include: { category: true } });
  },

  findById(id: string) {
    return prisma.project.findUnique({ where: { id }, include: { category: true } });
  },

  create(data: Prisma.ProjectUncheckedCreateInput) {
    return prisma.project.create({ data, include: { category: true } });
  },

  update(id: string, data: Prisma.ProjectUncheckedUpdateInput) {
    return prisma.project.update({ where: { id }, data, include: { category: true } });
  },

  remove(id: string) {
    return prisma.project.delete({ where: { id } });
  },
};

