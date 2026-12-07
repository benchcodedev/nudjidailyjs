import { nudjiConfig } from '../../data/nudji';
import { pagesData } from '../../data/pages';
import { Button } from '../Button';
import { ImageSlot } from '../ImageSlot';

export function HeroHome() {
  const { hero } = pagesData.home;

  return (
    <section className="hero-botanical-bg relative overflow-hidden min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 text-cream">
      {/* Subtle layered botanical & oat grain SVG accents */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <path
          d="M-60 640C180 520 340 690 540 560C710 450 640 240 840 160"
          stroke="#F7B452"
          strokeWidth="2"
        />
        <ellipse cx="180" cy="180" rx="56" ry="96" transform="rotate(-28 180 180)" stroke="#F7B452" strokeWidth="1.5" />
        <ellipse cx="1290" cy="210" rx="46" ry="82" transform="rotate(24 1290 210)" stroke="#E56A36" strokeWidth="1.5" />
        <ellipse cx="1180" cy="760" rx="68" ry="118" transform="rotate(-18 1180 760)" stroke="#F7B452" strokeWidth="1.5" />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-terracotta/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-apricot/15 blur-3xl"
      />

      <div className="container-nudji relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-apricot/35 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-apricot backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-apricot" aria-hidden="true" />
              {hero.badge}
            </span>

            <h1 className="heading-hero mt-5 text-white">
              <span className="block">{hero.line1}</span>
              <span className="hero-selection-box">
                <span>{hero.lineHighlight}</span>
                <span className="hero-selection-handle -top-1 -left-1" aria-hidden="true" />
                <span className="hero-selection-handle -top-1 -right-1" aria-hidden="true" />
                <span className="hero-selection-handle -bottom-1 -left-1" aria-hidden="true" />
                <span className="hero-selection-handle -bottom-1 -right-1" aria-hidden="true" />
              </span>
              <span className="block">{hero.line3}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-cream/85 leading-relaxed">
              {hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href={nudjiConfig.shop.shopeeUrl} external variant="apricot" size="lg">
                {hero.primaryCta}
              </Button>
              <Button to="/products" variant="outline-white" size="lg" arrow={false}>
                {hero.secondaryCta}
              </Button>
            </div>

            {/* Verified Macro Highlights Strip */}
            <div className="mt-10 pt-7 border-t border-cream/15 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
              {nudjiConfig.nutritionSummary.map((item) => (
                <div key={item.label}>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl text-apricot leading-none">
                    {item.value}
                    <span className="text-base ml-0.5 text-cream/80">{item.unit}</span>
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-cream/70">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Product Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-terracotta/30 via-apricot/20 to-transparent blur-xl"
              />
              <div className="relative rounded-[2rem] overflow-hidden border border-cream/20 bg-brand-800/40 shadow-2xl">
                <ImageSlot
                  src={hero.image}
                  alt={hero.imageAlt}
                  eager
                  width={900}
                  height={1080}
                  tone="dark"
                  rounded="rounded-[2rem]"
                  className="aspect-[4/5] w-full"
                />
                {/* Floating Practical Badge */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-brand-950/85 backdrop-blur-md border border-cream/15 px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-apricot font-semibold">Cold or Room-Temp Water</p>
                    <p className="text-xs text-cream/85">Mix or shake in 15–20 sec — no hot water</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-terracotta px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    ~240 kcal
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
