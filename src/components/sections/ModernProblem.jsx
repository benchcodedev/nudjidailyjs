import { pagesData } from '../../data/pages';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function ModernProblem({ data = pagesData.home.modernProblem }) {
  return (
    <section className="section-pad bg-cream">
      <div className="container-nudji">
        <div className="text-center max-w-3xl mx-auto" data-reveal="true">
          <SectionLabel tone="terracotta">{data.label}</SectionLabel>
          <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
          <p className="mt-4 text-sm sm:text-base text-brand-900/70 max-w-xl mx-auto">
            {data.caption}
          </p>
        </div>

        {/* Clean Minimalist 4-Column Photo Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {data.cards.map((card, index) => (
            <article
              key={card.title}
              data-reveal="true"
              data-reveal-delay={String(index + 1)}
              className="group flex flex-col"
            >
              <div className="aspect-[4/4.3] w-full overflow-hidden rounded-3xl bg-cream-dark">
                <ImageSlot
                  src={card.image}
                  alt={card.alt}
                  tone="cream"
                  rounded="rounded-3xl"
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-4 font-display font-bold text-lg uppercase tracking-wide text-brand-900 text-center">
                {card.title}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
