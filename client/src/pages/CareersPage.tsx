import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, Briefcase, CheckCircle2, Send } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { Button } from '@/components/ui/Button';
import { CmsStatusBar } from '@/components/ui/CmsStatusBar';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicOpenJobs } from '@/hooks/usePublicCms';
import { apiRequest } from '@/lib/apiClient';

const applicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  discipline: z.string().min(1, 'Please select your primary discipline.'),
  portfolioUrl: z
    .string()
    .trim()
    .url('Please enter a valid URL (including https://).')
    .or(z.literal(''))
    .optional(),
  note: z.string().trim().min(20, 'Please share a short introduction (at least 20 characters).'),
  websiteTrap: z.string().max(0).optional(),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const culturePillars = [
  {
    index: '01',
    title: 'Craft & Ownership',
    description:
      'We value thoughtful engineering, clean code reviews, and direct pride in what ships to production.',
  },
  {
    index: '02',
    title: 'Continuous Learning',
    description:
      'Technology evolves continuously; we encourage deliberate depth in architecture, security, and product design.',
  },
  {
    index: '03',
    title: 'Clear Collaboration',
    description:
      'Direct communication, respectful feedback, and calm problem-solving replace unnecessary bureaucracy.',
  },
];

export function CareersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState<(ApplicationFormValues & { jobTitle?: string | null }) | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [manualJobId, setManualJobId] = useState<string | null | undefined>(undefined);
  const { data: openJobs = [], isLoading: jobsLoading, isError: jobsError, refetch: refetchJobs } =
    usePublicOpenJobs();

  usePageMeta({
    title: 'Careers',
    description:
      'Explore engineering culture, open opportunities, and applications at HIDIG Technologies.',
    path: '/careers',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      discipline: 'Software Engineering',
      websiteTrap: '',
    },
  });

  const requestedJobParam = searchParams.get('job');
  const queryMatchedJob = requestedJobParam
    ? openJobs.find((j) => j.slug === requestedJobParam || j.id === requestedJobParam) ?? null
    : null;
  const selectedJob =
    manualJobId === undefined
      ? queryMatchedJob
      : manualJobId
        ? openJobs.find((j) => j.id === manualJobId) ?? null
        : null;
  const selectedJobId = selectedJob?.id ?? null;

  const selectJob = (nextId: string | null) => {
    setManualJobId(nextId);
    if (!nextId && requestedJobParam) {
      const next = new URLSearchParams(searchParams);
      next.delete('job');
      setSearchParams(next, { replace: true });
    }
    if (nextId) {
      document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const onSubmit = async (values: ApplicationFormValues) => {
    setSubmitError(null);
    try {
      await apiRequest('/careers/applications', {
        method: 'POST',
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          discipline: selectedJob ? `${selectedJob.title} (${values.discipline})` : values.discipline,
          portfolioUrl: values.portfolioUrl,
          coverNote: values.note,
          jobId: selectedJobId || undefined,
          websiteTrap: values.websiteTrap,
        }),
      });
      setSubmitted({ ...values, jobTitle: selectedJob?.title ?? null });
      selectJob(null);
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit application. Please verify the API server is running.',
      );
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-[4px] border border-border-hairline bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-silver-light focus:outline-none';

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="CAREERS" label="Culture & Opportunities" />
            <h1 className="mt-5 type-display-lg text-text-primary max-w-3xl">
              Build Enduring Digital Products With Serious Craft.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-text-muted">
              We look for engineers, designers, and infrastructure specialists who care deeply
              about clarity, reliability, and solving real-world problems.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-px border border-border-hairline bg-border-hairline md:grid-cols-3">
            {culturePillars.map((pillar) => (
              <div key={pillar.index} className="bg-bg-secondary p-6 sm:p-8">
                <span className="font-mono text-xs text-silver">{pillar.index} //</span>
                <h2 className="mt-3 text-lg font-medium text-text-primary">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="secondary" spacing="lg">
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Honest Open Positions State */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <Eyebrow index="OPENINGS" label="Current Roles" />
                <h2 className="mt-4 type-h2 text-text-primary">Available Opportunities</h2>
              </div>

              <CmsStatusBar
                isLoading={jobsLoading}
                isUsingFallback={jobsError}
                onRetry={() => void refetchJobs()}
                label="Unable to reach job openings API right now."
              />

              {jobsLoading ? (
                <div className="h-36 animate-pulse rounded-[4px] border border-border-hairline bg-surface/50" />
              ) : openJobs.length === 0 ? (
                <Surface elevation="base" reticles padding="lg">
                  <div className="flex items-start gap-3.5">
                    <Briefcase className="mt-0.5 h-5 w-5 shrink-0 text-silver" />
                    <div>
                      <h3 className="text-base font-medium text-text-primary">
                        No open positions are currently listed
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-muted">
                        Active job openings are managed directly from our administrative portal. We
                        do not publish placeholder openings—however, you are welcome to submit a
                        general application to introduce your background.
                      </p>
                    </div>
                  </div>
                </Surface>
              ) : (
                <div className="space-y-4">
                  {openJobs.map((job) => {
                    const isSelected = selectedJobId === job.id;
                    return (
                      <Surface
                        key={job.id}
                        elevation={isSelected ? 'elevated' : 'base'}
                        reticles={isSelected}
                        padding="md"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-silver">
                            {job.department}
                          </span>
                          <span className="font-mono text-[11px] text-emerald-400">
                            {job.employmentType}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-medium text-text-primary">{job.title}</h3>
                        <p className="mt-1 text-xs text-text-muted">{job.location}</p>
                        <p className="mt-2.5 text-sm text-text-muted">{job.summary}</p>
                        {job.responsibilities && job.responsibilities.length > 0 && (
                          <div className="mt-3">
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver">
                              Responsibilities
                            </p>
                            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-text-muted">
                              {job.responsibilities.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {job.requirements && job.requirements.length > 0 && (
                          <div className="mt-3">
                            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-silver">
                              Requirements
                            </p>
                            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-text-muted">
                              {job.requirements.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="mt-4 pt-3 border-t border-border-hairline">
                          <Button
                            variant={isSelected ? 'primary' : 'subtle'}
                            size="sm"
                            onClick={() => selectJob(isSelected ? null : job.id)}
                          >
                            {isSelected ? 'Selected for Application' : 'Apply for this Role'}
                          </Button>
                        </div>
                      </Surface>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Application Form */}
            <div id="application-form" className="lg:col-span-7 scroll-mt-24">
              <Surface elevation="elevated" reticles padding="lg">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline pb-4">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-silver">
                      {selectedJob ? `Applying for ${selectedJob.title}` : 'General Application'}
                    </span>
                    <h2 className="mt-1.5 text-xl font-medium text-text-primary">
                      {selectedJob ? `Submit Application: ${selectedJob.title}` : 'Introduce Yourself to Our Team'}
                    </h2>
                  </div>
                  {selectedJob && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => selectJob(null)}
                    >
                      Switch to General
                    </Button>
                  )}
                </div>

                {submitted ? (
                  <div className="py-6 space-y-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-medium text-text-primary">
                      Application Received
                    </h3>
                    <p className="text-sm leading-relaxed text-text-muted">
                      Thank you, <span className="text-text-primary">{submitted.fullName}</span>.
                      Your {submitted.jobTitle ? 'application' : 'general application'} for{' '}
                      <span className="text-text-primary">
                        {submitted.jobTitle ?? submitted.discipline}
                      </span>{' '}
                      has been saved for review by our team.
                    </p>
                    <Button variant="secondary" size="sm" onClick={() => setSubmitted(null)}>
                      Submit Another Application
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                      {...register('websiteTrap')}
                    />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="career-name" className="block text-xs font-medium text-silver-light">
                          Full Name *
                        </label>
                        <input
                          id="career-name"
                          type="text"
                          placeholder="Your full name"
                          className={inputClass}
                          {...register('fullName')}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="career-email" className="block text-xs font-medium text-silver-light">
                          Email Address *
                        </label>
                        <input
                          id="career-email"
                          type="email"
                          placeholder="you@example.com"
                          className={inputClass}
                          {...register('email')}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="career-phone" className="block text-xs font-medium text-silver-light">
                          Phone Number (Optional)
                        </label>
                        <input
                          id="career-phone"
                          type="tel"
                          placeholder="+254..."
                          className={inputClass}
                          {...register('phone')}
                        />
                      </div>

                      <div>
                        <label htmlFor="career-portfolio" className="block text-xs font-medium text-silver-light">
                          GitHub / Portfolio / LinkedIn (Optional)
                        </label>
                        <input
                          id="career-portfolio"
                          type="url"
                          placeholder="https://..."
                          className={inputClass}
                          {...register('portfolioUrl')}
                        />
                        {errors.portfolioUrl && (
                          <p className="mt-1 text-xs text-red-400">{errors.portfolioUrl.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="career-discipline" className="block text-xs font-medium text-silver-light">
                        Primary Discipline *
                      </label>
                      <select
                        id="career-discipline"
                        className={inputClass}
                        {...register('discipline')}
                      >
                        <option value="Software Engineering">Software Engineering</option>
                        <option value="Frontend / React Development">Frontend / React Development</option>
                        <option value="Mobile Development">Mobile Development</option>
                        <option value="UI/UX & Product Design">UI/UX &amp; Product Design</option>
                        <option value="Cloud, DevOps & Security">Cloud, DevOps &amp; Security</option>
                        <option value="IT & Networking">IT &amp; Networking</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="career-note" className="block text-xs font-medium text-silver-light">
                        Experience &amp; Background *
                      </label>
                      <textarea
                        id="career-note"
                        rows={4}
                        placeholder="Summarize your technical focus, notable work, and how you'd like to contribute..."
                        className={inputClass}
                        {...register('note')}
                      />
                      {errors.note && (
                        <p className="mt-1 text-xs text-red-400">{errors.note.message}</p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-[4px] border border-red-400/30 bg-red-400/10 p-3.5 text-xs text-red-300"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      isLoading={isSubmitting}
                      rightIcon={<Send className="h-4 w-4" />}
                    >
                      {selectedJob ? `Apply for ${selectedJob.title}` : 'Submit General Application'}
                    </Button>
                  </form>
                )}
              </Surface>
            </div>
          </div>
        </Container>
      </Section>
    </PageTransition>
  );
}

