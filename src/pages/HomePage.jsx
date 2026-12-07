import { nudjiConfig } from '../data/nudji';
import { usePageMeta } from '../hooks/usePageMeta';
import { AboutTeaser } from '../components/sections/AboutTeaser';
import { BenefitsCircle } from '../components/sections/BenefitsCircle';
import { ComparisonTable } from '../components/sections/ComparisonTable';
import { CtaBanner } from '../components/sections/CtaBanner';
import { FeaturesGrid } from '../components/sections/FeaturesGrid';
import { FlavorsCarousel } from '../components/sections/FlavorsCarousel';
import { HeroHome } from '../components/sections/HeroHome';
import { HowItWorks } from '../components/sections/HowItWorks';
import { LifestyleTeaser } from '../components/sections/LifestyleTeaser';
import { Marquee } from '../components/sections/Marquee';
import { ModernProblem } from '../components/sections/ModernProblem';
import { ProductShowcaseBento } from '../components/sections/ProductShowcaseBento';
import { ResourcesTeaser } from '../components/sections/ResourcesTeaser';

export function HomePage() {
  usePageMeta({
    description: nudjiConfig.seo.defaultDescription,
  });

  return (
    <>
      <HeroHome />
      <Marquee />
      <ModernProblem />
      <AboutTeaser />
      <FeaturesGrid />
      <ProductShowcaseBento />
      <BenefitsCircle />
      <LifestyleTeaser />
      <HowItWorks />
      <Marquee />
      <FlavorsCarousel />
      <ComparisonTable />
      <ResourcesTeaser />
      <CtaBanner />
    </>
  );
}
