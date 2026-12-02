import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { ProjectMockup } from '@/components/visuals/ProjectMockup';
import { processStages } from '@/data/processData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicProjects, usePublicServices } from '@/hooks/usePublicCms';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const { data: servicesList = [] } = usePublicServices();
  const { data: projectsList = [] } = usePublicProjects();
  const service = servicesList.find((s) => s.slug === slug);

  usePageMeta({
    title: service ? service.title : 'Service Not Found',
    description: service
      ? service.shortDescription
      : 'Requested service specification could not be found.',
    path: `/services/${slug}`,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const Icon = service.icon;
  const relatedProjects = projectsList
    .filter((proj) =>
      proj.technologies.some((t) =>
        service.technologies.some((st) => st.toLowerCase().includes(t.toLowerCase())),
      ),
    )
    .slice(0, 2);
  const displayedProjects =
    relatedProjects.length > 0 ? relatedProjects : projectsList.slice(0, 2);

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-silver hover:text-text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow index={service.index} label={service.category} />
              <div className="mt-5 flex items-start gap-4 sm:items-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-border-strong bg-surface text-silver-light">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h1 className="type-display-lg text-text-primary">{service.title}</h1>
              </div>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
                {service.intro}
              </p>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <LinkButton
                to="/contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Request This Service
              </LinkButton>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="light" spacing="md" hairlineBottom className="bg-white">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-[4px] border border-light-ink/15 bg-light-bg p-7">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                    Challenges We Address
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-light-ink">
                    {service.problemSolved}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal delay={0.05}>
                <h2 className="type-h2 text-light-ink">Solutions &amp; Deliverables</h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.whatWeProvide.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-[4px] border border-light-ink/12 bg-light-bg p-4 text-sm text-light-ink"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-light-ink" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 border-t border-light-ink/12 pt-8">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                      Key Capabilities
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-light-muted">
                      {service.keyFeatures.map((feat) => (
                        <li key={feat}>— {feat}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                      Client Benefits
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-light-muted">
                      {service.benefits.map((benefit) => (
                        <li key={benefit}>— {benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <div className="border-t border-light-ink/12 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                  Technologies &amp; Standards
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-light-ink/15 bg-light-bg px-3 py-1 font-mono text-xs text-light-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="secondary" spacing="md" hairlineBottom>
        <Container size="wide">
          <Eyebrow index="PROCESS" label="Delivery Approach" />
          <div className="mt-6 grid grid-cols-1 gap-px border border-border-hairline bg-border-hairline sm:grid-cols-2 lg:grid-cols-4">
            {processStages.slice(0, 4).map((stage) => (
              <div key={stage.step} className="bg-bg-primary p-5">
                <span className="font-mono text-xs text-silver">{stage.step} //</span>
                <h3 className="mt-2 text-base font-medium text-text-primary">{stage.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{stage.summary}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="primary" spacing="md" hairlineBottom>
        <Container size="wide">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow index="PORTFOLIO" label="Related Reference Builds" />
              <h2 className="mt-3 type-h2 text-text-primary">Related Projects</h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-silver-light hover:text-text-primary"
            >
              <span>Full Portfolio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {displayedProjects.map((project) => (
              <Surface key={project.slug} elevation="base" padding="md">
                <ProjectMockup variant={project.mockupVariant} title={project.title} />
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] text-text-muted">{project.dateLabel}</span>
                </div>
                <h3 className="mt-2 text-lg font-medium text-text-primary">{project.title}</h3>
                <p className="mt-1.5 text-sm text-text-muted">{project.shortDescription}</p>
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                >
                  <span>Project Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Surface>
            ))}
          </div>
        </Container>
      </Section>

      {service.faqs.length > 0 && (
        <Section tone="secondary" spacing="md">
          <Container size="narrow">
            <Eyebrow index="FAQ" label="Common Questions" />
            <div className="mt-6 divide-y divide-border-hairline border-y border-border-hairline">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="py-5">
                  <h3 className="text-base font-medium text-text-primary">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">{faq.answer}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <CtaSection />
    </PageTransition>
  );
}
