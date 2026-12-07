import { Link } from 'react-router-dom';
import { pagesData } from '../../data/pages';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function ProductShowcaseBento({ data = pagesData.home.bento }) {
  return (
    <section className="section-pad bg-cream border-t border-brand-900/10">
      <div className="container-nudji">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-reveal="true">
          <div className="max-w-2xl">
            <SectionLabel tone="terracotta">{data.label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-brand-900/75 leading-relaxed">
            {data.subtitle}
          </p>
        </div>

        {/* 3-Column Asymmetrical Bento Collage */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Column 1 */}
          <div className="md:col-span-4 flex flex-col gap-5" data-reveal="true" data-reveal-delay="1">
            <div className="nudji-card bg-brand-900 text-cream p-7 flex flex-col justify-between min-h-[190px]">
              <span className="inline-flex w-fit items-center rounded-full border border-apricot/40 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-apricot">
                Daily Ritual
              </span>
              <div className="mt-6">
                <h3 className="heading-card text-white">{data.darkCardTitle}</h3>
                <p className="mt-2 text-sm text-cream/80 leading-relaxed">{data.darkCardBody}</p>
              </div>
            </div>

            <div className="nudji-card flex-1 bg-white p-2.5 border border-brand-900/10 overflow-hidden min-h-[280px]">
              <ImageSlot
                src="flavor-mix.jpg"
                alt="Nudji Daily Hojicha and Taro sachets ready to mix"
                tone="cream"
                rounded="rounded-2xl"
                className="w-full h-full min-h-[260px]"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="md:col-span-4 flex flex-col gap-5" data-reveal="true" data-reveal-delay="2">
            <div className="nudji-card bg-white p-2.5 border border-brand-900/10 overflow-hidden h-[200px]">
              <ImageSlot
                src="usecase-morning.jpg"
                alt="Shaking Nudji Daily during a morning commute"
                tone="cream"
                rounded="rounded-2xl"
                className="w-full h-full"
              />
            </div>

            <div className="nudji-card bg-cream-dark border border-brand-900/10 p-7 flex flex-col justify-center">
              <p className="text-[11px] font-bold uppercase tracking-widest text-terracotta">
                {data.accentCardLabel}
              </p>
              <h3 className="heading-card mt-2 text-brand-900">{data.textCardTitle}</h3>
              <p className="mt-2 text-sm text-brand-900/75 leading-relaxed">{data.textCardBody}</p>
            </div>

            <div className="nudji-card flex-1 bg-white p-2.5 border border-brand-900/10 overflow-hidden min-h-[160px]">
              <ImageSlot
                src="usecase-travel.jpg"
                alt="Packing Nudji Daily sachets in a travel bag"
                tone="cream"
                rounded="rounded-2xl"
                className="w-full h-full min-h-[150px]"
              />
            </div>
          </div>

          {/* Column 3 */}
          <div className="md:col-span-4 flex flex-col gap-5" data-reveal="true" data-reveal-delay="3">
            <div className="nudji-card flex-1 bg-white p-2.5 border border-brand-900/10 overflow-hidden min-h-[300px]">
              <ImageSlot
                src="usecase-workout.jpg"
                alt="Enjoying a chilled Nudji Daily shake after a workout"
                tone="cream"
                rounded="rounded-2xl"
                className="w-full h-full min-h-[280px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="nudji-card bg-white p-2 border border-brand-900/10 overflow-hidden aspect-square">
                <ImageSlot
                  src="flavor-hojicha.jpg"
                  alt="Nudji Daily Hojicha sachet"
                  tone="cream"
                  rounded="rounded-2xl"
                  className="w-full h-full"
                />
              </div>
              <Link
                to="/products"
                className="nudji-card bg-terracotta hover:bg-terracotta-dark text-white p-5 flex flex-col justify-between transition-colors"
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-white/80">
                  Flavors
                </span>
                <div>
                  <p className="font-display font-extrabold text-2xl uppercase leading-none">
                    Hojicha & Taro
                  </p>
                  <p className="mt-1.5 text-xs text-white/85">Explore Packs →</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
