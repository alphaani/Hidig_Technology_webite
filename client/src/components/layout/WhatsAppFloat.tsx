import { MessageCircle } from 'lucide-react';
import { usePublicSettings } from '@/hooks/usePublicCms';

export function WhatsAppFloat() {
  const { data: siteConfig } = usePublicSettings();
  const whatsappUrl = siteConfig?.whatsappUrl;

  if (!whatsappUrl) return null;

  const targetHref = `${whatsappUrl}${whatsappUrl.includes('?') ? '&' : '?'}text=${encodeURIComponent(
    'Hello HIDIG Technologies, I would like to discuss a project.',
  )}`;

  return (
    <a
      href={targetHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with HIDIG Technologies on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/40 bg-[#071629] px-4 py-2.5 text-xs font-medium text-white shadow-[0_12px_32px_-8px_rgba(2,8,18,0.8)] transition-all hover:border-emerald-300 hover:bg-[#0B2239]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
