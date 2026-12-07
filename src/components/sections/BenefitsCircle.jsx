import { pagesData } from '../../data/pages';
import { Icon } from '../Icon';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function BenefitsCircle({ data = pagesData.home.benefits }) {
  return (
    <section className="section-pad bg-cream-dark/70 border-y border-brand-900/10 overflow-hidden">
      <div className="container-nudji">
        <div className="text-center max-w-3xl mx-auto" data-reveal="true">
          <SectionLabel tone="terracotta">{data.label}</SectionLabel>
          <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
          <p className="mt-4 text-sm sm:text-base text-brand-900/75">{data.subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left 3 Points */}
          <div className="lg:col-span-4 space-y-7 order-2 lg:order-1">
            {data.left.map((item, idx) => (
              <div
                key={item.title}
                data-reveal="true"
                data-reveal-delay={String(idx + 1)}
                className="flex items-start gap-4 lg:flex-row-reverse lg:text-right"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-white border border-brand-900/10 text-terracotta shadow-nudji-soft flex items-center justify-center">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold uppercase text-lg tracking-tight text-brand-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-900/75 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Product Circle */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center" data-reveal="true">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-apricot/35 p-3 shadow-nudji-card border border-brand-900/10">
              <div className="w-full h-full rounded-full overflow-hidden bg-white">
                <ImageSlot
                  src={data.centerImage}
                  alt={data.centerImageAlt}
                  tone="cream"
                  rounded="rounded-full"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>

          {/* Right 3 Points */}
          <div className="lg:col-span-4 space-y-7 order-3">
            {data.right.map((item, idx) => (
              <div
                key={item.title}
                data-reveal="true"
                data-reveal-delay={String(idx + 1)}
                className="flex items-start gap-4"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-white border border-brand-900/10 text-terracotta shadow-nudji-soft flex items-center justify-center">
                  <Icon name={item.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold uppercase text-lg tracking-tight text-brand-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-brand-900/75 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
