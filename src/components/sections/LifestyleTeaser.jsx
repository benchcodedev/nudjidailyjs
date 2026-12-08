import { pagesData } from '../../data/pages';
import { Button } from '../Button';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function LifestyleTeaser({ data = pagesData.home.lifestyleTeaser }) {
  const [mainImg, topRightImg, bottomRightImg] = data.images;

  return (
    <section className="section-pad bg-cream">
      <div className="container-nudji">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5" data-reveal="true">
            <SectionLabel tone="terracotta">{data.label}</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">{data.heading}</h2>
            <p className="mt-5 text-base text-brand-900/75 leading-relaxed text-justify">{data.body}</p>
            <div className="mt-8">
              <Button to="/lifestyle" variant="dark" size="lg">
                {data.cta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7" data-reveal="true" data-reveal-delay="1">
            <div className="grid grid-cols-12 gap-4 items-stretch">
              <div className="col-span-7 overflow-hidden rounded-3xl bg-cream-dark">
                <ImageSlot
                  src={mainImg.file}
                  alt={mainImg.alt}
                  tone="cream"
                  rounded="rounded-3xl"
                  className="aspect-[3/4] w-full h-full"
                />
              </div>
              <div className="col-span-5 flex flex-col gap-4">
                <div className="flex-1 overflow-hidden rounded-3xl bg-cream-dark">
                  <ImageSlot
                    src={topRightImg.file}
                    alt={topRightImg.alt}
                    tone="cream"
                    rounded="rounded-3xl"
                    className="w-full h-full min-h-[150px]"
                  />
                </div>
                <div className="flex-1 overflow-hidden rounded-3xl bg-cream-dark">
                  <ImageSlot
                    src={bottomRightImg.file}
                    alt={bottomRightImg.alt}
                    tone="cream"
                    rounded="rounded-3xl"
                    className="w-full h-full min-h-[150px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
