import { pagesData } from '../../data/pages';
import { Icon } from '../Icon';
import { SectionLabel } from '../SectionLabel';

export function FeaturesGrid({ data = pagesData.home.features, bgClass = 'bg-cream' }) {
  return (
    <section className={`section-pad ${bgClass}`}>
      <div className="container-nudji">
        <div className="text-center max-w-3xl mx-auto" data-reveal="true">
          <SectionLabel tone="terracotta">{data.label}</SectionLabel>
          <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
          {data.subtitle && (
            <p className="mt-4 text-sm sm:text-base text-brand-900/70">{data.subtitle}</p>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.items.map((item, idx) => (
            <article
              key={item.title}
              data-reveal="true"
              data-reveal-delay={String((idx % 3) + 1)}
              className="nudji-card-hover bg-cream-dark border border-brand-900/10 p-7 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-white text-terracotta shadow-nudji-soft flex items-center justify-center">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="heading-card mt-6 text-brand-900">{item.title}</h3>
                <p className="mt-2.5 text-sm text-brand-900/75 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
