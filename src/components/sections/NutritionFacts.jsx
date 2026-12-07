import { nudjiConfig } from '../../data/nudji';
import { SectionLabel } from '../SectionLabel';

export function NutritionFacts({ heading = 'CLEAR NUMBERS PER SACHET.', label = 'NUTRITION SNAPSHOT' }) {
  return (
    <section className="section-pad bg-cream-dark/70 border-y border-brand-900/10">
      <div className="container-nudji">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal="true">
          <div>
            <SectionLabel tone="terracotta">{label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{heading}</h2>
          </div>
          <span className="inline-flex w-fit items-center rounded-full bg-brand-900 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-apricot">
            Cold or Room-Temp Water Only
          </span>
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {nudjiConfig.nutritionSummary.map((item, idx) => (
            <div
              key={item.label}
              data-reveal="true"
              data-reveal-delay={String(idx + 1)}
              className="nudji-card bg-white border border-brand-900/10 p-6 sm:p-7"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-terracotta">
                {item.label}
              </p>
              <p className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-brand-900 leading-none">
                {item.value}
                <span className="text-xl sm:text-2xl text-brand-900/60 ml-1">{item.unit}</span>
              </p>
              <p className="mt-3 text-xs sm:text-sm text-brand-900/70">{item.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
