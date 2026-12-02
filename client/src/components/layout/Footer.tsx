import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { HidigLogo } from '@/components/brand/HidigLogo';
import { Container } from '@/components/ui/Container';
import { footerNavigation } from '@/config/navigation';
import { DEFAULT_SITE_CONFIG, usePublicServices, usePublicSettings } from '@/hooks/usePublicCms';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { data: siteConfig } = usePublicSettings();
  const { data: liveServices = [] } = usePublicServices();

  const email = siteConfig?.email ?? DEFAULT_SITE_CONFIG.email;
  const location = siteConfig?.location ?? DEFAULT_SITE_CONFIG.location;
  const whatsappNumber = siteConfig?.whatsappNumber ?? '';
  const whatsappUrl = siteConfig?.whatsappUrl ?? '';

  return (
    <footer className="border-t border-border-hairline bg-bg-primary text-text-primary">
      <Container size="wide" className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="HIDIG Technologies Home" className="inline-block">
              <HidigLogo variant="horizontal" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-text-muted">
              HIDIG Technologies delivers practical software development, web &amp; mobile
              platforms, IT infrastructure, cybersecurity, and creative design solutions for
              businesses, universities, and institutions.
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-silver">
              {siteConfig?.tagline ?? DEFAULT_SITE_CONFIG.tagline}
            </p>

            {(siteConfig?.social.linkedin || siteConfig?.social.github || siteConfig?.social.x) && (
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono uppercase tracking-[0.1em] text-silver-light">
                {siteConfig.social.linkedin && (
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-text-primary transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
                {siteConfig.social.github && (
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-text-primary transition-colors"
                  >
                    GitHub
                  </a>
                )}
                {siteConfig.social.x && (
                  <a
                    href={siteConfig.social.x}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-text-primary transition-colors"
                  >
                    X
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5">
                {liveServices.slice(0, 6).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="text-sm text-text-muted transition-colors hover:text-text-primary"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
                Solutions &amp; Legal
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerNavigation.solutions.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-text-muted transition-colors hover:text-text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
              Contact &amp; Location
            </h3>

            <ul className="space-y-3 text-sm text-text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                <span className="text-silver-light">{location}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                {email && email.includes('@') ? (
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-silver-light hover:text-text-primary transition-colors"
                  >
                    {email}
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="text-silver-light hover:text-text-primary transition-colors"
                  >
                    Send Business Inquiry
                  </Link>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-silver-light hover:text-text-primary"
                  >
                    <span>WhatsApp{whatsappNumber ? ` (${whatsappNumber})` : ' Support'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-silver-light hover:text-text-primary"
                  >
                    <span>Project Contact Portal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-border-hairline pt-8 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} HIDIG Technologies. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-text-primary transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="font-mono text-[11px] text-silver/70">
              Wajir, Kenya
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
