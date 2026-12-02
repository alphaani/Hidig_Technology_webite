import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CreativeSolutionsSection } from '@/components/sections/CreativeSolutionsSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { CmsStatusBar } from '@/components/ui/CmsStatusBar';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Surface } from '@/components/ui/Surface';
import { type ServiceCategory } from '@/data/servicesData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { usePublicServices } from '@/hooks/usePublicCms';
import { cn } from '@/lib/cn';

const categories: Array<'All' | ServiceCategory> = [
  'All',
  'Core Engineering & Design',
  'Infrastructure & Security',
  'Growth & Automation',
];

export function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');
  const { data: servicesList = [], isLoading, isUsingFallback, refetch } = usePublicServices();

  usePageMeta({
    title: 'Services',
    description:
      'Explore HIDIG Technologies services: software development, web & mobile apps, UI/UX & graphic design, IT support, networking & CCTV, cybersecurity, AI & creative 3D design.',
    path: '/services',
  });

  const filteredServices =
    activeCategory === 'All'
      ? servicesList
      : servicesList.filter((service) => service.category === activeCategory);

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="wide">
          <Reveal>
            <Eyebrow index="OUR SERVICES" label="Technology & Digital Solutions" />
            <h1 className="mt-5 type-display-lg text-text-primary max-w-3xl">
              Complete Technology Services &amp; Creative Design Solutions.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-text-muted">
              From custom business software and institutional web portals to networking, CCTV,
              cybersecurity, AI automation, and 3D creative production.
            </p>
          </Reveal>

          <CmsStatusBar
            isLoading={isLoading}
            isUsingFallback={isUsingFallback}
            onRetry={() => void refetch()}
            className="mt-6"
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'rounded-[4px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer',
                  activeCategory === category
                    ? 'border-silver-light bg-surface text-text-primary'
                    : 'border-border-hairline bg-bg-secondary text-text-muted hover:border-border-strong hover:text-silver-light',
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredServices.map((service) => {
              const Icon = service.icon;
              return (
                <Surface
                  key={service.slug}
                  elevation="base"
                  padding="lg"
                  className="flex flex-col justify-between hover:border-border-strong"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-silver">{service.index}</span>
                      <Icon className="h-5 w-5 text-silver-light" aria-hidden="true" />
                    </div>
                    <h2 className="mt-4 text-xl font-medium text-text-primary">{service.title}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-border-hairline pt-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-muted">
                      {service.category}
                    </span>
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-silver-light hover:text-text-primary"
                    >
                      <span>View Service</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Surface>
              );
            })}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-border-hairline pt-6 text-sm text-text-muted">
            <span>Looking for Architectural 3D, Interior Design, Motion Graphics, or Video Editing?</span>
            <a
              href="#creative-solutions"
              className="inline-flex items-center gap-1.5 font-medium text-silver-light hover:text-text-primary"
            >
              <span>Jump to Creative &amp; Design Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Container>
      </Section>

      {/* Dedicated Creative and Design Solutions Section (Section 5) */}
      <CreativeSolutionsSection />

      <CtaSection />
    </PageTransition>
  );
}
