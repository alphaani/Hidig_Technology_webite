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
import { MediaPickerField } from '@/components/admin/MediaPickerField';
import { adminApi, type AdminBlogRecord, type BlogStatus } from '@/services/adminApi';

interface BlogFormState {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  bodyText: string;
  coverImageUrl: string;
  readingMinutes: number;
  featured: boolean;
  isSampleContent: boolean;
  status: BlogStatus;
  categoryId: string;
  seoTitle: string;
  seoDescription: string;
}

const emptyBlog = (categoryId = ''): BlogFormState => ({
  title: '',
  slug: '',
  excerpt: '',
  bodyText: '',
  coverImageUrl: '',
  readingMinutes: 4,
  featured: false,
  isSampleContent: false,
  status: 'DRAFT',
  categoryId,
  seoTitle: '',
  seoDescription: '',
});

export function AdminBlogPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [formState, setFormState] = useState<BlogFormState | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const categoriesQuery = useQuery({
    queryKey: ['admin', 'categories', 'blog'],
    queryFn: async () => (await adminApi.listCategories('blog')).data,
  });

  const blogQuery = useQuery({
    queryKey: ['admin', 'blog', search, statusFilter, page],
    queryFn: async () => await adminApi.listBlog(search, statusFilter, page),
  });

  const saveMutation = useMutation({
    mutationFn: async (form: BlogFormState) => {
      const payload = {
        title: form.title,
        slug:
          form.slug ||
          form.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, ''),
        excerpt: form.excerpt,
        content: {
          sections: [
            {
              heading: form.title,
              paragraphs: form.bodyText
                .split('\n\n')
                .map((p) => p.trim())
                .filter(Boolean),
            },
          ],
        },
        readingMinutes: Number(form.readingMinutes),
        coverImageUrl: form.coverImageUrl || undefined,
        featured: form.featured,
        isSampleContent: form.isSampleContent,
        status: form.status,
        categoryId: form.categoryId,
        seoTitle: form.seoTitle || undefined,
        seoDescription: form.seoDescription || undefined,
      };
      return form.id ? adminApi.updateBlog(form.id, payload) : adminApi.createBlog(payload);
    },
    onSuccess: () => {
      setFormState(null);
      setFeedback({ tone: 'success', message: 'Article saved successfully.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'blog'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'insights'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save article.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteBlog(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Article deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'blog'] });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'overview'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'insights'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to delete article.',
      });
    },
  });

  const openEdit = (post: AdminBlogRecord) => {
    const sections = (post.content?.sections as Array<{ paragraphs?: string[] }>) || [];
    const bodyText = sections.flatMap((s) => s.paragraphs || []).join('\n\n');
    setFormState({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      bodyText,
      coverImageUrl: post.coverImageUrl || '',
      readingMinutes: post.readingMinutes,
      featured: post.featured,
      isSampleContent: post.isSampleContent,
      status: post.status,
      categoryId: post.categoryId,
      seoTitle: post.seoTitle || '',
      seoDescription: post.seoDescription || '',
    });
  };

  const categories = categoriesQuery.data ?? [];
  const posts = blogQuery.data?.data ?? [];

  return (
    <div>
      <AdminPageHeader
        eyebrow="EDITORIAL & INSIGHTS"
        title="Blog Posts"
        description="Author, schedule, publish, and manage insights articles."
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setFormState(emptyBlog(categories[0]?.id ?? ''))}
          >
            New Article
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
              {formState.id ? 'Edit Article' : 'Create Article'}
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
                <label className="block text-xs text-silver-light">Status</label>
                <select
                  value={formState.status}
                  onChange={(e) =>
                    setFormState({ ...formState, status: e.target.value as BlogStatus })
                  }
                  className={adminInputClass}
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="PUBLISHED">PUBLISHED</option>
                  <option value="SCHEDULED">SCHEDULED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-silver-light">Reading Minutes</label>
                <input
                  type="number"
                  min={1}
                  value={formState.readingMinutes}
                  onChange={(e) =>
                    setFormState({ ...formState, readingMinutes: Number(e.target.value) })
                  }
                  className={adminInputClass}
                />
              </div>
              <div className="flex items-end pb-2 gap-4 text-xs text-silver-light">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                  />
                  <span>Featured</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs text-silver-light">Excerpt *</label>
              <input
                required
                value={formState.excerpt}
                onChange={(e) => setFormState({ ...formState, excerpt: e.target.value })}
                className={adminInputClass}
              />
            </div>

            <div>
              <label className="block text-xs text-silver-light">
                Article Body (separate paragraphs with blank lines)
              </label>
              <textarea
                rows={5}
                value={formState.bodyText}
                onChange={(e) => setFormState({ ...formState, bodyText: e.target.value })}
                className={adminInputClass}
              />
            </div>

            <div>
              <MediaPickerField
                label="Cover Image (Optional)"
                value={formState.coverImageUrl}
                onChange={(url) => setFormState({ ...formState, coverImageUrl: url })}
                folder="blog"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-silver-light">SEO Title (Optional)</label>
                <input
                  value={formState.seoTitle}
                  onChange={(e) => setFormState({ ...formState, seoTitle: e.target.value })}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  SEO Description (Optional)
                </label>
                <input
                  value={formState.seoDescription}
                  onChange={(e) => setFormState({ ...formState, seoDescription: e.target.value })}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="secondary" size="sm" onClick={() => setFormState(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={saveMutation.isPending}>
                Save Article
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
            placeholder="Search articles..."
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
          <option value="SCHEDULED">SCHEDULED</option>
          <option value="ARCHIVED">ARCHIVED</option>
        </select>
      </div>

      {blogQuery.isError && (
        <AdminErrorState
          message={
            blogQuery.error instanceof Error ? blogQuery.error.message : 'Unable to load articles.'
          }
        />
      )}

      {blogQuery.isLoading ? (
        <div className="h-44 animate-pulse rounded-[4px] border border-border-hairline bg-surface/50" />
      ) : (
        <>
          <Surface elevation="base" padding="none" className="overflow-x-auto">
            {posts.length === 0 ? (
              <div className="p-8 text-center text-sm text-text-muted">No articles found.</div>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-hairline bg-bg-secondary font-mono text-[11px] uppercase tracking-[0.1em] text-silver">
                  <tr>
                    <th className="px-4 py-3">Article</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Read Time</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-bg-secondary/50">
                      <td className="px-4 py-3">
                        <p className="font-medium text-text-primary">{post.title}</p>
                        <p className="font-mono text-xs text-text-muted">/{post.slug}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-silver">
                        {post.category?.name ?? '—'}
                      </td>
                      <td className="px-4 py-3">
                        <AdminStatusBadge status={post.status} />
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-text-muted">
                        {post.readingMinutes} min
                      </td>
                      <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEdit(post)}
                          className="inline-flex rounded-[4px] p-1.5 text-silver-light hover:bg-surface cursor-pointer"
                          aria-label={`Edit ${post.title}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteId(post.id)}
                          className="inline-flex rounded-[4px] p-1.5 text-red-400 hover:bg-red-400/10 cursor-pointer"
                          aria-label={`Delete ${post.title}`}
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
          <AdminPagination meta={blogQuery.data?.meta} onPageChange={setPage} />
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Article"
        message="Are you sure you want to permanently remove this article?"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}

