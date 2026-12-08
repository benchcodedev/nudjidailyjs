import { nudjiConfig } from '../../data/nudji';
import { pagesData } from '../../data/pages';
import { Button } from '../Button';
import { ImageSlot } from '../ImageSlot';

export function HeroHome() {
  const { hero } = pagesData.home;

  return (
    <section className="hero-botanical-bg relative overflow-hidden min-h-[88vh] lg:min-h-[92vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 text-cream">
      <div className="container-nudji relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Copy Column — Clean Minimalist Typographic Hierarchy */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-apricot/95">
              <span className="w-1.5 h-1.5 rounded-full bg-terracotta" aria-hidden="true" />
              <span>{hero.badge}</span>
            </p>

            <h1 className="heading-hero mt-5 text-white">
              <span className="block">{hero.line1}</span>
              <span className="block text-apricot">{hero.lineHighlight}</span>
              <span className="block">{hero.line3}</span>
            </h1>

            <p className="mt-6 max-w-lg text-base sm:text-lg text-cream/80 leading-relaxed text-justify">
              {hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href={nudjiConfig.shop.shopeeUrl} external variant="apricot" size="lg">
                {hero.primaryCta}
              </Button>
              <Button to="/products" variant="outline-white" size="lg" arrow={false}>
                {hero.secondaryCta}
              </Button>
            </div>

            {/* Minimalist Macro Strip */}
            <div className="mt-12 pt-6 border-t border-cream/10 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-lg">
              {nudjiConfig.nutritionSummary.map((item) => (
                <div key={item.label}>
                  <p className="font-display font-bold text-2xl sm:text-3xl text-apricot leading-none tracking-tight">
                    {item.value}
                    <span className="text-sm font-sans font-medium ml-0.5 text-cream/70">{item.unit}</span>
                  </p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-cream/60">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Product Image Column — Clean Edge-to-Edge Frame */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md lg:max-w-none overflow-hidden rounded-3xl shadow-2xl">
              <ImageSlot
                src={hero.image}
                alt={hero.imageAlt}
                eager
                width={900}
                height={1080}
                tone="dark"
                rounded="rounded-3xl"
                className="aspect-[4/4.8] w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
