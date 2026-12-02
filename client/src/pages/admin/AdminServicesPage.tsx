import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import {
  AdminErrorState,
  AdminFeedbackBanner,
  adminInputClass,
  AdminPageHeader,
  AdminPagination,
  AdminStatusBadge,
  ConfirmDialog,
} from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import {
  adminApi,
  type AdminServiceRecord,
  type PublishStatus,
} from '@/services/adminApi';

interface ServiceFormState {
  id?: string;
  indexCode: string;
  title: string;
  slug: string;
  shortDescription: string;
  intro: string;
  problemSolved: string;
  technologiesText: string;
  whatWeProvideText: string;
  keyFeaturesText: string;
  benefitsText: string;
  iconName: string;
  sortOrder: number;
  status: PublishStatus;
  categoryId: string;
}

const SERVICE_ICONS = [
  'Code2',
  'Globe',
  'Smartphone',
  'Palette',
  'MonitorCheck',
  'Camera',
  'ShieldCheck',
  'Bot',
  'Network',
  'CloudCog',
] as const;

const emptyService = (categoryId = ''): ServiceFormState => ({
  indexCode: '01',
  title: '',
  slug: '',
  shortDescription: '',
  intro: '',
  problemSolved: '',
  technologiesText: '',
  whatWeProvideText: '',
  keyFeaturesText: '',
  benefitsText: '',
  iconName: 'Code2',
  sortOrder: 1,
  status: 'PUBLISHED',
  categoryId,
});

export function AdminServicesPage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [formState, setFormState] = useState<ServiceFormState | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const categoriesQuery = useQuery({
    queryKey: ['admin', 'categories', 'service'],
    queryFn: async () => (await adminApi.listCategories('service')).data,
  });

  const servicesQuery = useQuery({
    queryKey: ['admin', 'services', search, page],
    queryFn: async () => await adminApi.listServices(search, page),
  });

  const saveMutation = useMutation({
    mutationFn: async (form: ServiceFormState) => {
      const payload = {
        indexCode: form.indexCode,
        title: form.title,
        slug:
          form.slug ||
          form.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        shortDescription: form.shortDescription,
        intro: form.intro,
        problemSolved: form.problemSolved,
        whatWeProvide: form.whatWeProvideText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        keyFeatures: form.keyFeaturesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        benefits: form.benefitsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        technologies: form.technologiesText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        iconName: form.iconName,
        sortOrder: Number(form.sortOrder),
        status: form.status,
        categoryId: form.categoryId,
      };
      return form.id
        ? adminApi.updateService(form.id, payload)
        : adminApi.createService(payload);
    },
    onSuccess: () => {
      setFormState(null);
      setFeedback({ tone: 'success', message: 'Service saved successfully.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'services'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'services'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save service.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteService(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Service deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'services'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'services'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete service.',
      });
    },
  });

  const openEdit = (s: AdminServiceRecord) => {
    setFormState({
      id: s.id,
      indexCode: s.indexCode,
      title: s.title,
      slug: s.slug,
      shortDescription: s.shortDescription,
      intro: s.intro,
      problemSolved: s.problemSolved,
      technologiesText: s.technologies.join(', '),
      whatWeProvideText: s.whatWeProvide.join('\n'),
      keyFeaturesText: s.keyFeatures.join('\n'),
      benefitsText: s.benefits.join('\n'),
      iconName: s.iconName,
      sortOrder: s.sortOrder,
      status: s.status,
      categoryId: s.categoryId,
    });
  };

  const categories = categoriesQuery.data ?? [];
  const services = servicesQuery.data?.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="CAPABILITIES CATALOG"
        title="Services"
        description="Manage service offerings, categories, deliverables, and publication state."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setFormState(emptyService(categories[0]?.id ?? ''))}
          >
            New Service
          </Button>
        }
      />

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      {formState && (
        <Surface elevation="elevated" reticles padding="lg" className="mb-8 space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-3">
            <h2 className="text-lg font-medium text-text-primary">
              {formState.id ? 'Edit Service' : 'Create Service'}
            </h2>
            <button
              type="button"
              onClick={() => setFormState(null)}
              className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveMutation.mutate(formState);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-xs text-silver-light">Index Code *</label>
                <input
                  required
                  value={formState.indexCode}
                  onChange={(e) => setFormState({ ...formState, indexCode: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-silver-light">Title *</label>
                <input
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Slug *</label>
                <input
                  required
                  value={formState.slug}
                  onChange={(e) => setFormState({ ...formState, slug: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs text-silver-light">Category *</label>
                <select
                  required
                  value={formState.categoryId}
                  onChange={(e) => setFormState({ ...formState, categoryId: e.target.value })}
                  className={adminInputClass}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-silver-light">Sort Order</label>
                <input
                  type="number"
                  value={formState.sortOrder}
                  onChange={(e) =>
                    setFormState({ ...formState, sortOrder: Number(e.target.value) })
                  }
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Status</label>
                <select
                  value={formState.status}
                  onChange={(e) =>
                    setFormState({ ...formState, status: e.target.value as PublishStatus })
                  }
                  className={adminInputClass}
                >
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="DRAFT">DRAFT</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-silver-light">Short Description *</label>
              <input
                required
                value={formState.shortDescription}
                onChange={(e) => setFormState({ ...formState, shortDescription: e.target.value })}
                className={adminInputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-silver-light">Introduction *</label>
                <textarea
                  required
                  rows={3}
                  value={formState.intro}
                  onChange={(e) => setFormState({ ...formState, intro: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Problem Solved *</label>
                <textarea
                  required
                  rows={3}
                  value={formState.problemSolved}
                  onChange={(e) => setFormState({ ...formState, problemSolved: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-silver-light">
                  What We Provide (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formState.whatWeProvideText}
                  onChange={(e) =>
                    setFormState({ ...formState, whatWeProvideText: e.target.value })
                  }
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  Key Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formState.keyFeaturesText}
                  onChange={(e) =>
                    setFormState({ ...formState, keyFeaturesText: e.target.value })
                  }
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs text-silver-light">
                  Benefits (one per line)
                </label>
                <textarea
                  rows={2}
                  value={formState.benefitsText}
                  onChange={(e) => setFormState({ ...formState, benefitsText: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  Technologies (comma separated)
                </label>
                <input
                  value={formState.technologiesText}
                  onChange={(e) => setFormState({ ...formState, technologiesText: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Icon</label>
                <select
                  value={formState.iconName}
                  onChange={(e) => setFormState({ ...formState, iconName: e.target.value })}
                  className={adminInputClass}
                >
                  {SERVICE_ICONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="secondary" size="sm" onClick={() => setFormState(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={saveMutation.isPending}>
                Save Service
              </Button>
            </div>
          </form>
        </Surface>
      )}

      <div className="mb-5 relative w-full sm:w-80">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search services..."
          className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-secondary pl-9 pr-3 text-sm text-text-primary focus:border-silver-light focus:outline-none"
        />
      </div>

      {servicesQuery.isError && (
        <AdminErrorState
          message={
            servicesQuery.error instanceof Error
              ? servicesQuery.error.message
              : 'Unable to load services.'
          }
        />
      )}

      {servicesQuery.isLoading ? (
        <div className="h-44 animate-pulse rounded-[4px] border border-border-hairline bg-surface/50" />
      ) : (
        <>
          <Surface elevation="base" padding="none" className="overflow-x-auto">
            {services.length === 0 ? (
              <div className="p-8 text-center text-sm text-text-muted">No services found.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                  <tr>
                    <th className="px-4 py-3">Index</th>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {services.map((s) => (
                    <tr key={s.id} className="hover:bg-bg-secondary/50">
                      <td className="px-4 py-3 font-mono text-xs text-silver">{s.indexCode}</td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-text-primary">{s.title}</p>
                        <p className="font-mono text-xs text-text-muted">/{s.slug}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-silver">{s.category?.name ?? '—'}</td>
                      <td className="px-4 py-3">
                        <AdminStatusBadge status={s.status} />
                      </td>
                      <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEdit(s)}
                          className="inline-flex rounded-[4px] p-1.5 text-silver-light hover:bg-surface cursor-pointer"
                          aria-label={`Edit ${s.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteId(s.id)}
                          className="inline-flex rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
                          aria-label={`Delete ${s.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Surface>
          <AdminPagination meta={servicesQuery.data?.meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Service"
        message="Are you sure you want to delete this service entry?"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

