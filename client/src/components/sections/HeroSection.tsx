import { useState } from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LinkButton } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import {
  HeroArchitectureVisual,
  type HeroPracticeLayer,
} from '@/components/visuals/HeroArchitectureVisual';
import { DEFAULT_SITE_CONFIG, usePublicSettings } from '@/hooks/usePublicCms';
import { ARCHITECTURAL_EASE } from '@/lib/motion';

const heroPractices: Array<{
  id: HeroPracticeLayer;
  index: string;
  label: string;
  caption: string;
}> = [
  {
    id: 'engineering',
    index: '01',
    label: 'Software & Websites',
    caption: 'Business systems, school portals, websites & mobile apps',
  },
  {
    id: 'design',
    index: '02',
    label: 'Design & 3D Studio',
    caption: 'Logos, branding, 3D architecture, animation & video',
  },
  {
    id: 'infrastructure',
    index: '03',
    label: 'IT, CCTV & Security',
    caption: 'Office Wi-Fi networks, CCTV cameras & computer care',
  },
];

export function HeroSection() {
  const [activeLayer, setActiveLayer] = useState<HeroPracticeLayer>('engineering');
  const prefersReduced = useReducedMotion();
  const { data: siteConfig } = usePublicSettings();

  const heroHeadline = siteConfig?.heroHeadline ?? DEFAULT_SITE_CONFIG.heroHeadline;
  const heroDescription = siteConfig?.heroDescription ?? DEFAULT_SITE_CONFIG.heroDescription;

  return (
    <section className="relative overflow-x-clip border-b border-border-hairline bg-bg-primary bg-architectural-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_75%_25%,rgba(20,43,69,0.5),transparent_70%)]"
      />

      <Container size="wide" className="relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-7"
          >
            <Eyebrow index="HIDIG TECHNOLOGIES" label="Software, Systems & Digital Solutions" />

            <h1 className="mt-6 type-display-xl text-text-primary whitespace-pre-line">
              {heroHeadline}
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-text-muted">
              {heroDescription}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <LinkButton
                to="/services"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Our Services
              </LinkButton>
              <LinkButton
                to="/contact"
                variant="secondary"
                size="lg"
                leftIcon={<MessageSquare className="h-4 w-4 text-silver" />}
              >
                Contact Our Team
              </LinkButton>
            </div>

            {/* Interactive Practice Strip */}
            <div className="mt-10 border-t border-border-hairline pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-silver">
                What We Can Build &amp; Support For You
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {heroPractices.map((item) => {
                  const isActive = activeLayer === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveLayer(item.id)}
                      onMouseEnter={() => setActiveLayer(item.id)}
                      className={`group rounded-[6px] border p-3.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'border-silver/60 bg-surface shadow-sm'
                          : 'border-border-hairline bg-bg-secondary/60 hover:border-border-strong'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] font-medium text-silver">
                          {item.index}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-silver-light' : 'bg-silver/25'
                          }`}
                        />
                      </div>
                      <div className="mt-1.5 text-sm font-medium text-text-primary">
                        {item.label}
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-text-muted">
                        {item.caption}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Layered System Blueprint */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-5"
          >
            <HeroArchitectureVisual
              activeLayer={activeLayer}
              onSelectLayer={setActiveLayer}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
