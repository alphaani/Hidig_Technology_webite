import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Monitor, Smartphone, Tablet } from 'lucide-react';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { ProjectMockup } from '@/components/visuals/ProjectMockup';
import { type ProjectMockupVariant } from '@/data/projectsData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicProjects } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/media';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { data: projectsList = [] } = usePublicProjects();
  const project = projectsList.find((p) => p.slug === slug);
  const [galleryIndex, setGalleryIndex] = useState(0);

  usePageMeta({
    title: project ? project.title : 'Project Not Found',
    description: project
      ? project.shortDescription
      : 'Requested project could not be found.',
    path: `/portfolio/${slug}`,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const related = projectsList.filter((p) => p.slug !== project.slug).slice(0, 2);

  const gallerySlides: Array<{
    label: string;
    viewport: 'Desktop' | 'Tablet' | 'Mobile';
    variant: ProjectMockupVariant;
    caption: string;
  }> = [
    {
      label: '01 · Desktop Workspace',
      viewport: 'Desktop',
      variant: project.mockupVariant,
      caption: 'Primary desktop portal and clear navigation.',
    },
    {
      label: '02 · Mobile Experience',
      viewport: 'Mobile',
      variant: 'mobile-operations',
      caption: 'Easy-to-use layout designed for phones and tablets.',
    },
    {
      label: '03 · Reliability & Security',
      viewport: 'Tablet',
      variant: 'security-telemetry',
      caption: 'Safe data handling, backups, and access protection.',
    },
  ];

  const activeSlide = gallerySlides[galleryIndex] ?? gallerySlides[0];

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-silver hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Eyebrow index={project.category} label={project.dateLabel} />
              <h1 className="mt-5 type-display-lg text-text-primary">{project.title}</h1>
              <p className="mt-4 text-lg leading-relaxed text-text-muted">
                {project.overview}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-border-hairline py-5 sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                    Sector
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-text-primary">{project.industry}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                    Solution Type
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-text-primary">
                    {project.projectType}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                    Classification
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-silver-light">
                    {project.dateLabel}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <Surface elevation="base" padding="sm">
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {gallerySlides.map((slide, idx) => {
                    const isSelected = idx === galleryIndex;
                    const Icon =
                      slide.viewport === 'Mobile'
                        ? Smartphone
                        : slide.viewport === 'Tablet'
                          ? Tablet
                          : Monitor;
                    return (
                      <button
                        key={slide.label}
                        type="button"
                        onClick={() => setGalleryIndex(idx)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
                          isSelected
                            ? 'border-silver-light bg-surface-elevated text-text-primary'
                            : 'border-border-hairline bg-bg-primary text-text-muted hover:text-silver-light',
                        )}
                      >
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        <span>{slide.viewport}</span>
                      </button>
                    );
                  })}
                </div>

                {activeSlide.viewport === 'Desktop' && resolveMediaUrl(project.coverImageUrl) ? (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-border-hairline bg-bg-primary">
                    <img
                      src={resolveMediaUrl(project.coverImageUrl) || ''}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <ProjectMockup variant={activeSlide.variant} title={project.title} />
                )}

                <div className="mt-3 flex flex-col gap-1 px-1 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-[11px] text-silver">{activeSlide.label}</span>
                  <span>{activeSlide.caption}</span>
                </div>
              </Surface>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="secondary" spacing="md" hairlineBottom>
        <Container size="wide">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Surface elevation="base" padding="lg" className="lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                Operational Challenge
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted">{project.challenge}</p>
            </Surface>
            <Surface elevation="base" padding="lg" className="lg:col-span-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                Solution Architecture
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted">{project.solution}</p>
            </Surface>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                Key Deliverables
              </h3>
              <ul className="mt-4 space-y-2.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-silver-light">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                Technologies Used
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] border border-border-strong bg-bg-primary px-3 py-1.5 font-mono text-xs text-silver-light"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <LinkButton
                  to="/contact"
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request a Similar Solution
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="primary" spacing="md">
        <Container size="wide">
          <Eyebrow index="MORE WORK" label="Related Portfolio Items" />
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Surface key={item.slug} elevation="base" padding="md">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-medium text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{item.shortDescription}</p>
                <Link
                  to={`/portfolio/${item.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                >
                  <span>Inspect Project</span>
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
