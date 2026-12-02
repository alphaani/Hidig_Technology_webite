import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { LinkButton } from '@/components/ui/Button';
import { Surface } from '@/components/ui/Surface';
import { PageTransition } from '@/components/motion/MotionPrimitives';

interface PhaseStubPageProps {
  title: string;
  phaseLabel: string;
  description: string;
}

export function PhaseStubPage({
  title,
  phaseLabel,
  description,
}: PhaseStubPageProps) {
  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay>
        <Container size="narrow">
          <Surface elevation="base" reticles padding="lg">
            <Eyebrow index={phaseLabel} label="Route Reserved" />
            <h1 className="mt-5 type-h1 text-text-primary">{title}</h1>
            <p className="mt-4 text-base leading-relaxed text-text-muted">{description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton
                to="/"
                variant="primary"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                Back to Homepage
              </LinkButton>
              <LinkButton
                to="/design-system"
                variant="secondary"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Design System
              </LinkButton>
            </div>
          </Surface>
        </Container>
      </Section>
    </PageTransition>
  );
}

