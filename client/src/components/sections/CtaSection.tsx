import { ArrowRight, MessageSquare } from 'lucide-react';
import { HidigEmblem } from '@/components/brand/HidigLogo';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { DEFAULT_SITE_CONFIG, usePublicSettings } from '@/hooks/usePublicCms';

export function CtaSection() {
  const { data: siteConfig } = usePublicSettings();
  const headline = siteConfig?.ctaHeadline ?? DEFAULT_SITE_CONFIG.ctaHeadline;
  const description = siteConfig?.ctaDescription ?? DEFAULT_SITE_CONFIG.ctaDescription;

  return (
    <Section tone="primary" spacing="lg" hairlineTop>
      <Container size="wide">
        <Reveal>
          <div className="relative overflow-hidden rounded-[4px] border border-border-strong bg-bg-secondary px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-14 opacity-[0.06] hidden md:block"
            >
              <HidigEmblem className="h-72 w-72" />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <Eyebrow index="NEXT STEP" label="Start a Conversation" />
                <h2 className="mt-5 type-display-lg text-text-primary">{headline}</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
                  {description}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
                <LinkButton
                  to="/contact"
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Contact Our Team
                </LinkButton>
                <LinkButton
                  to="/services"
                  variant="secondary"
                  size="lg"
                  leftIcon={<MessageSquare className="h-4 w-4" />}
                >
                  Explore Services
                </LinkButton>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
