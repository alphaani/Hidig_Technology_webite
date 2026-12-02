import { PageTransition } from '@/components/motion/MotionPrimitives';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'When you submit a project inquiry or general career application through our website, we collect only the contact details and message content you voluntarily provide (such as your name, email address, optional phone number, company name, and project description).',
  },
  {
    title: '2. How We Use Information',
    body: 'Submitted details are used solely to review your inquiry, prepare technical proposals, communicate regarding potential or active engagements, and maintain secure administrative records.',
  },
  {
    title: '3. Data Protection & Security',
    body: 'We implement industry-standard safeguards including HTTPS transport encryption, schema validation, parameterized database queries, rate limiting, and role-based administrative access controls. We never sell or rent personal contact details to third parties.',
  },
  {
    title: '4. Cookies & Technical Telemetry',
    body: 'Essential security and session cookies are used strictly for authenticated administrative sessions and platform protection.',
  },
  {
    title: '5. Your Rights & Contact',
    body: 'You may request access to, correction of, or deletion of your submitted inquiry records at any time through our official contact channel configured in the Admin Settings.',
  },
];

export function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'Privacy Policy outlining how HIDIG Technologies handles website inquiry data, security safeguards, and user rights.',
    path: '/privacy-policy',
  });

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay>
        <Container size="narrow">
          <Eyebrow index="LEGAL" label="Privacy Notice" />
          <h1 className="mt-5 type-display-lg text-text-primary">Privacy Policy</h1>
          <p className="mt-4 text-sm text-text-muted">
            HIDIG Technologies respects your privacy and handles inquiry information responsibly.
          </p>

          <Surface elevation="base" padding="lg" className="mt-10 space-y-8">
            {sections.map((sec) => (
              <section key={sec.title} className="space-y-2">
                <h2 className="text-lg font-medium text-text-primary">{sec.title}</h2>
                <p className="text-sm leading-relaxed text-text-muted">{sec.body}</p>
              </section>
            ))}
          </Surface>
        </Container>
      </Section>
    </PageTransition>
  );
}

