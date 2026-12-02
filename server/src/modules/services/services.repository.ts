import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const servicesRepository = {
  findMany(params: {
    where: Prisma.ServiceWhereInput;
    orderBy: Prisma.ServiceOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.service.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
        include: { category: true },
      }),
      prisma.service.count({ where: params.where }),
    ]);
  },

  findBySlug(slug: string) {
    return prisma.service.findUnique({ where: { slug }, include: { category: true } });
  },

  findById(id: string) {
    return prisma.service.findUnique({ where: { id }, include: { category: true } });
  },

  create(data: Prisma.ServiceUncheckedCreateInput) {
    return prisma.service.create({ data, include: { category: true } });
  },

  update(id: string, data: Prisma.ServiceUncheckedUpdateInput) {
    return prisma.service.update({ where: { id }, data, include: { category: true } });
  },

  remove(id: string) {
    return prisma.service.delete({ where: { id } });
  },
};

