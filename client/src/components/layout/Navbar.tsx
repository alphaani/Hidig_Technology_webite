import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { HidigLogo } from '@/components/brand/HidigLogo';
import { Container } from '@/components/ui/Container';
import { LinkButton } from '@/components/ui/Button';
import { primaryNavLinks } from '@/config/navigation';
import { usePublicServices } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';

export function Navbar() {
  const { data: liveServices = [] } = usePublicServices();
  const domainCategories = Array.from(new Set(liveServices.map((s) => s.category)));
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 140);
  };

  const desktopNavLinks = primaryNavLinks.filter((item) => item.href !== '/contact');

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'sticky top-0 z-50 w-full border-b transition-colors duration-200',
          scrolled
            ? 'border-border-hairline bg-bg-primary/95 backdrop-blur-md'
            : 'border-border-hairline/70 bg-bg-primary/92 backdrop-blur-sm',
        )}
      >
        <Container size="wide">
          <div className="flex h-[4.75rem] items-center justify-between gap-4 xl:gap-6">
            <Link
              to="/"
              aria-label="HIDIG Technologies Home"
              className="shrink-0 rounded-[4px] focus-visible:outline-2 focus-visible:outline-silver-light"
            >
              <HidigLogo variant="horizontal" size="sm" />
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {desktopNavLinks.map((item) =>
                item.hasMegaMenu ? (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={scheduleCloseMegaMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={megaMenuOpen}
                      aria-controls="services-mega-menu"
                      onClick={() => setMegaMenuOpen((prev) => !prev)}
                      className={cn(
                        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium transition-colors cursor-pointer',
                        megaMenuOpen || location.pathname.startsWith('/services')
                          ? 'text-text-primary bg-surface/60'
                          : 'text-text-muted hover:text-text-primary',
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 text-silver transition-transform duration-200',
                          megaMenuOpen && 'rotate-180',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                ) : (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/'}
                    className={({ isActive }) =>
                      cn(
                        'whitespace-nowrap rounded-[4px] px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium transition-colors',
                        isActive
                          ? 'text-text-primary bg-surface/50'
                          : 'text-text-muted hover:text-text-primary',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ),
              )}
            </nav>

            {/* Desktop Contact CTA */}
            <div className="hidden lg:flex shrink-0 items-center">
              <LinkButton
                to="/contact"
                variant="primary"
                size="sm"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
              >
                Contact Us
              </LinkButton>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-border-hairline bg-surface/60 text-text-primary hover:border-border-strong cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>

      {/* Desktop Services Mega-Menu */}
      <AnimatePresence>
        {megaMenuOpen && (
          <motion.div
            id="services-mega-menu"
            role="region"
            aria-label="Services Directory"
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
            initial={prefersReduced ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-full border-b border-border-strong bg-bg-secondary shadow-[0_24px_60px_-15px_rgba(2,8,18,0.85)]"
          >
            <Container size="wide" className="py-8">
              <div className="mb-5 flex items-center justify-between border-b border-border-hairline pb-4">
                <div>
                  <p className="type-eyebrow text-silver">HIDIG Services &amp; Creative Studio</p>
                  <p className="mt-1 text-sm text-text-muted">
                    Software engineering, IT infrastructure, cybersecurity, and creative design
                    solutions.
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <Link
                    to="/services#creative-solutions"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-silver hover:text-text-primary"
                  >
                    <span>Creative Solutions</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-silver-light hover:text-text-primary"
                  >
                    <span>All Services</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              <div
                className={cn(
                  'grid gap-8',
                  domainCategories.length <= 1
                    ? 'grid-cols-1'
                    : domainCategories.length === 2
                      ? 'grid-cols-2'
                      : 'grid-cols-3',
                )}
              >
                {domainCategories.length === 0 ? (
                  <p className="text-sm text-text-muted">No published services available.</p>
                ) : (
                  domainCategories.map((category) => (
                    <div key={category} className="space-y-3">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver border-b border-border-hairline pb-2">
                        {category}
                      </h3>
                      <ul className="space-y-1">
                        {liveServices
                          .filter((service) => service.category === category)
                          .map((service) => (
                            <li key={service.slug}>
                              <Link
                                to={`/services/${service.slug}`}
                                className="group flex items-start gap-3 rounded-[4px] px-2.5 py-2 transition-colors hover:bg-surface-elevated"
                              >
                                <span className="mt-0.5 font-mono text-[11px] text-silver/70 group-hover:text-silver-light">
                                  {service.index}
                                </span>
                                <div>
                                  <div className="text-sm font-medium text-text-primary group-hover:text-silver-light">
                                    {service.title}
                                  </div>
                                  <div className="mt-0.5 text-xs text-text-muted line-clamp-1">
                                    {service.shortDescription}
                                  </div>
                                </div>
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))
                )}
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      </header>

      {/* Accessible Mobile Drawer rendered outside backdrop-blur header so fixed viewport sizing works cleanly */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden fixed inset-x-0 top-[4.75rem] bottom-0 z-50 overflow-y-auto overscroll-contain border-t border-border-hairline bg-bg-primary px-5 pt-4 pb-12"
          >
            <nav aria-label="Mobile Primary Navigation" className="flex flex-col space-y-1">
              {primaryNavLinks.map((item) =>
                item.hasMegaMenu ? (
                  <div key={item.href} className="border-b border-border-hairline pb-2">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between py-3.5 text-base font-medium text-text-primary cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 text-silver transition-transform',
                          mobileServicesOpen && 'rotate-180',
                        )}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="mt-1 mb-2 space-y-1 pl-3 border-l border-border-hairline">
                        <Link
                          to="/services"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-2 text-xs font-mono uppercase tracking-[0.12em] text-silver-light"
                        >
                          All Services &amp; Creative Studio
                        </Link>
                        {liveServices.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="flex items-center gap-2.5 py-2 text-sm text-text-muted hover:text-text-primary"
                          >
                            <span className="font-mono text-[11px] text-silver/70">
                              {service.index}
                            </span>
                            <span>{service.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between border-b border-border-hairline py-3.5 text-base font-medium transition-colors',
                        isActive ? 'text-text-primary' : 'text-silver-light hover:text-text-primary',
                      )
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-silver/60" aria-hidden="true" />
                  </NavLink>
                ),
              )}
            </nav>

            <div className="mt-6">
              <LinkButton
                to="/contact"
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setMobileMenuOpen(false)}
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Contact Our Team
              </LinkButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
