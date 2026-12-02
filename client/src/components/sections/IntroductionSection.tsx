import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HidigEmblem } from '@/components/brand/HidigLogo';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { DEFAULT_SITE_CONFIG, usePublicSettings } from '@/hooks/usePublicCms';

const clientJourney = [
  {
    step: '01',
    title: 'Tell Us Your Goal',
    detail: 'Share your challenge or idea via form, email, or WhatsApp—no technical background needed.',
  },
  {
    step: '02',
    title: 'Clear Plan & Build',
    detail: 'We design clear previews and build your software, website, network, or 3D project step by step.',
  },
  {
    step: '03',
    title: 'Launch & Ongoing Care',
    detail: 'We train your staff, launch smoothly, and remain available whenever you need support.',
  },
];

export function IntroductionSection() {
  const { data: siteConfig } = usePublicSettings();
  const introHeadline = siteConfig?.introHeadline ?? DEFAULT_SITE_CONFIG.introHeadline;
  const introParagraph1 = siteConfig?.introParagraph1 ?? DEFAULT_SITE_CONFIG.introParagraph1;
  const introParagraph2 = siteConfig?.introParagraph2 ?? DEFAULT_SITE_CONFIG.introParagraph2;

  return (
    <Section tone="light" spacing="lg" hairlineBottom className="bg-white">
      <Container size="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Anchor Column */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <Reveal>
              <Eyebrow index="01" label="About HIDIG Technologies" tone="light" />
              <div className="mt-8 flex items-center gap-4 border-l-2 border-light-ink/20 pl-4">
                <HidigEmblem tone="dark" className="h-10 w-10" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-light-ink font-semibold">
                    HIDIG Technologies
                  </p>
                  <p className="mt-1 text-xs text-light-muted">
                    Wajir, Kenya · Digital Solutions
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-light-ink hover:text-light-muted"
              >
                <span>Read Our Story &amp; Mission</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          {/* Right Editorial Statement */}
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="type-display-lg text-light-ink">{introHeadline}</h2>
            </Reveal>

            <div className="my-8 h-px w-full bg-light-ink/12" />

            <Reveal delay={0.05}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10 text-base leading-relaxed text-light-muted">
                <p>{introParagraph1}</p>
                <p>{introParagraph2}</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 border-t border-light-ink/12 pt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-light-muted">
                  How We Work With Clients
                </p>
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {clientJourney.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-[6px] border border-light-ink/10 bg-light-bg p-5"
                    >
                      <span className="font-mono text-xs font-semibold text-light-muted">
                        Step {item.step}
                      </span>
                      <h3 className="mt-1.5 text-sm font-semibold text-light-ink">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-light-muted">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
