import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePublicIndustries } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';

export function IndustriesSection() {
  const { data: industriesList } = usePublicIndustries();
  const [selectedId, setSelectedId] = useState(industriesList[0]?.id ?? 'education');
  const prefersReduced = useReducedMotion();

  const activeIndustry =
    industriesList.find((item) => item.id === selectedId) ?? industriesList[0];

  return (
    <Section id="industries" tone="secondary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="05" label="Industries We Serve" />
              <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
                Tailored Digital Solutions Across Ten Core Sectors
              </h2>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-silver-light hover:text-text-primary"
            >
              <span>Full Industry Overview</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive 10-Sector Selector */}
          <div
            className="lg:col-span-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1"
            role="tablist"
            aria-label="Industries served by Dayah Technologies"
          >
            {industriesList.map((industry) => {
              const isSelected = industry.id === activeIndustry.id;
              return (
                <button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(industry.id)}
                  className={cn(
                    'flex items-center justify-between rounded-[4px] border px-4 py-3 text-left transition-colors cursor-pointer',
                    isSelected
                      ? 'border-silver/50 bg-surface text-text-primary'
                      : 'border-border-hairline bg-bg-primary/40 text-text-muted hover:border-border-strong hover:text-silver-light',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-silver/70">
                      {industry.index}
                    </span>
                    <span className="text-sm font-medium">{industry.name}</span>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-3.5 w-3.5 transition-opacity',
                      isSelected ? 'opacity-100 text-silver-light' : 'opacity-0',
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Dynamic Industry Specification Stage */}
          <div className="lg:col-span-7">
            <Surface elevation="elevated" reticles padding="lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndustry.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="flex items-center justify-between border-b border-border-hairline pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                      Sector {activeIndustry.index} // {activeIndustry.name}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted">
                      Interactive Brief
                    </span>
                  </div>

                  <h3 className="mt-6 type-h2 text-text-primary">{activeIndustry.headline}</h3>
                  <p className="mt-3 text-base leading-relaxed text-text-muted">
                    {activeIndustry.summary}
                  </p>

                  <div className="mt-7 border-t border-border-hairline pt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                      Key Challenges Addressed
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeIndustry.challengesSolved.map((challenge) => (
                        <li
                          key={challenge}
                          className="flex items-start gap-2.5 text-sm text-silver-light"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-silver"
                            aria-hidden="true"
                          />
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-hairline pt-5">
                    <div className="flex flex-wrap gap-2">
                      {activeIndustry.recommendedServices.map((service) => (
                        <span
                          key={service}
                          className="rounded-[2px] border border-border-hairline bg-bg-primary/60 px-2.5 py-1 font-mono text-[11px] text-silver"
                        >
                          {service}
                        </span>
                      ))}
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-silver-light"
                    >
                      <span>Discuss a {activeIndustry.name} Project</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Surface>
          </div>
        </div>
      </Container>
    </Section>
  );
}

