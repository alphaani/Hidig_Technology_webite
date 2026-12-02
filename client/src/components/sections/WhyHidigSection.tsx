import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { whyChooseHidigPoints } from '@/data/experienceData';

export function WhyHidigSection() {
  return (
    <Section tone="secondary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow index="WHY HIDIG" label="Why Choose HIDIG Technologies" />
              <h2 className="mt-5 type-display-lg text-text-primary">
                Built for Trust, Execution &amp; Lasting Value.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-text-muted">
                From university systems and government institutions to commercial businesses, clients
                choose HIDIG Technologies for dependable technical craftsmanship and responsive local
                and remote support.
              </p>
              <div className="mt-8">
                <LinkButton
                  to="/about"
                  variant="secondary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  About HIDIG Technologies
                </LinkButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-border-hairline border-y border-border-hairline">
              {whyChooseHidigPoints.map((point, idx) => (
                <Reveal key={point.index} delay={idx * 0.04}>
                  <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline">
                    <div className="sm:col-span-2">
                      <span className="font-mono text-xs font-semibold text-silver">
                        {point.index}
                      </span>
                    </div>
                    <div className="sm:col-span-4">
                      <h3 className="text-base font-medium text-text-primary">{point.title}</h3>
                    </div>
                    <div className="sm:col-span-6">
                      <p className="text-sm leading-relaxed text-text-muted">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
