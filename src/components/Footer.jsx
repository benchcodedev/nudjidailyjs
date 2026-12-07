import { Link } from 'react-router-dom';
import { nudjiConfig } from '../data/nudji';
import { BrandLogo } from './BrandLogo';
import { Icon } from './Icon';

export function Footer() {
  const { brand, shop, contact, footer } = nudjiConfig;

  return (
    <footer className="bg-brand-950 text-white pt-16 md:pt-24 pb-10 border-t border-white/10">
      <div className="container-nudji">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-14 border-b border-white/10">
          {/* Left Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              aria-label={`${brand.name} — Back to Home`}
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot rounded-full pr-1"
            >
              <BrandLogo variant="light" size="lg" />
            </Link>

            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              {brand.tagline} Approx. 240 kcal, 14g protein, and 9g fiber per sachet — just shake with cold or room-temp water.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nudji Daily Instagram"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 hover:border-apricot hover:text-apricot transition-colors"
              >
                <Icon name="instagram" className="w-4 h-4" />
                <span>{brand.instagramHandle}</span>
              </a>
              <a
                href={shop.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nudji Daily Shopee"
                className="inline-flex items-center gap-2 rounded-full border border-apricot/40 bg-apricot/10 px-4 py-2 text-xs font-semibold text-apricot hover:bg-apricot hover:text-ink transition-colors"
              >
                <Icon name="shop" className="w-4 h-4" />
                <span>Shop on Shopee</span>
              </a>
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8">
            <div>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-apricot mb-4">Menu</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {footer.menu.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-apricot transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-apricot mb-4">Information</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {footer.info.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="hover:text-apricot transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider text-apricot mb-4">Contact</h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li>
                  <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-apricot transition-colors">
                    <Icon name="instagram" className="w-4 h-4 shrink-0 text-apricot" />
                    <span>Instagram {brand.instagramHandle}</span>
                  </a>
                </li>
                <li>
                  <a href={shop.shopeeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-apricot transition-colors">
                    <Icon name="shop" className="w-4 h-4 shrink-0 text-apricot" />
                    <span>{shop.shopeeLabel}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2">
                  <Icon name="mail" className="w-4 h-4 shrink-0 text-apricot mt-0.5" />
                  <a href={`mailto:${contact.email}`} className="hover:text-apricot transition-colors break-all">
                    {contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="map-pin" className="w-4 h-4 shrink-0 text-apricot mt-0.5" />
                  <span className="text-white/65 leading-relaxed">{contact.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant Full-Width White Rounded Wordmark Card */}
        <div className="my-10 md:my-12 rounded-3xl bg-white px-5 sm:px-8 md:px-12 py-6 sm:py-9 md:py-12 overflow-hidden">
          <Link to="/" aria-label={`${brand.wordmark} — Home`} className="block w-full text-center select-none">
            <BrandLogo size="giant" />
          </Link>
        </div>

        {/* Bottom Copyright & Trademark Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60 pt-2">
          <p>
            &copy; {brand.copyrightYear} {brand.name}. All rights reserved.
          </p>

          <p className="inline-flex items-center gap-1.5 text-white/70">
            <span>Crafted by</span>
            <span className="font-display font-extrabold text-sm tracking-[0.14em] uppercase text-apricot">{brand.trademark}</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-apricot transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">•</span>
            <Link to="/terms" className="hover:text-apricot transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">•</span>
            <a href="/sitemap.xml" className="hover:text-apricot transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
