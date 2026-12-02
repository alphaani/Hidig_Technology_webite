import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Clock, Search } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { CmsStatusBar } from '@/components/ui/CmsStatusBar';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import {
  insightCategories,
  type InsightCategory,
} from '@/data/insightsData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicInsights } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';

export function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | InsightCategory>('All');
  const [query, setQuery] = useState('');
  const { data: articlesList = [], isLoading, isUsingFallback, refetch } = usePublicInsights();

  usePageMeta({
    title: 'Insights & Blog',
    description:
      'Technical articles and perspectives from Dayah Technologies on software engineering, digital transformation, cybersecurity, UI/UX, and automation.',
    path: '/insights',
  });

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
            <Eyebrow index="INSIGHTS" label="Engineering & Technology Perspectives" />
            <h1 className="mt-5 type-display-lg text-text-primary max-w-3xl">
              Architectural Notes, Guides &amp; Industry Thinking.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-text-muted">
              Practical perspectives on building reliable software systems, securing modern
              platforms, and structuring digital operations. Sample articles below are structured
              for management in the Admin Dashboard.
            </p>
          </Reveal>

          {/* Featured Editorial Spotlight */}
          {featuredArticle && (
            <Reveal delay={0.05}>
              <Surface elevation="elevated" reticles padding="lg" className="mt-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-8">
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

                  <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-4">
                    <span className="font-mono text-[11px] text-text-muted">
                      {featuredArticle.publishedLabel}
                    </span>
                    <Link
                      to={`/insights/${featuredArticle.slug}`}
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

          {/* Search & Category Filter */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {insightCategories.map((cat) => (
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
                placeholder="Search insights..."
                aria-label="Search insights"
                className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-primary pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-silver-light focus:outline-none"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <Surface elevation="base" padding="lg" className="mt-10 text-center">
              <p className="text-base text-text-primary">No matching articles found.</p>
              <p className="mt-1 text-sm text-text-muted">
                Clear your search filter or choose another topic.
              </p>
            </Surface>
          ) : (
            <div className="mt-10 divide-y divide-border-hairline border-y border-border-hairline">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group grid grid-cols-1 gap-4 py-8 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-3 space-y-1">
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-silver">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-2 text-xs text-text-muted">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{article.readingTime}</span>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <Link to={`/insights/${article.slug}`}>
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
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-silver-light hover:text-text-primary"
                    >
                      <span>Read</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}

