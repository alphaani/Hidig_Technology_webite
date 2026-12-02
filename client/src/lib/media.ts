import { API_BASE_URL } from '@/lib/apiClient';

const ORIGIN_BASE = API_BASE_URL.replace(/\/api\/v1$/, '');

export function resolveMediaUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed;
  }

  return `${ORIGIN_BASE}${trimmed.startsWith('/') ? '' : '/'}${trimmed}`;
}

export function formatStorageProvider(provider?: string | null): string {
  switch (provider) {
    case 'cloudflare-r2':
      return 'Cloudflare R2 CDN';
    case 'cloudflare-images':
      return 'Cloudflare Images';
    default:
      return 'Local Storage';
  }
}
