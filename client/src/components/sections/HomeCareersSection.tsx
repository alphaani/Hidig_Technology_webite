import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, MapPin } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { LinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePublicOpenJobs } from '@/hooks/usePublicCms';

export function HomeCareersSection() {
  const { data: openJobs = [], isLoading } = usePublicOpenJobs();
  const visibleJobs = openJobs.slice(0, 3);

  return (
    <Section id="careers" tone="secondary" spacing="lg" hairlineBottom>
      <Container size="wide">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow index="06" label="Careers & Talent" />
              <h2 className="mt-4 type-h1 text-text-primary max-w-2xl">
                Open Opportunities &amp; Applications
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-text-muted">
                Join our engineering, design, and infrastructure teams or submit a general
                application directly to our recruitment portal.
              </p>
            </div>
            <LinkButton
              to="/careers"
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              View Careers &amp; Apply
            </LinkButton>
          </div>
        </Reveal>

        {isLoading ? (
          <div className="mt-10 h-44 animate-pulse rounded-[4px] border border-border-hairline bg-surface/40" />
        ) : visibleJobs.length === 0 ? (
          <div className="mt-10">
            <Surface elevation="base" reticles padding="lg">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-silver" aria-hidden="true" />
                  <div>
                    <h3 className="text-base font-medium text-text-primary">
                      Open Roles &amp; General Applications
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-text-muted">
                      Active job openings published by our team appear here automatically. You can
                      also submit a general application anytime on our Careers page.
                    </p>
                  </div>
                </div>
                <Link
                  to="/careers"
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                >
                  <span>Submit Application</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Surface>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleJobs.map((job) => (
              <Surface
                key={job.id}
                elevation="base"
                reticles
                padding="lg"
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                      {job.department}
                    </span>
                    <span className="rounded-[2px] border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-emerald-300">
                      {job.employmentType}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-medium text-text-primary">{job.title}</h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-text-muted">
                    <MapPin className="h-3.5 w-3.5 text-silver/70" aria-hidden="true" />
                    <span>{job.location}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted line-clamp-3">
                    {job.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-border-hairline pt-4">
                  <Link
                    to={`/careers?job=${encodeURIComponent(job.slug)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                  >
                    <span>Apply for this Role</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Surface>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
