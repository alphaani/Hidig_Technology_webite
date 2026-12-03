import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Clock, Share2 } from 'lucide-react';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { Button } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicInsights } from '@/hooks/usePublicCms';
import { resolveMediaUrl } from '@/lib/media';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function InsightDetailPage() {
  const { slug = '' } = useParams();
  const { data: articlesList = [] } = usePublicInsights();
  const article = articlesList.find((a) => a.slug === slug);
  const [copiedLink, setCopiedLink] = useState(false);

  usePageMeta({
    title: article ? article.title : 'Article Not Found',
    description: article ? article.excerpt : 'Requested article could not be found.',
    path: `/blog/${slug}`,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const related = articlesList.filter((item) => item.slug !== article.slug).slice(0, 2);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="narrow">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-silver hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Blog</span>
          </Link>

          <div className="mt-8">
            <Eyebrow index={article.category} label={article.readingTime} />
            <h1 className="mt-5 type-display-lg text-text-primary">{article.title}</h1>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">{article.excerpt}</p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-border-hairline py-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-text-primary">{article.authorRole}</p>
                <p className="font-mono text-[11px] text-text-muted flex items-center gap-2">
                  <Clock className="h-3 w-3" />
                  <span>{article.publishedLabel}</span>
                </p>
              </div>

              <Button
                variant="subtle"
                size="sm"
                leftIcon={copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
                onClick={handleCopyShareLink}
              >
                {copiedLink ? 'Link Copied' : 'Share Link'}
              </Button>
            </div>

            {resolveMediaUrl(article.coverImageUrl) && (
              <div className="mt-8 aspect-[16/9] overflow-hidden rounded-[4px] border border-border-hairline bg-bg-secondary">
                <img
                  src={resolveMediaUrl(article.coverImageUrl) || ''}
                  alt={article.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>
        </Container>
      </Section>

      <Section tone="secondary" spacing="md" hairlineBottom>
        <Container size="narrow">
          <div className="space-y-10">
            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="type-h2 text-text-primary">{sec.heading}</h2>
                {sec.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-base leading-relaxed text-text-muted">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="primary" spacing="md">
        <Container size="wide">
          <Eyebrow index="RELATED" label="Continue Reading" />
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Surface key={item.slug} elevation="base" padding="md">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-medium text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{item.excerpt}</p>
                <Link
                  to={`/blog/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Surface>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}

