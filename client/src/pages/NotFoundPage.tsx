import { ArrowLeft } from 'lucide-react';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { LinkButton } from '@/components/ui/Button';
import { PageTransition } from '@/components/motion/MotionPrimitives';

export function NotFoundPage() {
  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay>
        <Container size="narrow">
          <Eyebrow index="404" label="Route Not Found" />
          <h1 className="mt-5 type-display-lg text-text-primary">
            This page does not exist.
          </h1>
          <p className="mt-4 text-base text-text-muted">
            The requested path could not be matched within the HIDIG Technologies website.
          </p>
          <div className="mt-8">
            <LinkButton
              to="/"
              variant="primary"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Return Home
            </LinkButton>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}

