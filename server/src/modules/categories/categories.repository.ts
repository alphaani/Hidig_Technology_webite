import { prisma } from '../../config/prisma.js';
import type { CategoryType } from './categories.validator.js';

export const categoriesRepository = {
  list(type: CategoryType) {
    switch (type) {
      case 'service':
        return prisma.serviceCategory.findMany({ orderBy: { sortOrder: 'asc' } });
      case 'project':
        return prisma.projectCategory.findMany({ orderBy: { name: 'asc' } });
      case 'blog':
        return prisma.blogCategory.findMany({ orderBy: { name: 'asc' } });
      case 'tag':
        return prisma.tag.findMany({ orderBy: { name: 'asc' } });
    }
  },

  create(
    type: CategoryType,
    data: { name: string; slug: string; description?: string; sortOrder?: number },
  ) {
    switch (type) {
      case 'service':
        return prisma.serviceCategory.create({
          data: {
            name: data.name,
            slug: data.slug,
            description: data.description,
            sortOrder: data.sortOrder ?? 0,
          },
        });
      case 'project':
        return prisma.projectCategory.create({
          data: { name: data.name, slug: data.slug, description: data.description },
        });
      case 'blog':
        return prisma.blogCategory.create({
          data: { name: data.name, slug: data.slug, description: data.description },
        });
      case 'tag':
        return prisma.tag.create({
          data: { name: data.name, slug: data.slug },
        });
    }
  },

  update(
    type: CategoryType,
    id: string,
    data: { name?: string; slug?: string; description?: string; sortOrder?: number },
  ) {
    switch (type) {
      case 'service':
        return prisma.serviceCategory.update({ where: { id }, data });
      case 'project':
        return prisma.projectCategory.update({
          where: { id },
          data: { name: data.name, slug: data.slug, description: data.description },
        });
      case 'blog':
        return prisma.blogCategory.update({
          where: { id },
          data: { name: data.name, slug: data.slug, description: data.description },
        });
      case 'tag':
        return prisma.tag.update({
          where: { id },
          data: { name: data.name, slug: data.slug },
        });
    }
  },

  remove(type: CategoryType, id: string) {
    switch (type) {
      case 'service':
        return prisma.serviceCategory.delete({ where: { id } });
      case 'project':
        return prisma.projectCategory.delete({ where: { id } });
      case 'blog':
        return prisma.blogCategory.delete({ where: { id } });
      case 'tag':
        return prisma.tag.delete({ where: { id } });
    }
  },
};

