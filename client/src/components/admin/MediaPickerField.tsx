import { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Image as ImageIcon, Loader2, Upload, X } from 'lucide-react';
import { adminInputClass } from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { formatStorageProvider, resolveMediaUrl } from '@/lib/media';
import { adminApi, type AdminMediaRecord } from '@/services/adminApi';

interface MediaPickerFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder?: string;
  placeholder?: string;
}

export function MediaPickerField({
  label,
  value,
  onChange,
  folder = 'projects',
  placeholder = 'https://... or upload photo',
}: MediaPickerFieldProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);
      return adminApi.uploadMedia(formData);
    },
    onSuccess: (res) => {
      setUploadError(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      onChange(res.data.url);
      void queryClient.invalidateQueries({ queryKey: ['admin', 'media'] });
    },
    onError: (err) => {
      setUploadError(err instanceof Error ? err.message : 'Photo upload failed.');
    },
  });

  const mediaQuery = useQuery({
    queryKey: ['admin', 'media', 'picker'],
    queryFn: async () => (await adminApi.listMedia(1, '', '')).data,
    enabled: modalOpen,
  });

  const previewUrl = resolveMediaUrl(value);

  return (
    <div className="space-y-2">
      <label className="block text-xs text-silver-light">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${adminInputClass} mt-0 flex-1`}
        />
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif,image/svg+xml"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadMutation.mutate(file);
            }}
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadMutation.isPending}
            leftIcon={
              uploadMutation.isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )
            }
          >
            Upload Photo
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setModalOpen(true)}
            leftIcon={<ImageIcon className="h-3.5 w-3.5" />}
          >
            Library
          </Button>
        </div>
      </div>

      {uploadError && <p className="text-xs text-red-400">{uploadError}</p>}

      {previewUrl && (
        <div className="flex items-center gap-3 rounded-[4px] border border-border-hairline bg-bg-primary p-2">
          <img
            src={previewUrl}
            alt="Selected preview"
            className="h-12 w-16 rounded-[2px] border border-border-hairline object-cover"
          />
          <span className="flex-1 truncate font-mono text-[11px] text-silver">{previewUrl}</span>
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
            aria-label="Clear image URL"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-primary/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Select media asset"
        >
          <div className="max-h-[80vh] w-full max-w-3xl overflow-hidden rounded-[4px] border border-border-strong bg-surface shadow-2xl">
            <div className="flex items-center justify-between border-b border-border-hairline px-5 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                  MEDIA LIBRARY // CLOUDFLARE &amp; POSTGRESQL
                </p>
                <h3 className="text-base font-medium text-text-primary">
                  Choose Uploaded Photo or Graphic
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-text-muted hover:text-text-primary cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-5">
              {mediaQuery.isLoading ? (
                <p className="py-8 text-center text-sm text-text-muted">Loading media assets...</p>
              ) : !mediaQuery.data || mediaQuery.data.length === 0 ? (
                <p className="py-8 text-center text-sm text-text-muted">
                  No uploaded files found yet. Use &ldquo;Upload Photo&rdquo; to upload an image.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {mediaQuery.data
                    .filter((m: AdminMediaRecord) => m.mimeType.startsWith('image/'))
                    .map((media: AdminMediaRecord) => {
                      const src = resolveMediaUrl(media.url) || '';
                      return (
                        <button
                          key={media.id}
                          type="button"
                          onClick={() => {
                            onChange(media.url);
                            setModalOpen(false);
                          }}
                          className="group overflow-hidden rounded-[4px] border border-border-hairline bg-bg-primary text-left transition-colors hover:border-silver-light cursor-pointer"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-bg-secondary">
                            <img
                              src={src}
                              alt={media.altText || media.originalName}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-2">
                            <p className="truncate text-xs text-text-primary">{media.originalName}</p>
                            <p className="font-mono text-[10px] text-silver">
                              {formatStorageProvider(media.storageProvider)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
