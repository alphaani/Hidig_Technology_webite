import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageTransition } from '@/components/motion/MotionPrimitives';
import { Button, ExternalLinkButton } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { usePageMeta } from '@/hooks/usePageMeta';
import { DEFAULT_SITE_CONFIG, usePublicServices, usePublicSettings } from '@/hooks/usePublicCms';
import { apiRequest } from '@/lib/apiClient';

const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(6, 'Please provide a valid phone number.'),
  company: z.string().trim().optional(),
  service: z.string().min(1, 'Please select the service you require.'),
  message: z
    .string()
    .trim()
    .min(15, 'Please provide a short description of your project (at least 15 characters).'),
  websiteTrap: z.string().max(0).optional(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

export function ContactPage() {
  const [submittedData, setSubmittedData] = useState<
    (InquiryFormValues & { clientAcknowledged?: boolean }) | null
  >(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { data: siteConfig } = usePublicSettings();
  const { data: liveServices = [] } = usePublicServices();

  const email = siteConfig?.email ?? DEFAULT_SITE_CONFIG.email;
  const phone = siteConfig?.phone ?? DEFAULT_SITE_CONFIG.phone;
  const location = siteConfig?.location ?? DEFAULT_SITE_CONFIG.location;
  const whatsappNumber = siteConfig?.whatsappNumber ?? '';
  const whatsappUrl = siteConfig?.whatsappUrl ?? '';

  usePageMeta({
    title: 'Contact Us',
    description:
      'Contact HIDIG Technologies in Wajir, Kenya. Have a project in mind? Let us discuss how technology can help you achieve your goals.',
    path: '/contact',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      service: 'Software Development',
      websiteTrap: '',
    },
  });

  const onSubmit = async (values: InquiryFormValues) => {
    setSubmitError(null);
    try {
      const res = await apiRequest<{ clientAcknowledged?: boolean }>('/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          fullName: values.fullName,
          email: values.email,
          phone: values.phone,
          company: values.company,
          serviceInterested: values.service,
          subject: `${values.service} Inquiry — ${values.fullName}`,
          message: values.message,
          websiteTrap: values.websiteTrap,
        }),
      });
      setSubmittedData({ ...values, clientAcknowledged: res.data?.clientAcknowledged });
      reset();
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to reach the server right now. Please verify the API is running and try again.',
      );
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-[4px] border border-border-hairline bg-bg-primary px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-silver-light focus:outline-none';

  return (
    <PageTransition>
      <Section id="inquiry" tone="primary" spacing="lg" gridOverlay>
        <Container size="wide">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Introduction & Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <Eyebrow index="CONTACT US" label="HIDIG Technologies" />
                <h1 className="mt-5 type-display-lg text-text-primary">
                  Have a project in mind?
                </h1>
                <p className="mt-4 text-base leading-relaxed text-text-primary">
                  Let&apos;s discuss how technology can help you achieve your goals. Share your
                  requirements below and our team will respond promptly.
                </p>
              </div>

              <Surface elevation="base" padding="md" className="space-y-5">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                    Direct Channels
                  </span>
                </div>

                <ul className="space-y-4 text-sm text-text-primary">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-silver-light" />
                    <div>
                      <span className="block text-xs text-text-primary">Office Location</span>
                      <span className="text-text-primary font-medium">{location}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-silver-light" />
                    <div>
                      <span className="block text-xs text-text-primary">Business Email</span>
                      {email && email.includes('@') ? (
                        <a
                          href={`mailto:${email}`}
                          className="break-all text-text-primary font-medium hover:underline"
                        >
                          {email}
                        </a>
                      ) : (
                        <span className="text-text-primary">{email}</span>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-silver-light" />
                    <div>
                      <span className="block text-xs text-text-primary">Telephone</span>
                      <span className="text-text-primary">{phone}</span>
                    </div>
                  </li>
                </ul>

                <div className="border-t border-border-hairline pt-4">
                  {whatsappUrl ? (
                    <ExternalLinkButton
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      variant="secondary"
                      size="md"
                      fullWidth
                      leftIcon={<MessageCircle className="h-4 w-4 text-emerald-400" />}
                    >
                      Chat on WhatsApp{whatsappNumber ? ` (${whatsappNumber})` : ''}
                    </ExternalLinkButton>
                  ) : (
                    <p className="text-xs text-text-muted">
                      WhatsApp direct number can be enabled anytime
                    </p>
                  )}
                </div>
              </Surface>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <Surface elevation="elevated" padding="lg">
                {submittedData ? (
                  <div className="py-8 space-y-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h2 className="type-h2 text-text-primary">Inquiry Received</h2>
                    <p className="text-sm leading-relaxed text-text-muted">
                      Thank you, <span className="text-text-primary">{submittedData.fullName}</span>
                      . Your inquiry regarding{' '}
                      <span className="text-text-primary">{submittedData.service}</span> has been
                      received and routed to the HIDIG Technologies team.
                    </p>
                    {submittedData.clientAcknowledged && (
                      <p className="rounded-[4px] border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2.5 text-xs text-emerald-200">
                        A confirmation email has also been sent to{' '}
                        <span className="font-medium text-white">{submittedData.email}</span>{' '}
                        confirming your message reached HIDIG Technologies.
                      </p>
                    )}
                    <Button variant="secondary" size="sm" onClick={() => setSubmittedData(null)}>
                      Send Another Inquiry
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
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-medium text-silver-light"
                        >
                          Name *
                        </label>
                        <input
                          id="fullName"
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
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-silver-light"
                        >
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          placeholder="you@organization.com"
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
                        <label
                          htmlFor="phone"
                          className="block text-xs font-medium text-silver-light"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder="+254..."
                          className={inputClass}
                          {...register('phone')}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-medium text-silver-light"
                        >
                          Organization / Institution (Optional)
                        </label>
                        <input
                          id="company"
                          type="text"
                          placeholder="Business, university, or institution"
                          className={inputClass}
                          {...register('company')}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-medium text-silver-light"
                      >
                        Service Required *
                      </label>
                      <select id="service" className={inputClass} {...register('service')}>
                        {liveServices.map((service) => (
                          <option key={service.slug} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Creative and Design Solutions">
                          Creative &amp; Design Solutions (Architectural, Interior, 3D, Motion, Video)
                        </option>
                        <option value="General Inquiry">General Consultation</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-silver-light"
                      >
                        Project Description *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        placeholder="Describe your goals, key features, or technical needs..."
                        className={inputClass}
                        {...register('message')}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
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

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        isLoading={isSubmitting}
                        rightIcon={<Send className="h-4 w-4" />}
                      >
                        Send Project Inquiry
                      </Button>
                    </div>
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
