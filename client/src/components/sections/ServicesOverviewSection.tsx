import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { usePublicServices } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';

/**
 * Showcases all 8 HIDIG Technologies service lines using two contrasting layouts:
 * - Interactive split spotlight for Core Engineering & Design (01–04)
 * - Structured 2-column specification index for Infrastructure, Security & Growth (05–08)
 */
export function ServicesOverviewSection() {
  const { data: servicesList } = usePublicServices();

  const coreServices = servicesList.slice(0, 4);
  const infraServices = servicesList.slice(4);

  const [selectedSlug, setSelectedSlug] = useState(coreServices[0]?.slug ?? 'software-development');
  const activeCore =
    coreServices.find((s) => s.slug === selectedSlug) ?? coreServices[0];
  const ActiveIcon = activeCore?.icon;

  return (
    <Section id="services" tone="secondary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="02" label="Our Services" />
              <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
                Core Technology Disciplines Built for Real Organizations
              </h2>
            </div>
            <LinkButton
              to="/services"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Explore All Services
            </LinkButton>
          </div>
        </Reveal>

        {/* PART A: Interactive Core Engineering & Design Spotlight (01–04) */}
        {activeCore && ActiveIcon && (
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col divide-y divide-border-hairline border-y border-border-hairline">
              {coreServices.map((service) => {
                const Icon = service.icon;
                const isSelected = service.slug === activeCore.slug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => setSelectedSlug(service.slug)}
                    className={cn(
                      'group flex items-start justify-between gap-4 px-4 py-5 text-left transition-colors cursor-pointer',
                      isSelected ? 'bg-surface' : 'hover:bg-bg-primary/40',
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          'mt-0.5 font-mono text-xs',
                          isSelected ? 'text-silver-light' : 'text-text-muted',
                        )}
                      >
                        {service.index}
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className={cn(
                              'h-4 w-4',
                              isSelected ? 'text-silver-light' : 'text-silver/70',
                            )}
                            aria-hidden="true"
                          />
                          <span className="text-base font-medium text-text-primary">
                            {service.title}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-text-muted line-clamp-2">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={cn(
                        'mt-1 h-4 w-4 shrink-0 transition-transform',
                        isSelected
                          ? 'text-silver-light translate-x-0.5'
                          : 'text-text-muted/50 group-hover:translate-x-0.5',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="h-full flex flex-col justify-between rounded-[6px] border border-border-strong bg-bg-primary p-6 sm:p-8 lg:p-10">
                <div>
                  <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                    <div className="flex items-center gap-3">
                      <ActiveIcon className="h-5 w-5 text-silver-light" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-silver">
                        {activeCore.index} · {activeCore.category}
                      </span>
                    </div>
                    <Link
                      to={`/services/${activeCore.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-silver-light hover:text-text-primary"
                    >
                      <span>View Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <h3 className="mt-6 type-h2 text-text-primary">{activeCore.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-text-muted">
                    {activeCore.intro}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeCore.whatWeProvide.map((item) => (
                      <div
                        key={item}
                        className="border-l border-border-strong pl-3 text-sm text-silver-light"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-5">
                  <div className="flex flex-wrap gap-2">
                    {activeCore.technologies.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-border-hairline bg-bg-secondary px-2.5 py-1 font-mono text-[11px] text-silver"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <LinkButton
                    to={`/services/${activeCore.slug}`}
                    variant="subtle"
                    size="sm"
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    Learn More
                  </LinkButton>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PART B: Infrastructure, Support, Cybersecurity & AI Grid */}
        {infraServices.length > 0 && (
        <div className="mt-14">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-silver">
            IT Support, Networking &amp; CCTV, Cybersecurity, Marketing &amp; AI
          </p>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {infraServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex items-start justify-between gap-4 rounded-[6px] border border-border-hairline bg-bg-primary p-6 transition-all hover:border-border-strong hover:bg-surface/60"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-border-hairline bg-surface/70 text-silver-light">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[11px] text-silver/70">
                          {service.index}
                        </span>
                        <h3 className="text-base font-medium text-text-primary group-hover:text-silver-light">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm text-text-muted">{service.shortDescription}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-silver-light"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
        )}
      </Container>
    </Section>
  );
}
