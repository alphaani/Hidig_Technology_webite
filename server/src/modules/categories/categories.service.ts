import { recordActivity } from '../../services/activityLogService.js';
import { categoriesRepository } from './categories.repository.js';
import type { CategoryType } from './categories.validator.js';

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const categoriesService = {
  list(type: CategoryType) {
    return categoriesRepository.list(type);
  },

  async create(
    type: CategoryType,
    input: { name: string; slug?: string; description?: string; sortOrder?: number },
    actorId: string,
  ) {
    const slug = input.slug ? toSlug(input.slug) : toSlug(input.name);
    const created = await categoriesRepository.create(type, { ...input, slug });
    await recordActivity({
      actorId,
      action: 'CREATE',
      entityType: `Category:${type}`,
      entityId: created.id,
      summary: `Created ${type} category "${created.name}"`,
    });
    return created;
  },

  async update(
    type: CategoryType,
    id: string,
    input: { name?: string; slug?: string; description?: string; sortOrder?: number },
    actorId: string,
  ) {
    const slug = input.slug ? toSlug(input.slug) : undefined;
    const updated = await categoriesRepository.update(type, id, { ...input, ...(slug ? { slug } : {}) });
    await recordActivity({
      actorId,
      action: 'UPDATE',
      entityType: `Category:${type}`,
      entityId: id,
      summary: `Updated ${type} category "${updated.name}"`,
    });
    return updated;
  },

  async remove(type: CategoryType, id: string, actorId: string) {
    await categoriesRepository.remove(type, id);
    await recordActivity({
      actorId,
      action: 'DELETE',
      entityType: `Category:${type}`,
      entityId: id,
      summary: `Deleted ${type} category`,
    });
  },
};

