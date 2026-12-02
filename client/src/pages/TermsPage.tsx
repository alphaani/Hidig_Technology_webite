import { PageTransition } from '@/components/motion/MotionPrimitives';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';

const clauses = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing the HIDIG Technologies website, you agree to use this platform lawfully and refrain from unauthorized access attempts or interference with service availability.',
  },
  {
    title: '2. Intellectual Property',
    body: 'All HIDIG Technologies brand marks, geometric emblems, visual systems, and original website content remain the intellectual property of HIDIG Technologies unless transferred under a written client agreement.',
  },
  {
    title: '3. Reference & Architecture Showcases',
    body: 'Portfolio showcases labeled as reference architectures illustrate technical and creative design capabilities. Confirmed client deployments are displayed only with client permission.',
  },
  {
    title: '4. Client Engagement Agreements',
    body: 'Formal project scopes, deliverables, timelines, intellectual property transfer, and support agreements are governed by dedicated written contracts signed by both parties.',
  },
  {
    title: '5. Limitation of Liability',
    body: 'Information on this public website is provided for general informational purposes. HIDIG Technologies makes no warranties regarding uninterrupted availability of informational web pages.',
  },
];

export function TermsPage() {
  usePageMeta({
    title: 'Terms & Conditions',
    description:
      'Terms and Conditions governing use of the HIDIG Technologies website and reference materials.',
    path: '/terms',
  });

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay>
        <Container size="narrow">
          <Eyebrow index="LEGAL" label="Terms of Use" />
          <h1 className="mt-5 type-display-lg text-text-primary">Terms &amp; Conditions</h1>
          <p className="mt-4 text-sm text-text-muted">
            Terms of use governing access to HIDIG Technologies web services and digital content.
          </p>

          <Surface elevation="base" padding="lg" className="mt-10 space-y-8">
            {clauses.map((clause) => (
              <section key={clause.title} className="space-y-2">
                <h2 className="text-lg font-medium text-text-primary">{clause.title}</h2>
                <p className="text-sm leading-relaxed text-text-muted">{clause.body}</p>
              </section>
            ))}
          </Surface>
        </Container>
      </Section>
    </PageTransition>
  );
}

