import { useEffect } from 'react';
import { apiRequest } from '@/lib/apiClient';
import type { SeoMetadataRecord } from '@/services/adminApi';

interface PageMetaOptions {
  title: string;
  description: string;
  path?: string;
}

const DEFAULT_TITLE = 'HIDIG Technologies | Technology That Moves Businesses Forward.';

function applyDomMeta(fullTitle: string, description: string, canonicalHref?: string) {
  document.title = fullTitle;

  const updateMeta = (
    selector: string,
    attr: 'name' | 'property',
    key: string,
    content: string,
  ) => {
    let element = document.querySelector<HTMLMetaElement>(selector);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attr, key);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  updateMeta('meta[name="description"]', 'name', 'description', description);
  updateMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
  updateMeta('meta[property="og:description"]', 'property', 'og:description', description);
  updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
  updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  if (canonicalHref) {
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
  }
}

export function usePageMeta({ title, description, path }: PageMetaOptions) {
  useEffect(() => {
    let cancelled = false;
    const baseTitle = title ? `${title} | HIDIG Technologies` : DEFAULT_TITLE;
    const baseCanonical = path ? `${window.location.origin}${path}` : undefined;

    applyDomMeta(baseTitle, description, baseCanonical);

    if (path) {
      apiRequest<SeoMetadataRecord>(
        `/settings/seo/lookup?route=${encodeURIComponent(path)}`,
      )
        .then((res) => {
          if (cancelled || !res.data) return;
          applyDomMeta(
            res.data.title || baseTitle,
            res.data.description || description,
            res.data.canonicalUrl || baseCanonical,
          );
        })
        .catch(() => {
          // Keep page defaults when route has no custom SEO override or backend is offline
        });
    }

    return () => {
      cancelled = true;
    };
  }, [title, description, path]);
}
