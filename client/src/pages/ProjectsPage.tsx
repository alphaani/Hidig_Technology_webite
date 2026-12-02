import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { CmsStatusBar } from '@/components/ui/CmsStatusBar';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { ProjectMockup } from '@/components/visuals/ProjectMockup';
import { projectCategories, type ProjectCategory } from '@/data/projectsData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicProjects } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/media';

export function ProjectsPage() {
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const { data: projectsList = [], isLoading, isUsingFallback, refetch } = usePublicProjects();

  usePageMeta({
    title: 'Portfolio',
    description:
      'Explore HIDIG Technologies projects across Software Systems, Mobile Applications, Websites, Creative Designs, and AI & Technology.',
    path: '/portfolio',
  });

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projectsList.filter((project) => {
      const matchesCat = category === 'All' || project.category === category;
      const matchesQuery =
        !normalized ||
        project.title.toLowerCase().includes(normalized) ||
        project.shortDescription.toLowerCase().includes(normalized) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalized));
      return matchesCat && matchesQuery;
    });
  }, [category, query, projectsList]);

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="PORTFOLIO" label="Our Work" />
            <h1 className="mt-5 type-display-lg text-text-primary max-w-3xl">
              Software Systems, Websites, Mobile Apps &amp; Creative Designs.
            </h1>
            <p className="mt-4 max-w-2xl text-base text-text-muted">
              Explore our project concepts and studio work across five core areas. Confirmed client
              deployments are published with client permission.
            </p>
          </Reveal>

          <CmsStatusBar
            isLoading={isLoading}
            isUsingFallback={isUsingFallback}
            onRetry={() => void refetch()}
            className="mt-6"
          />

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={cn(
                    'rounded-[4px] border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
                    category === cat
                      ? 'border-silver-light bg-surface text-text-primary'
                      : 'border-border-hairline bg-bg-secondary text-text-muted hover:border-border-strong',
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
                placeholder="Search projects or technologies..."
                aria-label="Search projects"
                className="h-10 w-full rounded-[4px] border border-border-hairline bg-bg-secondary pl-9 pr-3 text-sm text-text-primary placeholder:text-text-muted focus:border-silver-light focus:outline-none"
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <Surface elevation="subtle" padding="lg" className="mt-10 text-center">
              <p className="text-base text-text-primary">No matching projects found.</p>
              <p className="mt-1 text-sm text-text-muted">
                Try clearing the search query or selecting another category.
              </p>
            </Surface>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <Surface
                  key={project.slug}
                  elevation="base"
                  padding="md"
                  className="flex flex-col justify-between"
                >
                  <div>
                    {resolveMediaUrl(project.coverImageUrl) ? (
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-border-hairline bg-bg-primary">
                        <img
                          src={resolveMediaUrl(project.coverImageUrl) || ''}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <ProjectMockup variant={project.mockupVariant} title={project.title} />
                    )}
                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                        {project.category}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-muted">
                        {project.dateLabel}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-medium text-text-primary">{project.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-hairline pt-4 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-border-hairline px-2 py-0.5 font-mono text-[11px] text-text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Surface>
              ))}
            </div>
          )}
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}
