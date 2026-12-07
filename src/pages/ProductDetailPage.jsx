import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { nudjiConfig } from '../data/nudji';
import { productsData } from '../data/products';
import { useStore } from '../context/StoreContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug } = useParams();
  const variant = productsData.variants.find((v) => v.slug === slug);

  const [selectedPack, setSelectedPack] = useState('6-Sachet Pack');
  const [qty, setQty] = useState(1);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const { isFavorite, toggleFavorite, addToCart, setCartOpen } = useStore();

  useEffect(() => {
    setActivePhotoIndex(0);
    setQty(1);
  }, [slug]);

  usePageMeta({
    title: variant ? `${variant.name} Oatmeal` : 'Product Not Found',
    description: variant ? variant.shortDescription : nudjiConfig.seo.defaultDescription,
    ogType: 'product',
  });

  if (!variant) {
    return <NotFoundPage />;
  }

  const fav = isFavorite(variant.slug);
  const gallery = variant.gallery?.length ? variant.gallery : [{ file: variant.image, alt: variant.name }];
  const activePhoto = gallery[activePhotoIndex] || gallery[0];
  const others = productsData.variants.filter((v) => v.slug !== variant.slug);

  return (
    <>
      {/* Compact Brand Header */}
      <section className="hero-botanical-bg pt-28 pb-10 text-cream">
        <div className="container-nudji">
          <nav aria-label="Breadcrumb">
            <ol className="inline-flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-cream/70">
              <li>
                <Link to="/" className="hover:text-apricot transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevron-right" className="w-3.5 h-3.5 text-cream/40" />
              </li>
              <li>
                <Link to="/products" className="hover:text-apricot transition-colors">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevron-right" className="w-3.5 h-3.5 text-cream/40" />
              </li>
              <li className="text-apricot font-semibold" aria-current="page">
                {variant.name}
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Product Showcase */}
      <section className="section-pad bg-cream pt-10">
        <div className="container-nudji">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 space-y-4">
              <div className="nudji-card bg-white p-3 border border-brand-900/10">
                <ImageSlot
                  src={activePhoto.file}
                  alt={activePhoto.alt}
                  eager
                  tone={variant.tone}
                  rounded="rounded-2xl"
                  className="aspect-[4/4] w-full"
                />
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-3 gap-3">
                  {gallery.map((photo, idx) => (
                    <button
                      key={`${photo.file}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`rounded-2xl p-1.5 border transition-all overflow-hidden bg-white ${
                        idx === activePhotoIndex
                          ? 'border-terracotta ring-2 ring-terracotta/30'
                          : 'border-brand-900/10 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ImageSlot
                        src={photo.file}
                        alt={photo.alt}
                        compact
                        tone={variant.tone}
                        rounded="rounded-xl"
                        className="aspect-square w-full"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info & Action Column */}
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between gap-4">
                <SectionLabel tone="terracotta">{variant.badge}</SectionLabel>
                <button
                  type="button"
                  onClick={() => toggleFavorite(variant.slug)}
                  aria-label={fav ? 'Remove from saved flavors' : 'Save flavor'}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    fav
                      ? 'bg-terracotta border-terracotta text-white'
                      : 'bg-white border-brand-900/15 text-brand-900 hover:border-terracotta'
                  }`}
                >
                  <Icon name="heart" className="w-4 h-4" />
                  <span>{fav ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <h1 className="heading-display mt-4 text-brand-900">{variant.name}</h1>
              <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-terracotta">
                {variant.subtitle}
              </p>

              <p className="mt-5 text-base text-brand-900/80 leading-relaxed">{variant.description}</p>

              <div className="mt-6 rounded-2xl bg-apricot-soft/70 border border-apricot/45 px-4 py-3 text-sm font-semibold text-brand-900">
                {variant.priceRange} — <span className="font-normal text-xs">{productsData.priceNote}</span>
              </div>

              {/* Pack Size & Quantity Controls */}
              <div className="mt-7 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-900/70 mb-2.5">
                    Select Pack Option
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {['6-Sachet Pack', '12-Sachet Pack', 'Single / Trial'].map((pack) => (
                      <button
                        key={pack}
                        type="button"
                        onClick={() => setSelectedPack(pack)}
                        className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                          selectedPack === pack
                            ? 'bg-brand-900 text-apricot border-brand-900'
                            : 'bg-white text-brand-900 border-brand-900/15 hover:border-brand-900/40'
                        }`}
                      >
                        {pack}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center rounded-full border border-brand-900/20 bg-white px-2 py-1">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-8 h-8 rounded-full hover:bg-cream-dark font-bold text-brand-900"
                    >
                      -
                    </button>
                    <span className="w-9 text-center text-sm font-bold text-brand-900">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-8 h-8 rounded-full hover:bg-cream-dark font-bold text-brand-900"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const matchedPkg = productsData.packages.find((p) => p.label === selectedPack);
                      addToCart({
                        slug: variant.slug,
                        name: variant.name,
                        packLabel: selectedPack,
                        priceLabel: matchedPkg ? matchedPkg.price : 'Rp134,000',
                        qty,
                      });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-apricot hover:bg-apricot-hover px-6 py-3 text-sm font-bold text-brand-900 transition-colors"
                  >
                    <Icon name="bag" className="w-4 h-4" />
                    <span>Add to Quick List</span>
                  </button>

                  <Button href={nudjiConfig.shop.shopeeUrl} external variant="dark" size="md">
                    Buy on Shopee
                  </Button>
                </div>
              </div>

              {/* Taste Notes */}
              <div className="mt-8 pt-6 border-t border-brand-900/10">
                <h2 className="heading-card text-brand-900">Taste & Texture Profile</h2>
                <ul className="mt-3 space-y-2 text-sm text-brand-900/80">
                  {variant.tasteNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
                        <Icon name="check" className="w-3 h-3" />
                      </span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-brand-900/70">
                  <strong className="uppercase tracking-wider text-brand-900">Best for:</strong> {variant.bestFor}
                </p>
              </div>

              {/* Nutrition Snapshot Table */}
              <div className="mt-7 rounded-3xl bg-white border border-brand-900/10 p-6 shadow-nudji-soft">
                <h2 className="text-xs font-bold uppercase tracking-widest text-terracotta mb-4">
                  Per-Sachet Nutrition & Prep Summary
                </h2>
                <dl className="divide-y divide-brand-900/10 text-sm">
                  {variant.nutrition.map((row) => (
                    <div key={row.label} className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-brand-900/70">{row.label}</dt>
                      <dd className="font-semibold text-brand-900 text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Other Flavors */}
          <div className="mt-20 pt-14 border-t border-brand-900/10">
            <h2 className="heading-section text-brand-900">OTHER OPTIONS TO EXPLORE</h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to={`/products/${other.slug}`}
                  className="nudji-card-hover bg-white border border-brand-900/10 p-5 flex items-center gap-5"
                >
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-cream-dark shrink-0">
                    <ImageSlot
                      src={other.image}
                      alt={other.name}
                      compact
                      tone={other.tone}
                      rounded="rounded-2xl"
                      className="w-full h-full"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                      {other.badge}
                    </span>
                    <h3 className="heading-card text-brand-900 mt-1">{other.name}</h3>
                    <p className="mt-1 text-xs text-brand-900/75 line-clamp-2">{other.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion />
      <CtaBanner />
    </>
  );
}
