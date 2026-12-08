import { pagesData } from '../../data/pages';
import { Button } from '../Button';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function AboutTeaser({ data = pagesData.home.aboutTeaser }) {
  return (
    <section className="section-pad bg-cream relative overflow-hidden border-t border-brand-900/10">
      <div className="container-nudji relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5" data-reveal="true">
            <div className="overflow-hidden rounded-3xl bg-cream-dark">
              <ImageSlot
                src={data.image}
                alt={data.imageAlt}
                width={800}
                height={920}
                tone="cream"
                rounded="rounded-3xl"
                className="aspect-[4/4.6] w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-4" data-reveal="true" data-reveal-delay="1">
            <SectionLabel tone="terracotta">{data.label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
            <p className="mt-5 text-base sm:text-lg text-brand-900/75 leading-relaxed max-w-xl text-justify">
              {data.body}
            </p>
            <div className="mt-8">
              <Button to="/about" variant="dark" size="lg">
                {data.cta}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
