import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { experienceCapabilities } from '@/data/experienceData';
import { processStages } from '@/data/processData';
import { usePageMeta } from '@/hooks/usePageMeta';

export function ExperiencePage() {
  usePageMeta({
    title: 'Our Experience',
    description:
      'HIDIG Technologies team capabilities across university management systems, business software, mobile & web apps, databases, digital platforms, and creative design.',
    path: '/experience',
  });

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow index="OUR EXPERIENCE" label="Technical Capabilities" />
              <h1 className="mt-5 type-display-lg text-text-primary">
                Proven Capability Across Software, Databases &amp; Design.
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-text-muted">
                Our team brings practical experience building academic systems, business software,
                mobile and web platforms, relational databases, and creative visual deliverables.
                Confirmed client deployments are showcased only with explicit client permission.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <LinkButton
                to="/portfolio"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                View Portfolio
              </LinkButton>
            </div>
          </div>
        </Container>
      </Section>

      {/* Six Core Experience Domains */}
      <Section tone="light" spacing="lg" hairlineBottom className="bg-white">
        <Container size="wide">
          <Reveal>
            <Eyebrow index="CAPABILITIES" label="Six Core Practice Areas" tone="light" />
            <h2 className="mt-4 type-h1 text-light-ink max-w-2xl">
              Where Our Team Delivers Measurable Value
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {experienceCapabilities.map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-[4px] border border-light-ink/12 bg-light-bg p-7"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-light-muted">
                    {item.index} //
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-light-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-light-muted">{item.summary}</p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-light-ink/10 pt-4">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-light-ink">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-light-ink" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* How We Execute Projects */}
      <Section tone="secondary" spacing="lg">
        <Container size="wide">
          <Reveal>
            <Eyebrow index="DELIVERY" label="Structured Execution" />
            <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
              How Every Project Moves From Concept to Support
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processStages.slice(0, 4).map((stage) => (
              <Surface key={stage.step} elevation="base" padding="md">
                <span className="font-mono text-xs text-silver">{stage.step} //</span>
                <h3 className="mt-2 text-lg font-medium text-text-primary">{stage.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">{stage.summary}</p>
              </Surface>
            ))}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}
