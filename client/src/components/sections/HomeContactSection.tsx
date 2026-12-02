import { ArrowRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { ExternalLinkButton, LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { DEFAULT_SITE_CONFIG, usePublicSettings } from '@/hooks/usePublicCms';

export function HomeContactSection() {
  const { data: siteConfig } = usePublicSettings();
  const email = siteConfig?.email ?? DEFAULT_SITE_CONFIG.email;
  const location = siteConfig?.location ?? DEFAULT_SITE_CONFIG.location;
  const whatsappNumber = siteConfig?.whatsappNumber ?? '';
  const whatsappUrl = siteConfig?.whatsappUrl ?? '';

  return (
    <Section tone="light" spacing="lg">
      <Container size="wide">
        <Reveal>
          <div className="rounded-[4px] border border-light-ink/12 bg-white p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Eyebrow index="CONTACT HIDIG" label="Start a Conversation" tone="light" />
                <h2 className="mt-5 type-display-lg text-light-ink">
                  Have a project in mind?
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-light-muted">
                  Let&apos;s discuss how technology can help you achieve your goals.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <LinkButton
                    to="/contact"
                    variant="ink"
                    size="lg"
                    className="w-full sm:w-auto"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Contact Our Team
                  </LinkButton>

                  {whatsappUrl ? (
                    <ExternalLinkButton
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto border-light-ink/25 text-light-ink hover:bg-light-bg hover:border-light-ink"
                      leftIcon={<MessageCircle className="h-4 w-4 shrink-0" />}
                    >
                      WhatsApp Us{whatsappNumber ? ` (${whatsappNumber})` : ''}
                    </ExternalLinkButton>
                  ) : (
                    <LinkButton
                      to="/contact"
                      variant="secondary"
                      size="lg"
                      className="w-full sm:w-auto border-light-ink/25 text-light-ink hover:bg-light-bg hover:border-light-ink"
                      leftIcon={<MessageCircle className="h-4 w-4 shrink-0" />}
                    >
                      Request WhatsApp &amp; Call
                    </LinkButton>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-light-ink/12 lg:pl-10 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-light-ink" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-light-muted">
                      Location
                    </p>
                    <p className="mt-1 text-base font-medium text-light-ink">{location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-light-ink" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-light-muted">
                      Business Email
                    </p>
                    {email && email.includes('@') ? (
                      <a
                        href={`mailto:${email}`}
                        className="mt-1 block break-all text-base font-medium text-light-ink hover:underline"
                      >
                        {email}
                      </a>
                    ) : (
                      <LinkButton
                        to="/contact"
                        variant="ghost"
                        size="sm"
                        className="px-0 text-light-ink hover:bg-transparent hover:underline"
                      >
                        Send an inquiry via Contact Form
                      </LinkButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
