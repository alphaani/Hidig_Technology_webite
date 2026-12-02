import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProjectMockup } from '@/components/visuals/ProjectMockup';
import { usePublicProjects } from '@/hooks/usePublicCms';
import { resolveMediaUrl } from '@/lib/media';

export function FeaturedPortfolioSection() {
  const { data: projectsList } = usePublicProjects();
  const featured = projectsList.filter((p) => p.featured);
  const flagship = featured[0] ?? projectsList[0];
  const secondary = featured.slice(1, 3);

  return (
    <Section id="featured-work" tone="light" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="04" label="Featured Work" tone="light" />
              <h2 className="mt-4 type-h1 text-light-ink max-w-2xl">
                Software Systems, Mobile Apps, Websites &amp; Creative Work
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-light-muted">
                Selected sample concepts and studio capabilities showing what HIDIG Technologies
                designs and builds for schools, businesses, and organizations.
              </p>
            </div>
            <LinkButton
              to="/portfolio"
              variant="ink"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View Full Portfolio
            </LinkButton>
          </div>
        </Reveal>

        {/* Flagship Horizontal Case Study */}
        {flagship && (
          <Reveal delay={0.05}>
            <div className="mt-10 overflow-hidden rounded-[4px] border border-light-ink/12 bg-white shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[#071629] p-6 sm:p-8 flex items-center">
                  {resolveMediaUrl(flagship.coverImageUrl) ? (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-white/10">
                      <img
                        src={resolveMediaUrl(flagship.coverImageUrl) || ''}
                        alt={flagship.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <ProjectMockup
                      variant={flagship.mockupVariant}
                      title={flagship.title}
                      className="w-full"
                    />
                  )}
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-light-muted">
                        {flagship.category}
                      </span>
                      <span className="rounded-[2px] border border-light-ink/15 bg-light-bg px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-light-ink">
                        {flagship.dateLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 type-h2 text-light-ink">{flagship.title}</h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-light-muted">
                      {flagship.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {flagship.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-light-ink/15 bg-light-bg px-2.5 py-1 font-mono text-[11px] text-light-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 border-t border-light-ink/12 pt-5 flex items-center justify-between">
                    <span className="text-xs text-light-muted">{flagship.industry}</span>
                    <Link
                      to={`/portfolio/${flagship.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-light-ink hover:underline"
                    >
                      <span>Project Details</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Secondary Asymmetric Pair */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {secondary.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={0.08 + index * 0.05}
              className={index === 0 ? 'lg:col-span-5' : 'lg:col-span-7'}
            >
              <div className="h-full flex flex-col justify-between rounded-[4px] border border-light-ink/12 bg-white p-6 shadow-sm">
                <div>
                  {resolveMediaUrl(project.coverImageUrl) ? (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-light-ink/12 bg-[#071629]">
                      <img
                        src={resolveMediaUrl(project.coverImageUrl) || ''}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <ProjectMockup
                      variant={project.mockupVariant}
                      title={project.title}
                    />
                  )}
                  <div className="mt-6 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-light-muted">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-light-muted">
                      {project.dateLabel}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-medium text-light-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-light-muted">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-light-ink/12 pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-light-ink/15 bg-light-bg px-2 py-0.5 font-mono text-[11px] text-light-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-light-ink hover:underline"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
