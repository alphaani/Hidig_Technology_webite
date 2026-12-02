import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { processStages } from '@/data/processData';
import { cn } from '@/lib/cn';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = processStages[activeIndex];

  return (
    <Section id="process" tone="primary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="06" label="Our Process" />
              <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
                Seven Disciplined Stages from Discovery to Long-Term Support
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-silver-light hover:text-text-primary"
            >
              <span>Detailed Delivery Model</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        {/* Horizontal Interactive Timeline Rail */}
        <div className="mt-12">
          <div
            className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
            role="tablist"
            aria-label="Project Delivery Lifecycle"
          >
            {processStages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'group relative rounded-[4px] border p-4 text-left transition-colors cursor-pointer',
                    isActive
                      ? 'border-silver-light bg-surface text-text-primary'
                      : 'border-border-hairline bg-bg-secondary/60 text-text-muted hover:border-border-strong hover:text-silver-light',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-silver">
                      {stage.step}
                    </span>
                    <span
                      className={cn(
                        'h-1.5 w-6 rounded-full transition-colors',
                        isActive ? 'bg-silver-light' : 'bg-border-hairline',
                      )}
                    />
                  </div>
                  <div className="mt-3 text-sm font-medium">{stage.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Architectural Breakdown */}
          <Surface elevation="base" reticles padding="lg" className="mt-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                  Stage {currentStage.step} // {currentStage.title}
                </span>
                <h3 className="mt-3 type-h2 text-text-primary">{currentStage.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-text-muted">
                  {currentStage.summary}
                </p>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-border-hairline lg:pl-8 space-y-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    Core Activities
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {currentStage.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2.5 text-sm text-silver-light"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-silver-light" />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border-hairline pt-4 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-muted">
                    Primary Output
                  </span>
                  <span className="text-sm font-medium text-text-primary text-right">
                    {currentStage.deliverable}
                  </span>
                </div>
              </div>
            </div>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}

