import { ArrowRight, Compass, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { HidigEmblem } from '@/components/brand/HidigLogo';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { hidigValues } from '@/data/experienceData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicTeamMembers } from '@/hooks/usePublicCms';
import { resolveMediaUrl } from '@/lib/media';

const teamPractices = [
  {
    code: 'PRACTICE 01',
    role: 'Software & Database Engineering',
    scope:
      'University management systems, custom business software, web portals, mobile applications, and relational PostgreSQL architecture.',
  },
  {
    code: 'PRACTICE 02',
    role: 'Creative & Visual Design Studio',
    scope:
      'UI/UX research, corporate identity, architectural design & visualization, interior design, 3D modeling, animation, and video editing.',
  },
  {
    code: 'PRACTICE 03',
    role: 'IT, Networking & Cybersecurity',
    scope:
      'Computer support, LAN/WAN infrastructure, Wi-Fi and CCTV monitoring systems, vulnerability assessments, and ongoing maintenance.',
  },
];

const philosophyPillars = [
  {
    icon: Cpu,
    title: 'Practical Engineering',
    description:
      'We design systems around the real workflows of businesses, institutions, and staff—favoring clarity and reliability over unnecessary complexity.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Data Integrity',
    description:
      'Role-based access control, clean validation, encrypted communications, and disciplined backups are built into every platform from day one.',
  },
  {
    icon: Layers,
    title: 'Design & Technical Craft',
    description:
      'Engineering and creative visualization operate side by side so both software interfaces and corporate media command trust.',
  },
  {
    icon: Compass,
    title: 'Long-Term Partnership',
    description:
      'From initial consultation in Wajir, Kenya and across the region to ongoing technical support, we remain accountable after launch.',
  },
];

export function AboutPage() {
  const { data: teamMembers = [] } = usePublicTeamMembers();

  usePageMeta({
    title: 'About Us',
    description:
      'Learn about HIDIG Technologies—our mission, vision, core values, and multidisciplinary team developing practical digital solutions across Africa and beyond.',
    path: '/about',
  });

  return (
    <PageTransition>
      {/* Introduction Hero */}
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Eyebrow index="ABOUT US" label="HIDIG Technologies" />
              <h1 className="mt-5 type-display-lg text-text-primary">
                Practical Digital Solutions.
                <br />
                Engineered for Real-World Impact.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted">
                HIDIG Technologies is a technology, software development, and digital solutions
                company focused on helping businesses, universities, and institutions modernize
                operations through dependable technology.
              </p>
            </div>

            <div className="lg:col-span-4">
              <Surface elevation="subtle" padding="md">
                <div className="flex items-center gap-3.5">
                  <HidigEmblem className="h-10 w-10" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver-light">
                      HIDIG Technologies
                    </p>
                    <p className="mt-1 text-xs text-text-muted">
                      Wajir, Kenya · Serving Africa &amp; Beyond
                    </p>
                  </div>
                </div>
              </Surface>
            </div>
          </div>
        </Container>
      </Section>

      {/* Who We Are + Mission & Vision */}
      <Section tone="light" spacing="lg" hairlineBottom className="bg-white">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <Eyebrow index="01" label="Who We Are" tone="light" />
                <h2 className="mt-4 type-h1 text-light-ink">
                  Multidisciplinary Capability Across Software, Infrastructure &amp; Creative Craft.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-light-muted">
                  Organizations deserve a technology partner that understands both technical
                  execution and practical everyday usability. Our team brings experience in software
                  development and technology projects spanning university systems, business portals,
                  mobile apps, databases, networks, cybersecurity, and creative 3D visualization.
                </p>
                <p className="mt-4 text-base leading-relaxed text-light-muted">
                  By uniting engineering, IT support, and design under one roof, we eliminate
                  fragmentation and deliver cohesive digital platforms that teams can rely on.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <Reveal delay={0.05}>
                <div className="rounded-[4px] border border-light-ink/15 bg-light-bg p-7">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-light-muted">
                    Our Mission
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-light-ink">
                    To provide reliable and innovative technology solutions that solve real-world
                    problems and create opportunities.
                  </h3>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-[4px] border border-light-ink/15 bg-[#071629] p-7 text-white">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                    Our Vision
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-white">
                    To become a trusted technology company contributing to digital transformation
                    and innovation across Africa and beyond.
                  </h3>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Our Values */}
      <Section tone="secondary" spacing="lg" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="02" label="Our Values" />
            <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
              Six Principles Guiding Every Engagement
            </h2>
          </Reveal>

          <div className="mt-10 divide-y divide-border-hairline border-y border-border-hairline">
            {hidigValues.map((value) => (
              <div
                key={value.index}
                className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-2 font-mono text-xs font-semibold text-silver">
                  {value.index} //
                </div>
                <div className="sm:col-span-4 text-base font-medium text-text-primary">
                  {value.title}
                </div>
                <div className="sm:col-span-6 text-sm leading-relaxed text-text-muted">
                  {value.description}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Approach & Team Practices */}
      <Section tone="primary" spacing="lg" hairlineBottom>
        <Container size="wide">
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow index="03" label="How We Work" />
                <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
                  Built for Institutional Trust &amp; Long-Term Support
                </h2>
              </div>
              <LinkButton
                to="/experience"
                variant="secondary"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Our Experience
              </LinkButton>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {philosophyPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Surface key={pillar.title} elevation="base" padding="lg">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-border-strong bg-bg-primary text-silver-light">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-text-primary">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Surface>
              );
            })}
          </div>

          <div className="mt-14 border-t border-border-hairline pt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow index="04" label="Our Team" />
              <h2 className="mt-4 type-h2 text-text-primary">Multidisciplinary Capabilities</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                Our team collaborates across software engineering, visual design, infrastructure, and
                support to deliver complete technology projects.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {teamMembers.length > 0
                ? teamMembers.map((member) => {
                    const avatarSrc = resolveMediaUrl(member.avatarUrl);
                    return (
                      <Surface key={member.id} elevation="subtle" padding="md">
                        {avatarSrc && (
                          <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-border-hairline bg-bg-primary">
                            <img
                              src={avatarSrc}
                              alt={member.fullName}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          </div>
                        )}
                        <span className="font-mono text-[11px] text-silver">
                          {member.department || 'HIDIG TEAM'}
                        </span>
                        <h3 className="mt-2 text-base font-medium text-text-primary">
                          {member.fullName}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-silver-light">
                          {member.roleTitle}
                        </p>
                        {member.bio && (
                          <p className="mt-2 text-xs leading-relaxed text-text-muted">{member.bio}</p>
                        )}
                      </Surface>
                    );
                  })
                : teamPractices.map((practice) => (
                    <Surface key={practice.code} elevation="subtle" padding="md">
                      <span className="font-mono text-[11px] text-silver">{practice.code}</span>
                      <h3 className="mt-3 text-base font-medium text-text-primary">
                        {practice.role}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {practice.scope}
                      </p>
                    </Surface>
                  ))}
            </div>
          </div>
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}
