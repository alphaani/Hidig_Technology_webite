import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import {
  AdminErrorState,
  AdminFeedbackBanner,
  adminInputClass,
  AdminPageHeader,
  ConfirmDialog,
} from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { adminApi } from '@/services/adminApi';
import { cn } from '@/lib/cn';

type TaxonomyKind = 'service' | 'project' | 'blog' | 'tag';

const kinds: Array<{ id: TaxonomyKind; label: string }> = [
  { id: 'service', label: 'Service Categories' },
  { id: 'project', label: 'Project Categories' },
  { id: 'blog', label: 'Blog Categories' },
  { id: 'tag', label: 'Tags' },
];

export function AdminCategoriesPage() {
  const [kind, setKind] = useState<TaxonomyKind>('project');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const listQuery = useQuery({
    queryKey: ['admin', 'categories', kind],
    queryFn: async () => (await adminApi.listCategories(kind)).data,
  });

  const createMutation = useMutation({
    mutationFn: () => adminApi.createCategory(kind, { name, description: description || undefined }),
    onSuccess: () => {
      setName('');
      setDescription('');
      setFeedback({ tone: 'success', message: 'Category added.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'categories', kind] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'services'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'projects'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'insights'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to create category.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteCategory(kind, id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Category deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'categories', kind] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'services'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'projects'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'insights'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete category (check linked items).',
      });
    },
  });

  const items = listQuery.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="TAXONOMY"
        title="Categories & Tags"
        description="Manage categories for services, portfolio projects, insights, and article tags."
      />

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {kinds.map((k) => (
          <button
            key={k.id}
            type="button"
            onClick={() => setKind(k.id)}
            className={cn(
              'rounded-[4px] border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] cursor-pointer',
              kind === k.id
                ? 'border-silver-light bg-surface text-text-primary'
                : 'border-border-hairline bg-bg-secondary text-text-muted hover:text-silver-light',
            )}
          >
            {k.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Surface elevation="base" padding="md" className="lg:col-span-4 h-fit">
          <h2 className="text-base font-medium text-text-primary mb-4">Add New Entry</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              createMutation.mutate();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-silver-light">Name *</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Category name"
                className={adminInputClass}
              />
            </div>
            {kind !== 'tag' && (
              <div>
                <label className="block text-xs text-silver-light">Description</label>
                <input
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Optional description"
                  className={adminInputClass}
                />
              </div>
            )}
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={createMutation.isPending}
              leftIcon={<Plus className="h-3.5 w-3.5" />}
            >
              Add {kind}
            </Button>
          </form>
        </Surface>

        <div className="lg:col-span-8">
          {listQuery.isError && (
            <AdminErrorState
              message={listQuery.error instanceof Error ? listQuery.error.message : 'Load failed'}
            />
          )}
          <Surface elevation="base" padding="none" className="overflow-x-auto">
            {items.length === 0 ? (
              <div className="p-8 text-center text-sm text-text-muted">No entries yet.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Slug</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {items.map((cat) => (
                    <tr key={cat.id} className="hover:bg-bg-secondary/50">
                      <td className="px-4 py-3 font-medium text-text-primary">{cat.name}</td>
                      <td className="px-4 py-3 font-mono text-xs text-text-muted">{cat.slug}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setDeleteId(cat.id)}
                          className="rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
                          aria-label={`Delete ${cat.name}`}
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
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Category"
        message="Delete this category? Linked items must be reassigned first."
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

