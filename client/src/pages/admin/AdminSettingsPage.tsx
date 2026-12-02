import { useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Cloud, Database, Mail, Save, Send } from 'lucide-react';
import {
  AdminErrorState,
  AdminFeedbackBanner,
  adminInputClass,
  AdminPageHeader,
} from '@/components/admin/AdminUi';
import { Button } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { formatStorageProvider } from '@/lib/media';
import { adminApi } from '@/services/adminApi';

export function AdminSettingsPage() {
  const [feedback, setFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(
    null,
  );
  const queryClient = useQueryClient();

  const [companyName, setCompanyName] = useState('HIDIG Technologies');
  const [tagline, setTagline] = useState('Technology That Moves Businesses Forward.');
  const [heroHeadline, setHeroHeadline] = useState(
    'Technology That Moves Businesses Forward.',
  );
  const [heroDescription, setHeroDescription] = useState(
    'We build digital solutions that help businesses, institutions and organizations work smarter, grow faster and adapt to the digital world.',
  );
  const [introHeadline, setIntroHeadline] = useState(
    'Practical digital solutions built for reliability, clarity, and growth.',
  );
  const [introParagraph1, setIntroParagraph1] = useState(
    'HIDIG Technologies is a technology, software development, and digital solutions company serving businesses, educational institutions, government offices, and organizations ready to modernize how they work.',
  );
  const [introParagraph2, setIntroParagraph2] = useState(
    'Our team combines software engineering, web and mobile development, cybersecurity, networking and CCTV infrastructure, and creative 3D design under one roof—helping clients adopt technology that solves real operational problems.',
  );
  const [ctaHeadline, setCtaHeadline] = useState('Have a project in mind?');
  const [ctaDescription, setCtaDescription] = useState(
    "Let's discuss how technology can help you achieve your goals.",
  );
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [location, setLocation] = useState('Wajir, Kenya');
  const [linkedin, setLinkedin] = useState('');
  const [github, setGithub] = useState('');
  const [xHandle, setXHandle] = useState('');

  const [seoRoute, setSeoRoute] = useState('/');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoCanonical, setSeoCanonical] = useState('');
  const [testEmailTarget, setTestEmailTarget] = useState('');

  const integrationsQuery = useQuery({
    queryKey: ['admin', 'integrations'],
    queryFn: async () => (await adminApi.getIntegrations()).data,
  });

  const settingsQuery = useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: async () => (await adminApi.listSettings()).data,
  });

  const seoQuery = useQuery({
    queryKey: ['admin', 'seo'],
    queryFn: async () => (await adminApi.listSeo()).data,
  });

  useEffect(() => {
    if (!settingsQuery.data) return;
    for (const s of settingsQuery.data) {
      if (s.key === 'company_profile') {
        setCompanyName(String(s.value.name || 'HIDIG Technologies'));
        setTagline(String(s.value.tagline || ''));
      }
      if (s.key === 'contact_info') {
        setEmail(String(s.value.email || ''));
        setPhone(String(s.value.phone || ''));
        setWhatsapp(String(s.value.whatsapp || ''));
        setLocation(String(s.value.location || 'Wajir, Kenya'));
      }
      if (s.key === 'social_links') {
        setLinkedin(String(s.value.linkedin || ''));
        setGithub(String(s.value.github || ''));
        setXHandle(String(s.value.x || ''));
      }
      if (s.key === 'homepage_hero') {
        setHeroHeadline(String(s.value.headline || ''));
        setHeroDescription(String(s.value.description || ''));
      }
      if (s.key === 'homepage_intro') {
        if (s.value.headline) setIntroHeadline(String(s.value.headline));
        if (s.value.paragraph1) setIntroParagraph1(String(s.value.paragraph1));
        if (s.value.paragraph2) setIntroParagraph2(String(s.value.paragraph2));
      }
      if (s.key === 'homepage_cta') {
        setCtaHeadline(String(s.value.headline || ''));
        setCtaDescription(String(s.value.description || ''));
      }
    }
  }, [settingsQuery.data]);

  const saveSettingsMutation = useMutation({
    mutationFn: async () => {
      await Promise.all([
        adminApi.upsertSetting({
          key: 'company_profile',
          groupName: 'general',
          value: { name: companyName, tagline },
        }),
        adminApi.upsertSetting({
          key: 'contact_info',
          groupName: 'contact',
          value: { email, phone, whatsapp, location },
        }),
        adminApi.upsertSetting({
          key: 'social_links',
          groupName: 'social',
          value: { linkedin, github, x: xHandle },
        }),
        adminApi.upsertSetting({
          key: 'homepage_hero',
          groupName: 'homepage',
          value: { headline: heroHeadline, description: heroDescription },
        }),
        adminApi.upsertSetting({
          key: 'homepage_intro',
          groupName: 'homepage',
          value: {
            headline: introHeadline,
            paragraph1: introParagraph1,
            paragraph2: introParagraph2,
          },
        }),
        adminApi.upsertSetting({
          key: 'homepage_cta',
          groupName: 'homepage',
          value: { headline: ctaHeadline, description: ctaDescription },
        }),
      ]);
    },
    onSuccess: () => {
      setFeedback({ tone: 'success', message: 'Website & social settings saved.' });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] });
      void queryClient.invalidateQueries({ queryKey: ['public', 'settings'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save settings.',
      }),
  });

  const saveSeoMutation = useMutation({
    mutationFn: () =>
      adminApi.upsertSeo({
        routePath: seoRoute,
        title: seoTitle,
        description: seoDescription,
        canonicalUrl: seoCanonical || undefined,
        noIndex: false,
      }),
    onSuccess: () => {
      setFeedback({ tone: 'success', message: `SEO metadata saved for ${seoRoute}.` });
      void queryClient.invalidateQueries({ queryKey: ['admin', 'seo'] });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Unable to save SEO metadata.',
      }),
  });

  const testEmailMutation = useMutation({
    mutationFn: () => adminApi.sendTestEmail(testEmailTarget),
    onSuccess: (res) => {
      setFeedback({
        tone: 'success',
        message: res.message || `Verification email dispatched to ${res.data.recipient}.`,
      });
    },
    onError: (err) =>
      setFeedback({
        tone: 'error',
        message: err instanceof Error ? err.message : 'Gmail verification failed.',
      }),
  });

  const integrations = integrationsQuery.data;

  return (
    <div>
      <AdminPageHeader
        eyebrow="CONFIGURATION & SEO"
        title="Website Settings & SEO"
        description="Configure public contact details, social links, branding copy, and per-route SEO metadata."
      />

      {feedback && (
        <AdminFeedbackBanner
          tone={feedback.tone}
          message={feedback.message}
          onDismiss={() => setFeedback(null)}
        />
      )}

      {settingsQuery.isError && (
        <AdminErrorState
          message={
            settingsQuery.error instanceof Error
              ? settingsQuery.error.message
              : 'Unable to load settings.'
          }
        />
      )}

      {integrations && (
        <Surface elevation="base" reticles padding="md" className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline pb-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver">
                CONNECTED INFRASTRUCTURE
              </span>
              <h2 className="text-base font-medium text-text-primary">
                PostgreSQL Database, Gmail Notifications &amp; Cloudflare Media
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* PostgreSQL Status */}
            <div className="rounded-[4px] border border-border-hairline bg-bg-primary p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Database className="h-4 w-4 text-silver" />
                  PostgreSQL
                </span>
                <span
                  className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase ${
                    integrations.database.connected
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-red-400/30 bg-red-400/10 text-red-300'
                  }`}
                >
                  {integrations.database.connected ? 'Connected' : 'Offline'}
                </span>
              </div>
              <p className="mt-2 text-xs text-text-muted">{integrations.database.engine}</p>
            </div>

            {/* Gmail Status + Test Button */}
            <div className="rounded-[4px] border border-border-hairline bg-bg-primary p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Mail className="h-4 w-4 text-silver" />
                  Gmail / Email
                </span>
                <span
                  className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase ${
                    integrations.email.configured
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                  }`}
                >
                  {integrations.email.configured ? integrations.email.provider : 'Needs .env'}
                </span>
              </div>
              <p className="text-xs text-text-muted truncate">
                {integrations.email.configured
                  ? `Sender: ${integrations.email.senderEmail}`
                  : 'Set GMAIL_USER & GMAIL_APP_PASSWORD in .env'}
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  value={testEmailTarget}
                  onChange={(e) => setTestEmailTarget(e.target.value)}
                  placeholder="Optional test email..."
                  className="h-8 w-full rounded-[4px] border border-border-hairline bg-bg-secondary px-2.5 text-xs text-text-primary focus:border-silver-light focus:outline-none"
                />
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  isLoading={testEmailMutation.isPending}
                  disabled={!integrations.email.configured}
                  onClick={() => testEmailMutation.mutate()}
                  leftIcon={<Send className="h-3 w-3" />}
                >
                  Test
                </Button>
              </div>
            </div>

            {/* Cloudflare Media Status */}
            <div className="rounded-[4px] border border-border-hairline bg-bg-primary p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-text-primary">
                  <Cloud className="h-4 w-4 text-silver" />
                  Cloudflare Media
                </span>
                <span
                  className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase ${
                    integrations.mediaStorage.activeProvider !== 'local'
                      ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border-silver/30 bg-surface text-silver'
                  }`}
                >
                  {formatStorageProvider(integrations.mediaStorage.activeProvider)}
                </span>
              </div>
              <p className="mt-2 text-xs text-text-muted">
                {integrations.mediaStorage.r2Configured
                  ? `R2 Bucket: ${integrations.mediaStorage.r2Bucket}`
                  : integrations.mediaStorage.imagesConfigured
                    ? 'Cloudflare Images active'
                    : 'Local /uploads active · Add CLOUDFLARE_R2_* or CLOUDFLARE_IMAGES_* keys in .env'}
              </p>
            </div>
          </div>
        </Surface>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* General, Contact & Social Settings */}
        <Surface elevation="base" reticles padding="lg" className="lg:col-span-6">
          <h2 className="text-lg font-medium text-text-primary mb-5">
            Company, Contact &amp; Social Media
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveSettingsMutation.mutate();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-silver-light">Company Name</label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Brand Tagline</label>
              <input
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className={adminInputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-border-hairline pt-4">
              <div>
                <label className="block text-xs text-silver-light">Public Contact Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Public Phone</label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs text-silver-light">Office Location</label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  Company WhatsApp Number (Shown to Clients)
                </label>
                <input
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+254 7XX XXX XXX or 2547..."
                  className={adminInputClass}
                />
                {whatsapp.trim() && (
                  <p className="mt-1 font-mono text-[10px] text-emerald-300">
                    Client Link: https://wa.me/
                    {(() => {
                      const d = whatsapp.replace(/[^0-9]/g, '');
                      return d.startsWith('0') && (d.length === 10 || d.length === 9)
                        ? `254${d.slice(1)}`
                        : d;
                    })()}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-border-hairline pt-4">
              <div>
                <label className="block text-xs text-silver-light">LinkedIn URL</label>
                <input
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">GitHub URL</label>
                <input
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">X / Social URL</label>
                <input
                  value={xHandle}
                  onChange={(e) => setXHandle(e.target.value)}
                  className={adminInputClass}
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-border-hairline pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                Homepage CMS Copy
              </p>
              <div>
                <label className="block text-xs text-silver-light">Hero Headline</label>
                <textarea
                  rows={2}
                  value={heroHeadline}
                  onChange={(e) => setHeroHeadline(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">Hero Description</label>
                <textarea
                  rows={2}
                  value={heroDescription}
                  onChange={(e) => setHeroDescription(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-silver-light">
                  Homepage Intro Headline
                </label>
                <input
                  value={introHeadline}
                  onChange={(e) => setIntroHeadline(e.target.value)}
                  className={adminInputClass}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-silver-light">
                    Intro Paragraph 1
                  </label>
                  <textarea
                    rows={3}
                    value={introParagraph1}
                    onChange={(e) => setIntroParagraph1(e.target.value)}
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-silver-light">
                    Intro Paragraph 2
                  </label>
                  <textarea
                    rows={3}
                    value={introParagraph2}
                    onChange={(e) => setIntroParagraph2(e.target.value)}
                    className={adminInputClass}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-silver-light">CTA Headline</label>
                  <input
                    value={ctaHeadline}
                    onChange={(e) => setCtaHeadline(e.target.value)}
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-silver-light">CTA Supporting Text</label>
                  <input
                    value={ctaDescription}
                    onChange={(e) => setCtaDescription(e.target.value)}
                    className={adminInputClass}
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={saveSettingsMutation.isPending}
              leftIcon={<Save className="h-4 w-4" />}
            >
              Save Website Settings
            </Button>
          </form>
        </Surface>

        {/* SEO Metadata Manager */}
        <Surface elevation="base" reticles padding="lg" className="lg:col-span-6 space-y-6">
          <h2 className="text-lg font-medium text-text-primary">SEO Route Metadata</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveSeoMutation.mutate();
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs text-silver-light">Route Path *</label>
              <input
                required
                value={seoRoute}
                onChange={(e) => setSeoRoute(e.target.value)}
                placeholder="/about"
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Meta Title *</label>
              <input
                required
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Meta Description *</label>
              <textarea
                required
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className={adminInputClass}
              />
            </div>
            <div>
              <label className="block text-xs text-silver-light">Canonical URL (Optional)</label>
              <input
                value={seoCanonical}
                onChange={(e) => setSeoCanonical(e.target.value)}
                placeholder="https://..."
                className={adminInputClass}
              />
            </div>
            <Button
              type="submit"
              variant="secondary"
              size="md"
              isLoading={saveSeoMutation.isPending}
              leftIcon={<Save className="h-4 w-4" />}
            >
              Save Route SEO
            </Button>
          </form>

          {seoQuery.data && seoQuery.data.length > 0 && (
            <div className="border-t border-border-hairline pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver mb-2">
                Configured Routes
              </p>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {seoQuery.data.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setSeoRoute(entry.routePath);
                      setSeoTitle(entry.title);
                      setSeoDescription(entry.description);
                      setSeoCanonical(entry.canonicalUrl || '');
                    }}
                    className="w-full rounded-[4px] border border-border-hairline bg-bg-primary p-2.5 text-left hover:border-border-strong cursor-pointer"
                  >
                    <p className="font-mono text-xs text-silver-light">{entry.routePath}</p>
                    <p className="text-xs text-text-muted truncate">{entry.title}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Surface>
      </div>
    </div>
  );
}

