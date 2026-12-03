import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, Search } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { CmsStatusBar } from '@/components/ui/CmsStatusBar';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicInsights } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/media';

export function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const { data: articlesList = [], isLoading, isUsingFallback, refetch } = usePublicInsights();

  usePageMeta({
    title: 'Blog & Insights',
    description:
      'Articles, guides, and technology updates from HIDIG Technologies on software development, websites, cybersecurity, and digital growth.',
    path: '/blog',
  });

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(articlesList.map((a) => a.category)))],
    [articlesList],
  );

  const featuredArticle = articlesList.find((item) => item.featured) ?? articlesList[0];

  const filteredArticles = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return articlesList.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        article.title.toLowerCase().includes(normalized) ||
        article.excerpt.toLowerCase().includes(normalized) ||
        article.category.toLowerCase().includes(normalized);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query, articlesList]);

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="BLOG" label="Articles, Guides & Updates" />
            <h1 className="mt-5 type-display-lg text-text-primary max-w-3xl">
              Technology Guides, Updates &amp; Practical Advice.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-text-muted">
              Helpful articles from the HIDIG Technologies team on building reliable software,
              modern websites, security practices, and digital tools for growing organizations.
            </p>
          </Reveal>

          {featuredArticle && (
            <Reveal delay={0.05}>
              <Surface elevation="elevated" reticles padding="lg" className="mt-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {resolveMediaUrl(featuredArticle.coverImageUrl) && (
                    <div className="lg:col-span-5 aspect-[16/10] overflow-hidden rounded-[4px] border border-border-hairline bg-bg-primary">
                      <img
                        src={resolveMediaUrl(featuredArticle.coverImageUrl) || ''}
                        alt={featuredArticle.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={
                      resolveMediaUrl(featuredArticle.coverImageUrl)
                        ? 'lg:col-span-7'
                        : 'lg:col-span-8'
                    }
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-[2px] border border-silver/40 bg-bg-primary/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-silver-light">
                        Featured Article
                      </span>
                      <span className="font-mono text-xs text-silver">
                        {featuredArticle.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-text-muted">
                        <Clock className="h-3 w-3" />
                        {featuredArticle.readingTime}
                      </span>
                    </div>

                    <h2 className="mt-4 type-h1 text-text-primary">{featuredArticle.title}</h2>
                    <p className="mt-3 text-base leading-relaxed text-text-muted">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div
                    className={
                      resolveMediaUrl(featuredArticle.coverImageUrl)
                        ? 'lg:col-span-12 flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-4'
                        : 'lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4'
                    }
                  >
                    <span className="font-mono text-[11px] text-text-muted">
                      {featuredArticle.publishedLabel}
                    </span>
                    <Link
                      to={`/blog/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-2 rounded-[4px] border border-silver-light bg-text-primary px-5 py-2.5 text-sm font-medium text-bg-primary transition-colors hover:bg-silver-light"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Surface>
            </Reveal>
          )}
        </Container>
      </Section>

      <Section tone="secondary" spacing="lg">
        <Container size="wide">
          <CmsStatusBar
            isLoading={isLoading}
            isUsingFallback={isUsingFallback}
            onRetry={() => void refetch()}
            className="mb-6"
          />

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'rounded-[4px] border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
                    selectedCategory === cat
                      ? 'border-silver-light bg-surface text-text-primary'
                      : 'border-border-hairline bg-bg-primary/60 text-text-muted hover:border-border-strong',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-primary pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-silver-light focus:outline-none"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <Surface elevation="base" padding="lg" className="mt-10 text-center">
              <p className="text-base text-text-primary">No published articles yet.</p>
              <p className="mt-1 text-sm text-text-muted">
                Articles published by the HIDIG team in the Admin Portal appear here immediately.
              </p>
            </Surface>
          ) : (
            <div className="mt-10 divide-y divide-border-hairline border-y border-border-hairline">
              {filteredArticles.map((article) => {
                const coverSrc = resolveMediaUrl(article.coverImageUrl);
                return (
                  <article
                    key={article.slug}
                    className="group grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
                  >
                    {coverSrc ? (
                      <div className="lg:col-span-3 aspect-[16/10] overflow-hidden rounded-[4px] border border-border-hairline bg-bg-primary">
                        <img
                          src={coverSrc}
                          alt={article.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="lg:col-span-3 space-y-1">
                        <span className="font-mono text-xs uppercase tracking-[0.12em] text-silver">
                          {article.category}
                        </span>
                        <div className="flex items-center gap-2 text-xs text-text-muted">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{article.readingTime}</span>
                        </div>
                      </div>
                    )}

                    <div className="lg:col-span-7">
                      {coverSrc && (
                        <div className="mb-2 flex items-center gap-3 text-xs text-silver">
                          <span className="font-mono uppercase tracking-[0.12em]">
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-1 text-text-muted">
                            <Clock className="h-3.5 w-3.5" />
                            <span>{article.readingTime}</span>
                          </span>
                        </div>
                      )}
                      <Link to={`/blog/${article.slug}`}>
                        <h3 className="text-xl font-medium text-text-primary group-hover:text-silver-light transition-colors">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="lg:col-span-2 flex lg:justify-end">
                      <Link
                        to={`/blog/${article.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-silver-light hover:text-text-primary"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}
