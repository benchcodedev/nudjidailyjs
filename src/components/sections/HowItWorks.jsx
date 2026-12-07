import { pagesData } from '../../data/pages';
import { Button } from '../Button';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function HowItWorks({ data = pagesData.home.howItWorks, showCta = true }) {
  return (
    <section className="section-pad bg-cream border-t border-brand-900/10">
      <div className="container-nudji">
        <div className="text-center max-w-3xl mx-auto" data-reveal="true">
          <SectionLabel tone="terracotta">{data.label}</SectionLabel>
          <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
          <p className="mt-4 text-sm sm:text-base text-brand-900/75">{data.subtitle}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {data.steps.map((step, idx) => (
            <article key={step.number} className="flex flex-col" data-reveal="true" data-reveal-delay={String(idx + 1)}>
              <div className="relative rounded-3xl bg-white p-2.5 border border-brand-900/10 shadow-nudji-card">
                <div className="aspect-[4/3.6] overflow-hidden rounded-2xl bg-cream-dark">
                  <ImageSlot
                    src={step.image}
                    alt={step.alt}
                    tone="cream"
                    rounded="rounded-2xl"
                    className="w-full h-full"
                  />
                </div>
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-brand-900 text-apricot font-display font-extrabold text-base flex items-center justify-center ring-4 ring-cream shadow-md">
                  {step.number}
                </span>
              </div>

              <div className="mt-8 text-center px-2">
                <h3 className="heading-card text-brand-900">{step.title}</h3>
                <p className="mt-2.5 text-sm text-brand-900/75 leading-relaxed">{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        {showCta && (
          <div className="mt-12 text-center" data-reveal="true">
            <Button to="/how-to-use" variant="dark" size="lg">
              {data.cta}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
