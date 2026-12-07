import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Swiper from 'swiper';
import { Navigation, Pagination, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { productsData } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function FlavorsCarousel() {
  const swiperElRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const paginationElRef = useRef(null);

  const { isFavorite, toggleFavorite, addToCart, setCartOpen } = useStore();

  // Duplicate variants (3 -> 6) so loop + centeredSlides + slidesPerView: 3 stays seamless
  const slides = [...productsData.variants, ...productsData.variants];

  useEffect(() => {
    if (!swiperElRef.current) return undefined;

    const instance = new Swiper(swiperElRef.current, {
      modules: [Navigation, Pagination, Keyboard, A11y],
      loop: true,
      centeredSlides: true,
      grabCursor: true,
      speed: 500,
      slidesPerView: 1.18,
      spaceBetween: 16,
      breakpoints: {
        640: { slidesPerView: 1.7, spaceBetween: 20 },
        1024: { slidesPerView: 3, spaceBetween: 24 },
      },
      keyboard: { enabled: true },
      navigation: {
        prevEl: prevBtnRef.current,
        nextEl: nextBtnRef.current,
      },
      pagination: {
        el: paginationElRef.current,
        clickable: true,
      },
    });

    return () => {
      instance.destroy(true, true);
    };
  }, []);

  return (
    <section id="flavors" className="section-pad bg-cream border-t border-brand-900/10 overflow-hidden">
      <div className="container-nudji">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6" data-reveal="true">
          <div className="max-w-2xl">
            <SectionLabel tone="terracotta">FLAVORS & PACKS</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">PICK YOUR DAILY FAVORITE.</h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="max-w-xs text-xs sm:text-sm text-brand-900/70 leading-relaxed">
              Every sachet delivers ~240 kcal, 14g protein, 9g fiber, and ~1.5g fat with cold water.
            </p>
            <div className="flex items-center gap-2">
              <button
                ref={prevBtnRef}
                type="button"
                aria-label="Previous flavor slide"
                className="w-10 h-10 rounded-full border border-brand-900/20 bg-white text-brand-900 hover:bg-brand-900 hover:text-apricot transition-colors flex items-center justify-center shadow-sm"
              >
                <Icon name="chevron-left" className="w-4 h-4" />
              </button>
              <button
                ref={nextBtnRef}
                type="button"
                aria-label="Next flavor slide"
                className="w-10 h-10 rounded-full border border-brand-900/20 bg-white text-brand-900 hover:bg-brand-900 hover:text-apricot transition-colors flex items-center justify-center shadow-sm"
              >
                <Icon name="chevron-right" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Swiper Carousel */}
        <div className="mt-10 relative">
          <div ref={swiperElRef} className="swiper flavors-swiper">
            <div className="swiper-wrapper items-stretch">
              {slides.map((variant, idx) => {
                const fav = isFavorite(variant.slug);
                return (
                  <div key={`${variant.slug}-${idx}`} className="swiper-slide h-auto">
                    <article className="flavor-card h-full rounded-3xl bg-white border border-brand-900/10 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="inline-flex items-center rounded-full bg-cream-dark px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-900">
                            {variant.badge}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(variant.slug)}
                            aria-label={fav ? `Remove ${variant.name} from favorites` : `Save ${variant.name} to favorites`}
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                              fav
                                ? 'bg-terracotta border-terracotta text-white'
                                : 'border-brand-900/15 text-brand-900/60 hover:text-terracotta'
                            }`}
                          >
                            <Icon name="heart" className="w-4 h-4" />
                          </button>
                        </div>

                        <Link to={`/products/${variant.slug}`} className="block overflow-hidden rounded-2xl bg-cream-dark aspect-[4/3.5]">
                          <ImageSlot
                            src={variant.image}
                            alt={variant.name}
                            tone={variant.tone}
                            rounded="rounded-2xl"
                            className="w-full h-full"
                          />
                        </Link>

                        <div className="mt-5">
                          <p className="text-[11px] uppercase tracking-widest text-terracotta font-semibold">
                            {variant.subtitle}
                          </p>
                          <h3 className="heading-card mt-1 text-brand-900">{variant.name}</h3>
                          <p className="mt-2 text-sm text-brand-900/75 leading-relaxed line-clamp-3">
                            {variant.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-brand-900/10 flex items-center justify-between gap-3">
                        <Link
                          to={`/products/${variant.slug}`}
                          className="flavor-card-cta inline-flex items-center justify-center flex-1 rounded-full border border-brand-900/20 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-900 transition-colors hover:bg-brand-900 hover:text-white"
                        >
                          View Details
                        </Link>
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
                          aria-label={`Add ${variant.name} to quick list`}
                          className="w-10 h-10 shrink-0 rounded-full bg-cream-dark text-brand-900 hover:bg-apricot transition-colors flex items-center justify-center"
                        >
                          <Icon name="bag" className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>

            <div ref={paginationElRef} className="swiper-pagination !bottom-0" />
          </div>
        </div>

        <div className="mt-6 text-center">
          <Button to="/products" variant="dark" size="md">
            See All Packs & Prices
          </Button>
        </div>
      </div>
    </section>
  );
}
