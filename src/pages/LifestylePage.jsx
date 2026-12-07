import { pagesData } from '../data/pages';
import { productsData } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { HeroInner } from '../components/sections/HeroInner';
import { HowItWorks } from '../components/sections/HowItWorks';

export function LifestylePage() {
  const { hero, scenarios } = pagesData.lifestyle;

  usePageMeta({
    title: 'Lifestyle Stories',
    description: hero.subtitle,
  });

  return (
    <>
      <HeroInner breadcrumb={hero.breadcrumb} title={hero.title} subtitle={hero.subtitle} />

      <section className="section-pad bg-cream">
        <div className="container-nudji space-y-16 lg:space-y-24">
          {scenarios.map((scenario, idx) => {
            const reverse = idx % 2 === 1;
            const rec = productsData.variants.find((v) => v.slug === scenario.recommendedSlug);

            return (
              <article
                key={scenario.label}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`} data-reveal="true">
                  <div className="nudji-card bg-white p-3 border border-brand-900/10">
                    <ImageSlot
                      src={scenario.image}
                      alt={scenario.imageAlt}
                      tone="cream"
                      rounded="rounded-2xl"
                      className="aspect-[4/3.6] w-full"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`} data-reveal="true" data-reveal-delay="1">
                  <SectionLabel tone="terracotta">
                    {scenario.label} • {scenario.title}
                  </SectionLabel>
                  <h2 className="heading-section mt-4 text-brand-900">{scenario.heading}</h2>
                  <p className="mt-5 text-base text-brand-900/80 leading-relaxed">{scenario.story}</p>

                  {rec && (
                    <div className="mt-7 rounded-3xl bg-cream-dark border border-brand-900/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-widest text-terracotta">
                          Suggested Pairing: {rec.name}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-brand-900/75">{scenario.recommendedReason}</p>
                      </div>
                      <Button to={`/products/${rec.slug}`} variant="dark" size="sm" className="shrink-0">
                        View {rec.name}
                      </Button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <HowItWorks />
      <CtaBanner />
    </>
  );
}
