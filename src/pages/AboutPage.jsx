import { pagesData } from '../data/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { HeroInner } from '../components/sections/HeroInner';
import { NutritionFacts } from '../components/sections/NutritionFacts';

export function AboutPage() {
  const { hero, stories, values, whyOatmeal } = pagesData.about;

  usePageMeta({
    title: 'About Us',
    description: hero.subtitle,
  });

  return (
    <>
      <HeroInner breadcrumb={hero.breadcrumb} title={hero.title} subtitle={hero.subtitle} />

      {/* Brand Stories */}
      <section className="section-pad bg-cream">
        <div className="container-nudji space-y-16 lg:space-y-24">
          {stories.map((story, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div key={story.label} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-2' : ''}`} data-reveal="true">
                  <div className="overflow-hidden rounded-3xl bg-cream-dark">
                    <ImageSlot
                      src={story.image}
                      alt={story.imageAlt}
                      tone="cream"
                      rounded="rounded-3xl"
                      className="aspect-[4/4.2] w-full"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reverse ? 'lg:order-1' : ''}`} data-reveal="true" data-reveal-delay="1">
                  <SectionLabel tone="terracotta">{story.label}</SectionLabel>
                  <h2 className="heading-section mt-4 text-brand-900">{story.heading}</h2>
                  <div className="mt-5 space-y-4 text-base text-brand-900/80 leading-relaxed text-justify">
                    {story.body.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Values Grid */}
      <section className="section-pad bg-cream-dark/70 border-y border-brand-900/10">
        <div className="container-nudji">
          <div className="text-center max-w-3xl mx-auto" data-reveal="true">
            <SectionLabel tone="terracotta">{values.label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{values.heading}</h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.items.map((item, idx) => (
              <article
                key={item.title}
                data-reveal="true"
                data-reveal-delay={String(idx + 1)}
                className="nudji-card bg-white border border-brand-900/10 p-6"
              >
                <div className="w-11 h-11 rounded-2xl bg-apricot-soft text-terracotta flex items-center justify-center">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="heading-card mt-5 text-brand-900">{item.title}</h3>
                <p className="mt-2.5 text-sm text-brand-900/75 leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Oatmeal */}
      <section className="section-pad bg-cream">
        <div className="container-nudji">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6" data-reveal="true">
              <SectionLabel tone="terracotta">{whyOatmeal.label}</SectionLabel>
              <h2 className="heading-section mt-4 text-brand-900">{whyOatmeal.heading}</h2>
              <div className="mt-5 space-y-4 text-base text-brand-900/80 leading-relaxed text-justify">
                {whyOatmeal.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {whyOatmeal.note && (
                <p className="mt-6 rounded-xl bg-cream-dark border border-brand-900/10 px-4 py-3 text-xs text-brand-900/70">
                  {whyOatmeal.note}
                </p>
              )}
            </div>

            <div className="lg:col-span-6" data-reveal="true" data-reveal-delay="1">
              <div className="overflow-hidden rounded-3xl bg-cream-dark">
                <ImageSlot
                  src={whyOatmeal.image}
                  alt={whyOatmeal.imageAlt}
                  tone="cream"
                  rounded="rounded-3xl"
                  className="aspect-[4/3.6] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <NutritionFacts />
      <FaqAccordion />
      <CtaBanner />
    </>
  );
}
