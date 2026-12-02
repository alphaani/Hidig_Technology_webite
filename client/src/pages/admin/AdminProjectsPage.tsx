import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Search, Star, Trash2, X } from 'lucide-react';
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
import { MediaPickerField } from '@/components/admin/MediaPickerField';
import {
  adminApi,
  type AdminProjectRecord,
  type PublishStatus,
} from '@/services/adminApi';

interface ProjectFormState {
  id?: string;
  title: string;
  slug: string;
  shortDescription: string;
  overview: string;
  challenge: string;
  solution: string;
  industry: string;
  projectType: string;
  technologiesText: string;
  deliverablesText: string;
  externalUrl: string;
  coverImageUrl: string;
  categoryId: string;
  status: PublishStatus;
  featured: boolean;
  isDemoShowcase: boolean;
}

const emptyProject = (categoryId = ''): ProjectFormState => ({
  title: '',
  slug: '',
  shortDescription: '',
  overview: '',
  challenge: '',
  solution: '',
  industry: '',
  projectType: '',
  technologiesText: '',
  deliverablesText: '',
  externalUrl: '',
  coverImageUrl: '',
  categoryId,
  status: 'DRAFT',
  featured: false,
  isDemoShowcase: false,
});

export function AdminProjectsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [formState, setFormState] = useState<ProjectFormState | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const categoriesQuery = useQuery({
    queryKey: ['admin', 'categories', 'project'],
    queryFn: async () => (await adminApi.listCategories('project')).data,
  });

  const projectsQuery = useQuery({
    queryKey: ['admin', 'projects', search, statusFilter, page],
    queryFn: async () => await adminApi.listProjects(search, statusFilter, page),
  });

  const saveMutation = useMutation({
    mutationFn: async (form: ProjectFormState) => {
      const payload = {
        title: form.title,
        slug:
          form.slug ||
          form.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        shortDescription: form.shortDescription,
        overview: form.overview,
        challenge: form.challenge,
        solution: form.solution,
        industry: form.industry,
        projectType: form.projectType,
        externalUrl: form.externalUrl || undefined,
        coverImageUrl: form.coverImageUrl || undefined,
        technologies: form.technologiesText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        deliverables: form.deliverablesText
          .split('\n')
          .map((d) => d.trim())
          .filter(Boolean),
        isDemoShowcase: form.isDemoShowcase,
        featured: form.featured,
        status: form.status,
        categoryId: form.categoryId,
      };

      return form.id
        ? adminApi.updateProject(form.id, payload)
        : adminApi.createProject(payload);
    },
    onSuccess: () => {
      setFormState(null);
      setFeedback({ tone: 'success', message: 'Project saved to PostgreSQL.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'projects'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'projects'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save project.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteProject(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Project deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'projects'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'projects'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete project.',
      });
    },
  });

  const openEdit = (p: AdminProjectRecord) => {
    setFormState({
      id: p.id,
      title: p.title,
      slug: p.slug,
      shortDescription: p.shortDescription,
      overview: p.overview,
      challenge: p.challenge,
      solution: p.solution,
      industry: p.industry,
      projectType: p.projectType,
      technologiesText: p.technologies.join(', '),
      deliverablesText: p.deliverables.join('\n'),
      externalUrl: p.externalUrl || '',
      coverImageUrl: p.coverImageUrl || '',
      categoryId: p.categoryId,
      status: p.status,
      featured: p.featured,
      isDemoShowcase: p.isDemoShowcase,
    });
  };

  const categories = categoriesQuery.data ?? [];
  const projects = projectsQuery.data?.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="PORTFOLIO MANAGEMENT"
        title="Projects"
        description="Create, publish, unpublish, feature, and manage portfolio case studies."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setFormState(emptyProject(categories[0]?.id ?? ''))}
          >
            New Project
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
              {formState.id ? 'Edit Project' : 'Create Project'}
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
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
                  placeholder="auto-or-custom-slug"
                  className={adminInputClass}
                />
              </div>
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
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs text-silver-light">Industry *</label>
                <input
                  required
                  value={formState.industry}
                  onChange={(e) => setFormState({ ...formState, industry: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Project Type *</label>
                <input
                  required
                  value={formState.projectType}
                  onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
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
                  <option value="DRAFT">DRAFT</option>
                  <option value="PUBLISHED">PUBLISHED</option>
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs text-silver-light">Overview *</label>
                <textarea
                  required
                  rows={3}
                  value={formState.overview}
                  onChange={(e) => setFormState({ ...formState, overview: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Challenge *</label>
                <textarea
                  required
                  rows={3}
                  value={formState.challenge}
                  onChange={(e) => setFormState({ ...formState, challenge: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Solution *</label>
                <textarea
                  required
                  rows={3}
                  value={formState.solution}
                  onChange={(e) => setFormState({ ...formState, solution: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-silver-light">
                  Technologies (comma separated)
                </label>
                <input
                  value={formState.technologiesText}
                  onChange={(e) => setFormState({ ...formState, technologiesText: e.target.value })}
                  placeholder="React, TypeScript, PostgreSQL"
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  Deliverables (one per line)
                </label>
                <textarea
                  rows={2}
                  value={formState.deliverablesText}
                  onChange={(e) => setFormState({ ...formState, deliverablesText: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <MediaPickerField
                label="Project Cover Photo / Render (Cloudflare R2 / Images or Upload)"
                value={formState.coverImageUrl}
                onChange={(url) => setFormState({ ...formState, coverImageUrl: url })}
                folder="projects"
              />
              <div>
                <label className="block text-xs text-silver-light">Live URL (Optional)</label>
                <input
                  type="url"
                  value={formState.externalUrl}
                  onChange={(e) => setFormState({ ...formState, externalUrl: e.target.value })}
                  placeholder="https://..."
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-xs text-silver-light">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.featured}
                  onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                />
                <span>Featured on Homepage</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.isDemoShowcase}
                  onChange={(e) =>
                    setFormState({ ...formState, isDemoShowcase: e.target.checked })
                  }
                />
                <span>Label as Demo Showcase</span>
              </label>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="secondary" size="sm" onClick={() => setFormState(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={saveMutation.isPending}>
                Save Project
              </Button>
            </div>
          </form>
        </Surface>
      )}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search projects..."
            className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-secondary pl-9 pr-3 text-sm text-text-primary focus:border-silver-light focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="h-10 rounded-[4px] border border-border-hairline bg-bg-secondary px-3 text-sm text-text-primary focus:border-silver-light focus:outline-none"
        >
          <option value="">All Statuses</option>
          <option value="PUBLISHED">PUBLISHED</option>
          <option value="DRAFT">DRAFT</option>
          <option value="ARCHIVED">ARCHIVED</option>
        </select>
      </div>

      {projectsQuery.isError && (
        <AdminErrorState
          message={
            projectsQuery.error instanceof Error
              ? projectsQuery.error.message
              : 'Unable to load projects.'
          }
        />
      )}

      {projectsQuery.isLoading ? (
        <div className="h-44 animate-pulse rounded-[4px] border border-border-hairline bg-surface/50" />
      ) : (
        <>
          <Surface elevation="base" padding="none" className="overflow-x-auto">
            {projects.length === 0 ? (
              <div className="p-8 text-center text-sm text-text-muted">No projects found.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                  <tr>
                    <th className="px-4 py-3">Project</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Featured</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {projects.map((p) => (
                    <tr key={p.id} className="hover:bg-bg-secondary/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-text-primary">{p.title}</p>
                        <p className="font-mono text-xs text-text-muted">/{p.slug}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-silver">{p.category?.name ?? '—'}</td>
                      <td className="px-4 py-3">
                        <AdminStatusBadge status={p.status} />
                      </td>
                      <td className="px-4 py-3">
                        {p.featured && <Star className="h-4 w-4 text-silver-light" />}
                      </td>
                      <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          className="inline-flex rounded-[4px] p-1.5 text-silver-light hover:bg-surface cursor-pointer"
                          aria-label={`Edit ${p.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteId(p.id)}
                          className="inline-flex rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
                          aria-label={`Delete ${p.title}`}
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
          <AdminPagination meta={projectsQuery.data?.meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Project"
        message="This will permanently delete the project from PostgreSQL. Continue?"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

