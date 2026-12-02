import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { processStages } from '@/data/processData';
import { usePageMeta } from '@/hooks/usePageMeta';

export function ProcessPage() {
  usePageMeta({
    title: 'Our Process',
    description:
      'Explore Dayah Technologies’ seven-stage delivery lifecycle: Discovery, Strategy, Design, Development, Testing, Deployment, and ongoing Support.',
    path: '/process',
  });

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow index="OUR PROCESS" label="Project Delivery Lifecycle" />
              <h1 className="mt-5 type-display-lg text-text-primary">
                Seven Disciplined Stages. Predictable Execution.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-text-muted">
                Every software system, digital platform, and infrastructure rollout follows a
                transparent lifecycle with clear checkpoints, documented deliverables, and
                accountability.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <LinkButton
                to="/contact"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Begin Stage 01: Discovery
              </LinkButton>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="secondary" spacing="lg">
        <Container size="wide">
          <div className="space-y-6">
            {processStages.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.03}>
                <Surface elevation="base" reticles padding="lg">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-2">
                      <span className="font-mono text-3xl font-semibold text-silver/45">
                        {stage.step}
                      </span>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                        Stage {stage.step}
                      </p>
                    </div>

                    <div className="lg:col-span-4">
                      <h2 className="type-h2 text-text-primary">{stage.title}</h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                        {stage.summary}
                      </p>
                    </div>

                    <div className="lg:col-span-4 lg:border-l lg:border-border-hairline lg:pl-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                        Key Activities
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {stage.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-start gap-2 text-sm text-silver-light"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-silver" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
                        Output
                      </span>
                      <p className="mt-1 text-sm font-medium text-text-primary">
                        {stage.deliverable}
                      </p>
                    </div>
                  </div>
                </Surface>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}

