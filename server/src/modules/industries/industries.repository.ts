import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const industriesRepository = {
  findMany(params: {
    where: Prisma.IndustryWhereInput;
    orderBy: Prisma.IndustryOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.industry.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
      }),
      prisma.industry.count({ where: params.where }),
    ]);
  },

  findById(id: string) {
    return prisma.industry.findUnique({ where: { id } });
  },

  create(data: Prisma.IndustryCreateInput) {
    return prisma.industry.create({ data });
  },

  update(id: string, data: Prisma.IndustryUpdateInput) {
    return prisma.industry.update({ where: { id }, data });
  },

  remove(id: string) {
    return prisma.industry.delete({ where: { id } });
  },
};

