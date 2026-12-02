import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { experienceCapabilities } from '@/data/experienceData';

export function ExperienceSection() {
  return (
    <Section id="experience" tone="primary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow index="03" label="Our Experience" />
              <h2 className="mt-5 type-display-lg text-text-primary">
                Practical Solutions Across Business, Education &amp; Design.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                Our team brings hands-on skill in school and university software, company operations,
                websites, mobile apps, and 3D creative projects—built to make daily work simpler
                and more reliable.
              </p>
              <div className="mt-8">
                <LinkButton
                  to="/experience"
                  variant="secondary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Explore Our Experience
                </LinkButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {experienceCapabilities.map((item) => (
              <div
                key={item.index}
                className="rounded-[6px] border border-border-hairline bg-bg-secondary p-6 sm:p-7 transition-colors hover:border-border-strong"
              >
                <span className="font-mono text-xs font-semibold text-silver">{item.index}</span>
                <h3 className="mt-3 text-lg font-medium text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{item.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-border-hairline pt-3">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-silver-light">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-silver" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
