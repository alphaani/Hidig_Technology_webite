import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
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
  type AdminIndustryRecord,
  type PublishStatus,
} from '@/services/adminApi';

interface IndustryForm {
  id?: string;
  indexCode: string;
  name: string;
  slug: string;
  headline: string;
  summary: string;
  challengesText: string;
  servicesText: string;
  sortOrder: number;
  status: PublishStatus;
}

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const emptyIndustry: IndustryForm = {
  indexCode: '01',
  name: '',
  slug: '',
  headline: '',
  summary: '',
  challengesText: '',
  servicesText: '',
  sortOrder: 1,
  status: 'PUBLISHED',
};

export function AdminIndustriesPage() {
  const [page, setPage] = useState(1);
  const [form, setForm] = useState<IndustryForm | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['admin', 'industries', page],
    queryFn: async () => await adminApi.listIndustries('', page),
  });

  const saveMutation = useMutation({
    mutationFn: (state: IndustryForm) => {
      const payload = {
        indexCode: state.indexCode,
        name: state.name,
        slug: state.slug,
        headline: state.headline,
        summary: state.summary,
        challengesSolved: state.challengesText
          .split('\n')
          .map((x) => x.trim())
          .filter(Boolean),
        recommendedServices: state.servicesText
          .split(',')
          .map((x) => x.trim())
          .filter(Boolean),
        sortOrder: Number(state.sortOrder),
        status: state.status,
      };
      return state.id
        ? adminApi.updateIndustry(state.id, payload)
        : adminApi.createIndustry(payload);
    },
    onSuccess: () => {
      setForm(null);
      setFeedback({ tone: 'success', message: 'Industry saved.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'industries'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'industries'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save industry.',
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteIndustry(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Industry deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'industries'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'industries'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete industry.',
      });
    },
  });

  const openEdit = (item: AdminIndustryRecord) => {
    setForm({
      id: item.id,
      indexCode: item.indexCode,
      name: item.name,
      slug: item.slug,
      headline: item.headline,
      summary: item.summary,
      challengesText: item.challengesSolved.join('\n'),
      servicesText: item.recommendedServices.join(', '),
      sortOrder: item.sortOrder,
      status: item.status,
    });
  };

  const items = query.data?.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="SECTORS"
        title="Industries"
        description="Manage industry sectors, challenges solved, and recommended services."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => {
              const nextNum = (query.data?.meta?.total ?? items.length) + 1;
              setForm({
                ...emptyIndustry,
                indexCode: String(nextNum).padStart(2, '0'),
                sortOrder: nextNum,
              });
            }}
          >
            Add Industry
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

      {form && (
        <Surface elevation="elevated" reticles padding="lg" className="mb-8 space-y-4">
          <div className="flex items-center justify-between border-b border-border-hairline pb-3">
            <h2 className="text-lg font-medium text-text-primary">
              {form.id ? 'Edit Industry' : 'Create Industry'}
            </h2>
            <button
              type="button"
              onClick={() => setForm(null)}
              className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveMutation.mutate(form);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
              <div>
                <label className="block text-xs text-silver-light">Index *</label>
                <input
                  required
                  value={form.indexCode}
                  onChange={(e) => setForm({ ...form, indexCode: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => {
                    const nextName = e.target.value;
                    setForm((prev) =>
                      prev
                        ? {
                            ...prev,
                            name: nextName,
                            slug:
                              !prev.id && (!prev.slug || prev.slug === toSlug(prev.name))
                                ? toSlug(nextName)
                                : prev.slug,
                          }
                        : prev,
                    );
                  }}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Slug *</label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as PublishStatus })}
                  className={adminInputClass}
                >
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="DRAFT">DRAFT</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs text-silver-light">Headline *</label>
              <input
                required
                value={form.headline}
                onChange={(e) => setForm({ ...form, headline: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Summary *</label>
              <textarea
                required
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-silver-light">
                  Challenges Solved (one per line)
                </label>
                <textarea
                  rows={2}
                  value={form.challengesText}
                  onChange={(e) => setForm({ ...form, challengesText: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  Recommended Services (comma separated)
                </label>
                <input
                  value={form.servicesText}
                  onChange={(e) => setForm({ ...form, servicesText: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" size="sm" onClick={() => setForm(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={saveMutation.isPending}>
                Save Industry
              </Button>
            </div>
          </form>
        </Surface>
      )}

      {query.isError && (
        <AdminErrorState
          message={query.error instanceof Error ? query.error.message : 'Unable to load industries'}
        />
      )}

      <Surface elevation="base" padding="none" className="overflow-x-auto">
        {items.length === 0 ? (
          <div className="p-8 text-center text-sm text-text-muted">No industries found.</div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
              <tr>
                <th className="px-4 py-3">Index</th>
                <th className="px-4 py-3">Sector</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-bg-secondary/50">
                  <td className="px-4 py-3 font-mono text-xs text-silver">{item.indexCode}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-text-primary">{item.name}</p>
                    <p className="text-xs text-text-muted">{item.headline}</p>
                  </td>
                  <td className="px-4 py-3">
                    <AdminStatusBadge status={item.status} />
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="inline-flex rounded-[4px] p-1.5 text-silver-light hover:bg-surface cursor-pointer"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteId(item.id)}
                      className="inline-flex rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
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
      <AdminPagination meta={query.data?.meta} onPageChange={setPage} />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Industry"
        message="Remove this industry sector from the database?"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

