import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { CreativeShowcaseVisual } from '@/components/visuals/CreativeShowcaseVisual';
import { creativeSolutionsData } from '@/data/servicesData';
import { cn } from '@/lib/cn';

export function CreativeSolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = creativeSolutionsData[activeIndex] ?? creativeSolutionsData[0];

  return (
    <Section id="creative-solutions" tone="light" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="CREATIVE STUDIO" label="Creative and Design Solutions" tone="light" />
              <h2 className="mt-4 type-h1 text-light-ink max-w-2xl">
                Architecture, 3D Visualization, Motion &amp; Visual Storytelling
              </h2>
              <p className="mt-3 max-w-2xl text-base text-light-muted">
                Beyond software engineering, HIDIG Technologies houses a multidisciplinary design
                studio producing spatial visualizations, 3D renders, animation, video editing, and
                executive presentation collateral.
              </p>
            </div>
            <LinkButton
              to="/contact"
              variant="ink"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Discuss a Creative Project
            </LinkButton>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Studio Discipline Selector */}
          <div className="lg:col-span-5 divide-y divide-light-ink/12 border-y border-light-ink/12">
            {creativeSolutionsData.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex w-full items-center justify-between gap-4 px-3 py-4 text-left transition-colors cursor-pointer',
                    isSelected ? 'bg-white' : 'hover:bg-white/60',
                  )}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={cn(
                        'font-mono text-xs',
                        isSelected ? 'font-semibold text-light-ink' : 'text-light-muted',
                      )}
                    >
                      {item.index}
                    </span>
                    <div>
                      <p
                        className={cn(
                          'text-sm sm:text-base font-medium',
                          isSelected ? 'text-light-ink' : 'text-light-ink/80',
                        )}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-light-muted">{item.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-opacity',
                      isSelected ? 'opacity-100 text-light-ink' : 'opacity-0',
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Project-Style Visual Plate */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-light-ink/12 bg-white p-6 sm:p-8 shadow-sm">
              <CreativeShowcaseVisual
                type={current.visualType}
                title={current.title}
              />

              <div className="mt-6">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-light-muted">
                  {current.index} · {current.subtitle}
                </span>
                <h3 className="mt-2 type-h2 text-light-ink">{current.title}</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-light-muted">
                  {current.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-light-ink/10 pt-4">
                  {current.deliverables.map((del) => (
                    <span
                      key={del}
                      className="rounded-[2px] border border-light-ink/15 bg-light-bg px-2.5 py-1 font-mono text-[11px] text-light-ink"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
