import { PageTransition } from '@/components/motion/MotionPrimitives';
import { CreativeSolutionsSection } from '@/components/sections/CreativeSolutionsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { FeaturedPortfolioSection } from '@/components/sections/FeaturedPortfolioSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { HomeBlogSection } from '@/components/sections/HomeBlogSection';
import { HomeCareersSection } from '@/components/sections/HomeCareersSection';
import { HomeContactSection } from '@/components/sections/HomeContactSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { IntroductionSection } from '@/components/sections/IntroductionSection';
import { ServicesOverviewSection } from '@/components/sections/ServicesOverviewSection';
import { WhyHidigSection } from '@/components/sections/WhyHidigSection';
import { usePageMeta } from '@/hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: 'Technology That Moves Businesses Forward.',
    description:
      'HIDIG Technologies builds digital solutions that help businesses, institutions and organizations work smarter, grow faster and adapt to the digital world.',
    path: '/',
  });

  return (
    <PageTransition>
      <HeroSection />
      <IntroductionSection />
      <ServicesOverviewSection />
      <CreativeSolutionsSection />
      <ExperienceSection />
      <FeaturedPortfolioSection />
      <IndustriesSection />
      <WhyHidigSection />
      <HomeBlogSection />
      <HomeCareersSection />
      <HomeContactSection />
    </PageTransition>
  );
}
