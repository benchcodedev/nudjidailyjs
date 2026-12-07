import { nudjiConfig } from '../../data/nudji';
import { pagesData } from '../../data/pages';
import { Button } from '../Button';
import { AVAILABLE_IMAGES, ImageSlot } from '../ImageSlot';
import { QrCode } from '../QrCode';

export function CtaBanner({ data = pagesData.home.ctaBanner }) {
  const hasSkyPhoto = Boolean(data.skyImage && AVAILABLE_IMAGES.has(data.skyImage));

  return (
    <section className="section-pad bg-cream pt-6 pb-16 sm:pb-24">
      <div className="container-nudji">
        <div
          className="cta-sky-bg relative rounded-[2rem] overflow-hidden border border-brand-900/10 shadow-nudji-card"
          data-reveal="true"
        >
          {hasSkyPhoto && (
            <img
              src={`/images/${data.skyImage}`}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-900/20 via-transparent to-brand-900/15"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 lg:p-14">
            {/* Left White Card with Headline, QR & Buttons */}
            <div className="lg:col-span-6 bg-white/90 backdrop-blur-md rounded-3xl p-7 sm:p-10 shadow-nudji-card border border-white">
              <h2 className="heading-display text-brand-900">{data.heading}</h2>
              <p className="mt-3 text-sm sm:text-base text-brand-900/75 leading-relaxed">
                {data.subtitle}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-6">
                <QrCode url={nudjiConfig.shop.qrTargetUrl} caption={nudjiConfig.shop.qrCaption} />

                <div className="flex flex-col gap-3 flex-1">
                  <Button href={nudjiConfig.shop.shopeeUrl} external variant="dark" size="md">
                    Shop on Shopee
                  </Button>
                  <Button href={nudjiConfig.brand.instagramUrl} external variant="outline-dark" size="md" arrow={false}>
                    {nudjiConfig.brand.instagramHandle}
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Product Photo */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 bg-white">
                <ImageSlot
                  src={data.productImage}
                  alt={data.productAlt}
                  tone="cream"
                  rounded="rounded-2xl"
                  className="aspect-[4/4.2] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
