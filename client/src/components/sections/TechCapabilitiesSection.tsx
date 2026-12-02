import { Reveal } from '@/components/motion/MotionPrimitives';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { technologyStackGroups } from '@/data/processData';

export function TechCapabilitiesSection() {
  return (
    <Section tone="secondary" spacing="md" hairlineBottom>
      <Container size="wide">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow index="07" label="Technology Capabilities" />
              <h2 className="mt-4 type-h1 text-text-primary">
                Proven Tools Chosen for Reliability.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-text-muted">
                We select mature, well-supported technologies across application, data, mobile,
                and infrastructure layers so your systems remain fast, maintainable, and easy to
                scale.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-border-hairline border-y border-border-hairline">
              {technologyStackGroups.map((group, idx) => (
                <Reveal key={group.layer} delay={idx * 0.05}>
                  <div className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-5">
                      <h3 className="text-base font-medium text-text-primary">{group.layer}</h3>
                      <p className="mt-1 text-xs text-text-muted">{group.description}</p>
                    </div>
                    <div className="sm:col-span-7 flex flex-wrap gap-2 sm:justify-end">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-[2px] border border-border-strong bg-bg-primary/70 px-3 py-1.5 font-mono text-xs text-silver-light"
                        >
                          {tech}
                        </span>
                      ))}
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

