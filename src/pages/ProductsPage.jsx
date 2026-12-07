import { useState } from 'react';
import { Link } from 'react-router-dom';
import { nudjiConfig } from '../data/nudji';
import { productsData } from '../data/products';
import { useStore } from '../context/StoreContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { ComparisonTable } from '../components/sections/ComparisonTable';
import { CtaBanner } from '../components/sections/CtaBanner';
import { HeroInner } from '../components/sections/HeroInner';
import { NutritionFacts } from '../components/sections/NutritionFacts';

const FILTERS = [
  { id: 'all', label: 'All Options' },
  { id: 'single', label: 'Single Flavors' },
  { id: 'bundle', label: 'Bundles (6 & 12)' },
];

export function ProductsPage() {
  const [filter, setFilter] = useState('all');
  const { isFavorite, toggleFavorite, addToCart, setCartOpen } = useStore();

  usePageMeta({
    title: 'Products & Flavors',
    description:
      'Explore Nudji Daily Hojicha, Taro, and Mix Pack oatmeal meal replacement options. Approx. 240 kcal, 14g protein, and 9g fiber per sachet.',
  });

  const filteredVariants = productsData.variants.filter((v) =>
    filter === 'all' ? true : v.category === filter || v.availableIn?.includes(filter)
  );

  return (
    <>
      <HeroInner
        breadcrumb="Products"
        title="MEET YOUR DAILY OATMEAL LINEUP."
        subtitle="Practical sachets crafted to mix effortlessly with cold or room-temperature water — pick Hojicha, Taro, or a Mix Pack."
      >
        <Button href={nudjiConfig.shop.shopeeUrl} external variant="apricot" size="md">
          Visit Shopee Official Store
        </Button>
      </HeroInner>

      {/* Packages Pricing Overview */}
      <section className="section-pad bg-cream">
        <div className="container-nudji">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal="true">
            <div>
              <SectionLabel tone="terracotta">PACK SIZES & PRICING</SectionLabel>
              <h2 className="heading-section mt-4 text-brand-900">CHOOSE YOUR PACK SIZE.</h2>
            </div>
            <p className="text-xs text-brand-900/70 bg-apricot-soft/75 border border-apricot/40 rounded-xl px-4 py-2.5 max-w-md">
              {productsData.priceNote}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {productsData.packages.map((pkg, idx) => (
              <article
                key={pkg.id}
                data-reveal="true"
                data-reveal-delay={String(idx + 1)}
                className={`nudji-card border p-7 flex flex-col justify-between ${
                  pkg.id === 'pack-6'
                    ? 'bg-brand-900 text-cream border-brand-900'
                    : 'bg-white text-brand-900 border-brand-900/10'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      pkg.id === 'pack-6' ? 'bg-apricot text-brand-900' : 'bg-cream-dark text-terracotta'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <h3 className={`heading-card mt-5 ${pkg.id === 'pack-6' ? 'text-white' : 'text-brand-900'}`}>
                    {pkg.label}
                  </h3>
                  <p className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-terracotta leading-none">
                    {pkg.price}
                  </p>
                  <p className={`mt-1.5 text-xs ${pkg.id === 'pack-6' ? 'text-cream/70' : 'text-brand-900/60'}`}>
                    {pkg.pricePerSachet}
                  </p>
                  <p className={`mt-4 text-sm leading-relaxed ${pkg.id === 'pack-6' ? 'text-cream/85' : 'text-brand-900/75'}`}>
                    {pkg.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-current/10">
                  <Button
                    href={nudjiConfig.shop.shopeeUrl}
                    external
                    variant={pkg.id === 'pack-6' ? 'apricot' : 'dark'}
                    size="md"
                    className="w-full"
                  >
                    Order on Shopee
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Flavors Grid */}
      <section className="section-pad bg-cream-dark/60 border-y border-brand-900/10">
        <div className="container-nudji">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <SectionLabel tone="terracotta">FLAVORS & BUNDLES</SectionLabel>
              <h2 className="heading-section mt-3 text-brand-900">EXPLORE EACH VARIANT.</h2>
            </div>

            <div className="inline-flex flex-wrap gap-2" role="tablist" aria-label="Filter product variants">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-brand-900 text-apricot'
                        : 'bg-white text-brand-900/75 border border-brand-900/15 hover:border-brand-900/40'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredVariants.map((variant) => {
              const fav = isFavorite(variant.slug);
              return (
                <article
                  key={variant.slug}
                  className="nudji-card-hover bg-white border border-brand-900/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="rounded-full bg-cream-dark px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-900">
                        {variant.badge}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFavorite(variant.slug)}
                        aria-label={fav ? `Remove ${variant.name} from favorites` : `Favorite ${variant.name}`}
                        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                          fav
                            ? 'bg-terracotta border-terracotta text-white'
                            : 'border-brand-900/15 text-brand-900/60 hover:text-terracotta'
                        }`}
                      >
                        <Icon name="heart" className="w-4 h-4" />
                      </button>
                    </div>

                    <Link
                      to={`/products/${variant.slug}`}
                      className="block overflow-hidden rounded-2xl bg-cream-dark aspect-[4/3.5]"
                    >
                      <ImageSlot
                        src={variant.image}
                        alt={variant.name}
                        tone={variant.tone}
                        rounded="rounded-2xl"
                        className="w-full h-full"
                      />
                    </Link>

                    <p className="mt-5 text-[11px] font-bold uppercase tracking-widest text-terracotta">
                      {variant.subtitle}
                    </p>
                    <h3 className="heading-card mt-1 text-brand-900">{variant.name}</h3>
                    <p className="mt-2 text-sm text-brand-900/75 leading-relaxed">{variant.shortDescription}</p>
                    <p className="mt-3 text-xs font-semibold text-brand-900/70">{variant.priceRange}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-brand-900/10 flex items-center gap-2.5">
                    <Button to={`/products/${variant.slug}`} variant="dark" size="sm" className="flex-1">
                      View Details
                    </Button>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart({
                          slug: variant.slug,
                          name: variant.name,
                          packLabel: '6-Sachet Pack',
                          priceLabel: 'Rp134,000',
                        });
                      }}
                      className="inline-flex items-center justify-center rounded-full bg-apricot hover:bg-apricot-hover px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-900 transition-colors"
                    >
                      + List
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <NutritionFacts />
      <ComparisonTable />
      <CtaBanner />
    </>
  );
}
