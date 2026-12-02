import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const inquiriesRepository = {
  findMany(params: {
    where: Prisma.ContactInquiryWhereInput;
    orderBy: Prisma.ContactInquiryOrderByWithRelationInput;
    skip: number;
    take: number;
  }) {
    return prisma.$transaction([
      prisma.contactInquiry.findMany({
        where: params.where,
        orderBy: params.orderBy,
        skip: params.skip,
        take: params.take,
      }),
      prisma.contactInquiry.count({ where: params.where }),
    ]);
  },

  findById(id: string) {
    return prisma.contactInquiry.findUnique({ where: { id } });
  },

  create(data: Prisma.ContactInquiryCreateInput) {
    return prisma.contactInquiry.create({ data });
  },

  update(id: string, data: Prisma.ContactInquiryUpdateInput) {
    return prisma.contactInquiry.update({ where: { id }, data });
  },

  remove(id: string) {
    return prisma.contactInquiry.delete({ where: { id } });
  },
};

