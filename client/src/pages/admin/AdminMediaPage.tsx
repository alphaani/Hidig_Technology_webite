import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Cloud, Copy, HardDrive, Search, Trash2, Upload } from 'lucide-react';
import {
  AdminErrorState,
  AdminFeedbackBanner,
  adminInputClass,
  AdminPageHeader,
  AdminPagination,
  ConfirmDialog,
} from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { formatStorageProvider, resolveMediaUrl } from '@/lib/media';
import { adminApi } from '@/services/adminApi';

const FOLDER_FILTERS = ['', 'projects', 'creative', 'blog', 'team', 'brand', 'general'];

export function AdminMediaPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [folderFilter, setFolderFilter] = useState('');
  const [altText, setAltText] = useState('');
  const [folder, setFolder] = useState('projects');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const fileRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const statusQuery = useQuery({
    queryKey: ['admin', 'media', 'status'],
    queryFn: async () => (await adminApi.getMediaStatus()).data,
  });

  const query = useQuery({
    queryKey: ['admin', 'media', page, search, folderFilter],
    queryFn: async () => await adminApi.listMedia(page, search, folderFilter),
  });

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      if (altText) formData.append('altText', altText);
      formData.append('folder', folder || 'general');
      return adminApi.uploadMedia(formData);
    },
    onSuccess: (res) => {
      setAltText('');
      if (fileRef.current) fileRef.current.value = '';
      setFeedback({
        tone: 'success',
        message: `Uploaded to ${formatStorageProvider(res.data.storageProvider)} and cataloged in PostgreSQL.`,
      });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => {
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Upload failed.',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => adminApi.deleteMedia(id),
    onSuccess: () => {
      setDeleteId(null);
      setFeedback({ tone: 'success', message: 'Media asset deleted.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => {
      setDeleteId(null);
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Delete failed.',
      });
    },
  });

  const items = query.data?.data ?? [];
  const storageStatus = statusQuery.data;

  const handleCopyUrl = async (id: string, url: string) => {
    const full = resolveMediaUrl(url) || url;
    await navigator.clipboard.writeText(full).catch(() => undefined);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div>
      <AdminPageHeader
        eyebrow="ASSETS & CLOUDFLARE STORAGE"
        title="Media Library"
        description="Upload validated photos, graphics, and documents (JPEG, PNG, WEBP, AVIF, SVG, PDF up to 10MB)."
      />

      {storageStatus && (
        <Surface elevation="subtle" padding="sm" className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {storageStatus.activeProvider === 'local' ? (
                <HardDrive className="h-4 w-4 text-silver" />
              ) : (
                <Cloud className="h-4 w-4 text-emerald-400" />
              )}
              <div className="text-xs">
                <span className="font-mono uppercase tracking-[0.1em] text-silver-light">
                  Active Media Driver: {formatStorageProvider(storageStatus.activeProvider)}
                </span>
                <p className="text-text-muted">
                  {storageStatus.activeProvider === 'cloudflare-r2' &&
                    `Routing uploads to Cloudflare R2 bucket "${storageStatus.r2Bucket}" (${storageStatus.r2PublicUrl}).`}
                  {storageStatus.activeProvider === 'cloudflare-images' &&
                    'Routing photos through Cloudflare Images optimization and CDN delivery.'}
                  {storageStatus.activeProvider === 'local' &&
                    'Local server storage active. Add CLOUDFLARE_R2_* or CLOUDFLARE_IMAGES_* credentials in .env to stream directly to Cloudflare CDN.'}
                </p>
              </div>
            </div>
            <span
              className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${
                storageStatus.activeProvider === 'local'
                  ? 'border-silver/30 bg-bg-primary text-silver'
                  : 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
              }`}
            >
              {storageStatus.activeProvider}
            </span>
          </div>
        </Surface>
      )}

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      <Surface elevation="base" reticles padding="md" className="mb-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const file = fileRef.current?.files?.[0];
            if (!file) {
              setFeedback({ tone: 'error', message: 'Please choose a photo or file to upload.' });
              return;
            }
            uploadMutation.mutate(file);
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end"
        >
          <div className="sm:col-span-4">
            <label className="block text-xs text-silver-light">Select Photo or File *</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/svg+xml,application/pdf"
              className={adminInputClass}
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs text-silver-light">Folder</label>
            <select
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
              className={adminInputClass}
            >
              <option value="projects">projects</option>
              <option value="creative">creative</option>
              <option value="blog">blog</option>
              <option value="team">team</option>
              <option value="brand">brand</option>
              <option value="general">general</option>
            </select>
          </div>
          <div className="sm:col-span-3">
            <label className="block text-xs text-silver-light">Alt Text (Accessibility)</label>
            <input
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Descriptive alt text"
              className={adminInputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              isLoading={uploadMutation.isPending}
              leftIcon={<Upload className="h-4 w-4" />}
            >
              Upload
            </Button>
          </div>
        </form>
      </Surface>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {FOLDER_FILTERS.map((tab) => (
            <button
              key={tab || 'all'}
              type="button"
              onClick={() => {
                setFolderFilter(tab);
                setPage(1);
              }}
              className={`rounded-[2px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] cursor-pointer ${
                folderFilter === tab
                  ? 'border-silver-light bg-surface text-text-primary'
                  : 'border-border-hairline bg-bg-secondary text-text-muted hover:text-silver-light'
              }`}
            >
              {tab || 'All Folders'}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search filenames or alt text..."
            className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-secondary pl-9 pr-3 text-sm text-text-primary focus:border-silver-light focus:outline-none"
          />
        </div>
      </div>

      {query.isError && (
        <AdminErrorState
          message={query.error instanceof Error ? query.error.message : 'Unable to load media.'}
        />
      )}

      {items.length === 0 ? (
        <Surface elevation="subtle" padding="lg" className="text-center text-sm text-text-muted">
          No uploaded media assets yet. Upload photos for projects, creative studio showcases, team
          portraits, or insights above.
        </Surface>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((media) => {
            const resolvedSrc = resolveMediaUrl(media.url) || media.url;
            return (
              <Surface key={media.id} elevation="base" padding="sm" className="space-y-3">
                <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-[2px] border border-border-hairline bg-bg-primary">
                  {media.mimeType.startsWith('image/') ? (
                    <img
                      src={resolvedSrc}
                      alt={media.altText || media.originalName}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <span className="font-mono text-xs text-silver">{media.mimeType}</span>
                  )}
                  <span className="absolute right-2 top-2 rounded-[2px] border border-border-hairline bg-bg-primary/90 px-2 py-0.5 font-mono text-[10px] uppercase text-silver-light">
                    {formatStorageProvider(media.storageProvider)}
                  </span>
                </div>

                <div>
                  <p className="truncate text-sm font-medium text-text-primary">
                    {media.originalName}
                  </p>
                  <p className="font-mono text-[11px] text-text-muted">
                    {media.folder} · {(media.sizeBytes / 1024).toFixed(1)} KB
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border-hairline pt-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(media.id, media.url)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-silver-light hover:text-text-primary cursor-pointer"
                  >
                    {copiedId === media.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied URL</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(media.id)}
                    className="rounded-[4px] p-1 text-red-400 hover:bg-red-400/10 cursor-pointer"
                    aria-label={`Delete ${media.originalName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Surface>
            );
          })}
        </div>
      )}

      <AdminPagination meta={query.data?.meta} onPageChange={setPage} />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Delete Media File"
        message="Remove this asset from Cloudflare / server storage and PostgreSQL?"
        isPending={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => deleteId && deleteMutation.mutate(deleteId)}
      />
    </div>
  );
}
