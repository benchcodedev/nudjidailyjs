import { pagesData } from '../../data/pages';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function ModernProblem({ data = pagesData.home.modernProblem }) {
  return (
    <section className="section-pad bg-cream overflow-hidden">
      <div className="container-nudji">
        <div className="text-center max-w-3xl mx-auto" data-reveal="true">
          <SectionLabel tone="terracotta">{data.label}</SectionLabel>
          <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
        </div>

        {/* 4 Tilted Polaroid Use-Case Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-5 items-stretch">
          {data.cards.map((card, index) => (
            <div
              key={card.title}
              data-reveal="true"
              data-reveal-delay={String(index + 1)}
              className={`bg-white p-3.5 pb-5 rounded-3xl border border-brand-900/10 shadow-nudji-card transition-all duration-300 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-nudji-card-hover flex flex-col ${card.rotation || ''}`}
            >
              <div className="aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-cream-dark">
                <ImageSlot
                  src={card.image}
                  alt={card.alt}
                  tone="cream"
                  rounded="rounded-2xl"
                  className="w-full h-full"
                />
              </div>
              <div className="pt-4 text-center">
                <p className="font-display font-extrabold text-xl uppercase tracking-tight text-brand-900">
                  {card.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-sm sm:text-base text-brand-900/70 max-w-xl mx-auto" data-reveal="true">
          {data.caption}
        </p>
      </div>
    </section>
  );
}
