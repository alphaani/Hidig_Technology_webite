import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { usePublicInsights } from '@/hooks/usePublicCms';
import { resolveMediaUrl } from '@/lib/media';

export function HomeBlogSection() {
  const { data: articles = [], isUsingFallback } = usePublicInsights();

  // Only surface the Blog highlight strip when the Admin has published live articles in PostgreSQL
  if (isUsingFallback || articles.length === 0) {
    return null;
  }

  const latest = articles.slice(0, 3);

  return (
    <Section id="blog-highlights" tone="primary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="05" label="Blog & Articles" />
              <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
                Latest Articles &amp; Technology Guides
              </h2>
            </div>
            <LinkButton
              to="/blog"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Read All Articles
            </LinkButton>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((article) => {
            const coverSrc = resolveMediaUrl(article.coverImageUrl);
            return (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-[6px] border border-border-hairline bg-bg-secondary transition-colors hover:border-border-strong"
              >
                <div>
                  {coverSrc && (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-hairline bg-bg-primary">
                      <img
                        src={coverSrc}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-silver">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                        {article.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-text-muted">
                        <Clock className="h-3 w-3" />
                        <span>{article.readingTime}</span>
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-medium text-text-primary group-hover:text-silver-light transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border-hairline px-6 py-3.5 text-xs font-medium text-silver-light group-hover:text-text-primary">
                  <span>{article.publishedLabel}</span>
                  <span className="inline-flex items-center gap-1">
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
