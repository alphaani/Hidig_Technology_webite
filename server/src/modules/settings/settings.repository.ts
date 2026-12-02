import { BlogStatus, InquiryStatus, Prisma, PublishStatus } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export const settingsRepository = {
  getAllSettings(groupName?: string) {
    return prisma.websiteSetting.findMany({
      where: groupName ? { groupName } : undefined,
      orderBy: { key: 'asc' },
    });
  },

  upsertSetting(key: string, value: Prisma.InputJsonValue, groupName: string) {
    return prisma.websiteSetting.upsert({
      where: { key },
      update: { value, groupName },
      create: { key, value, groupName },
    });
  },

  getAllSeo() {
    return prisma.seoMetadata.findMany({ orderBy: { routePath: 'asc' } });
  },

  getSeoByPath(routePath: string) {
    return prisma.seoMetadata.findUnique({ where: { routePath } });
  },

  upsertSeo(data: Prisma.SeoMetadataCreateInput) {
    return prisma.seoMetadata.upsert({
      where: { routePath: data.routePath },
      update: {
        title: data.title,
        description: data.description,
        canonicalUrl: data.canonicalUrl,
        ogImageUrl: data.ogImageUrl,
        noIndex: data.noIndex,
      },
      create: data,
    });
  },

  deleteSeo(id: string) {
    return prisma.seoMetadata.delete({ where: { id } });
  },

  async getDashboardOverview() {
    const [
      totalProjects,
      publishedProjects,
      draftProjects,
      totalInquiries,
      newInquiries,
      totalBlogPosts,
      totalServices,
      recentActivity,
    ] = await prisma.$transaction([
      prisma.project.count(),
      prisma.project.count({ where: { status: PublishStatus.PUBLISHED } }),
      prisma.project.count({ where: { status: PublishStatus.DRAFT } }),
      prisma.contactInquiry.count(),
      prisma.contactInquiry.count({ where: { status: InquiryStatus.NEW } }),
      prisma.blogPost.count({ where: { status: BlogStatus.PUBLISHED } }),
      prisma.service.count({ where: { status: PublishStatus.PUBLISHED } }),
      prisma.activityLog.findMany({
        take: 15,
        orderBy: { createdAt: 'desc' },
        include: { actor: { select: { id: true, fullName: true, email: true } } },
      }),
    ]);

    return {
      counts: {
        totalProjects,
        publishedProjects,
        draftProjects,
        totalInquiries,
        newInquiries,
        publishedBlogPosts: totalBlogPosts,
        publishedServices: totalServices,
      },
      recentActivity,
    };
  },
};

