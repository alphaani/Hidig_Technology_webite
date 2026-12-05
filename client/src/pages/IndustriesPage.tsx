import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicIndustries, usePublicServices } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';

export function IndustriesPage() {
  const [selectedId, setSelectedId] = useState<string>('all');
  const { data: industriesList = [] } = usePublicIndustries();
  const { data: servicesList = [] } = usePublicServices();

  usePageMeta({
    title: 'Industries We Serve',
    description:
      'Discover how HIDIG Technologies partners with organizations and delivers tailored digital systems across key industries and sectors.',
    path: '/industries',
  });

  const visibleIndustries =
    selectedId === 'all'
      ? industriesList
      : industriesList.filter((item) => item.id === selectedId);

  const findServiceSlug = (title: string) =>
    servicesList.find((s) => s.title.toLowerCase() === title.toLowerCase())?.slug;

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="INDUSTRIES" label="Sector Capabilities" />
            <h1 className="mt-5 type-display-lg text-text-primary max-w-3xl">
              Technology Solutions Shaped Around Real Sector Workflows.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-text-muted">
              Every industry carries distinct regulatory, operational, and user experience
              demands. Filter below to inspect how we support each sector.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedId('all')}
              className={cn(
                'rounded-[4px] border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
                selectedId === 'all'
                  ? 'border-silver-light bg-surface text-text-primary'
                  : 'border-border-hairline bg-bg-secondary text-text-muted hover:border-border-strong',
              )}
            >
              All Sectors ({industriesList.length})
            </button>
            {industriesList.map((industry) => (
              <button
                key={industry.id}
                type="button"
                onClick={() => setSelectedId(industry.id)}
                className={cn(
                  'rounded-[4px] border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
                  selectedId === industry.id
                    ? 'border-silver-light bg-surface text-text-primary'
                    : 'border-border-hairline bg-bg-secondary text-text-muted hover:border-border-strong',
                )}
              >
                {industry.name}
              </button>
            ))}
          </div>

          <div className="mt-10 space-y-6">
            {visibleIndustries.length === 0 ? (
              <Surface elevation="base" reticles padding="lg">
                <div className="flex items-start gap-3.5">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-silver" aria-hidden="true" />
                  <div>
                    <h2 className="text-base font-medium text-text-primary">
                      No Partner Industries Listed Yet
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                      Published partner industries and sectors from the Admin Portal will appear
                      here automatically.
                    </p>
                  </div>
                </div>
              </Surface>
            ) : (
              visibleIndustries.map((industry) => (
              <Surface key={industry.id} elevation="base" reticles padding="lg">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                      {industry.index} // {industry.name}
                    </span>
                    <h2 className="mt-3 type-h2 text-text-primary">{industry.headline}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {industry.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-7 lg:border-l lg:border-border-hairline lg:pl-8 flex flex-col justify-between gap-6">
                    {industry.challengesSolved.length > 0 && (
                      <div>
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                          Operational Challenges Addressed
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {industry.challengesSolved.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-silver-light"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-4">
                      <div className="flex flex-wrap gap-2">
                        {industry.recommendedServices.map((serviceName) => {
                          const slug = findServiceSlug(serviceName);
                          return slug ? (
                            <Link
                              key={serviceName}
                              to={`/services/${slug}`}
                              className="rounded-[2px] border border-border-strong bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-silver-light hover:border-silver-light"
                            >
                              {serviceName}
                            </Link>
                          ) : (
                            <span
                              key={serviceName}
                              className="rounded-[2px] border border-border-hairline bg-bg-primary px-2.5 py-1 font-mono text-[11px] text-silver"
                            >
                              {serviceName}
                            </span>
                          );
                        })}
                      </div>
                      <Link
                        to="/contact"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-silver-light"
                      >
                        <span>Discuss a {industry.name} Solution</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </Surface>
              ))
            )}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}

