import { nudjiConfig } from '../data/nudji';
import { reviewsData } from '../data/reviews';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { HeroInner } from '../components/sections/HeroInner';

export function ReviewsPage() {
  usePageMeta({
    title: 'Customer Reviews',
    description:
      'Sample customer review layout for Nudji Daily oatmeal meal replacement. Replace placeholders with verified buyer reviews before launch.',
  });

  return (
    <>
      <HeroInner
        breadcrumb="Reviews"
        title="WHAT DAILY MOVERS SAY."
        subtitle="Community notes from early mornings, post-workout shakes, and carry-on flights."
      />

      <section className="section-pad bg-cream">
        <div className="container-nudji">
          {/* Placeholder Banner */}
          {reviewsData.isPlaceholder && (
            <div className="mb-10 rounded-2xl border border-terracotta/30 bg-terracotta-soft px-6 py-5 text-brand-900">
              <p className="text-xs font-bold uppercase tracking-widest text-terracotta-dark">
                {reviewsData.placeholderBannerTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-900/80">
                {reviewsData.placeholderBannerText}
              </p>
            </div>
          )}

          {/* Summary Card */}
          <div className="nudji-card bg-brand-900 text-cream p-7 sm:p-10 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div>
                <p className="font-display font-extrabold text-6xl text-apricot leading-none">
                  {reviewsData.summary.rating}
                  <span className="text-2xl text-cream/60 font-semibold">/{reviewsData.summary.outOf}</span>
                </p>
                <div className="mt-2 flex items-center gap-1 text-apricot" aria-label="Sample 5 star rating">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Icon key={n} name="star" className="w-4 h-4" />
                  ))}
                </div>
              </div>
              <div className="border-l border-cream/15 pl-6">
                <SectionLabel tone="apricot">RATING OVERVIEW</SectionLabel>
                <p className="mt-2 text-sm text-cream/80">{reviewsData.summary.totalLabel}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {reviewsData.summary.highlights.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cream/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-cream"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviewsData.items.map((review, idx) => (
              <article
                key={review.author}
                data-reveal="true"
                data-reveal-delay={String((idx % 3) + 1)}
                className="nudji-card bg-white border border-brand-900/10 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-apricot" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Icon key={i} name="star" className="w-4 h-4" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-brand-900/50">{review.date}</span>
                  </div>

                  <p className="text-sm text-brand-900/80 leading-relaxed">“{review.quote}”</p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-900/10">
                  <p className="font-display font-bold uppercase text-base text-brand-900">{review.author}</p>
                  <p className="text-xs text-terracotta font-semibold">{review.context}</p>
                  <p className="mt-1 text-[11px] text-brand-900/50">{review.source}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button href={nudjiConfig.shop.shopeeUrl} external variant="dark" size="lg">
              See Live Reviews on Shopee
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
