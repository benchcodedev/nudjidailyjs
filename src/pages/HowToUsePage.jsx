import { pagesData } from '../data/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { HeroInner } from '../components/sections/HeroInner';
import { NutritionFacts } from '../components/sections/NutritionFacts';

export function HowToUsePage() {
  const { hero, steps, servingTips } = pagesData.howToUse;

  usePageMeta({
    title: 'How It Works',
    description: hero.subtitle,
  });

  return (
    <>
      <HeroInner breadcrumb={hero.breadcrumb} title={hero.title} subtitle={hero.subtitle} />

      {/* 3 Detailed Step Cards */}
      <section className="section-pad bg-cream">
        <div className="container-nudji space-y-10">
          {steps.map((step, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <article
                key={step.number}
                data-reveal="true"
                className="nudji-card bg-white border border-brand-900/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-2xl bg-cream-dark aspect-[4/3.5]">
                    <ImageSlot
                      src={step.image}
                      alt={step.alt}
                      tone="cream"
                      rounded="rounded-2xl"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="inline-flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-brand-900 text-apricot font-display font-extrabold text-base flex items-center justify-center">
                      {step.number}
                    </span>
                    <SectionLabel tone="terracotta">{step.label}</SectionLabel>
                  </div>

                  <h2 className="heading-section mt-4 text-brand-900">{step.title}</h2>
                  <p className="mt-4 text-base text-brand-900/80 leading-relaxed">{step.description}</p>

                  {step.tip && (
                    <div className="mt-6 rounded-2xl bg-cream-dark/80 border border-brand-900/10 px-4 py-3 text-xs sm:text-sm text-brand-900/80">
                      <span className="font-bold uppercase tracking-wider text-terracotta mr-2">Tip:</span>
                      {step.tip}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Serving Tips */}
      <section className="section-pad bg-cream-dark/70 border-y border-brand-900/10">
        <div className="container-nudji">
          <div className="text-center max-w-3xl mx-auto" data-reveal="true">
            <SectionLabel tone="terracotta">{servingTips.label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{servingTips.heading}</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {servingTips.items.map((tip, idx) => (
              <article
                key={tip.title}
                data-reveal="true"
                data-reveal-delay={String(idx + 1)}
                className="nudji-card bg-white border border-brand-900/10 p-7"
              >
                <div className="w-11 h-11 rounded-2xl bg-apricot-soft text-terracotta flex items-center justify-center">
                  <Icon name={tip.icon} className="w-5 h-5" />
                </div>
                <h3 className="heading-card mt-5 text-brand-900">{tip.title}</h3>
                <p className="mt-2.5 text-sm text-brand-900/75 leading-relaxed">{tip.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <NutritionFacts />
      <FaqAccordion />
      <CtaBanner />
    </>
  );
}
