import { Link } from 'react-router-dom';
import { articlesData } from '../../data/articles';
import { Button } from '../Button';
import { ImageSlot } from '../ImageSlot';
import { SectionLabel } from '../SectionLabel';

export function ResourcesTeaser() {
  const featured = articlesData.items.slice(0, 3);

  return (
    <section className="section-pad bg-cream border-t border-brand-900/10">
      <div className="container-nudji">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6" data-reveal="true">
          <div className="max-w-2xl">
            <SectionLabel tone="terracotta">RESOURCES & GUIDES</SectionLabel>
            <h2 className="heading-section mt-4 text-brand-900">SIMPLE IDEAS FOR BUSY DAYS.</h2>
          </div>
          <Button to="/resources" variant="outline-dark" size="md">
            All Resources
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((article, idx) => (
            <article
              key={article.slug}
              data-reveal="true"
              data-reveal-delay={String(idx + 1)}
              className="nudji-card-hover bg-white border border-brand-900/10 p-4 flex flex-col justify-between"
            >
              <div>
                <Link to={`/resources/${article.slug}`} className="block overflow-hidden rounded-2xl bg-cream-dark aspect-[16/10]">
                  <ImageSlot
                    src={article.image}
                    alt={article.title}
                    tone="cream"
                    rounded="rounded-2xl"
                    className="w-full h-full"
                  />
                </Link>

                <div className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-terracotta">
                  <span>{article.category}</span>
                  <span className="text-brand-900/30">•</span>
                  <span className="text-brand-900/55">{article.readTime}</span>
                </div>

                <h3 className="font-display font-bold uppercase text-xl leading-tight text-brand-900 mt-2">
                  <Link to={`/resources/${article.slug}`} className="hover:text-terracotta transition-colors">
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm text-brand-900/75 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-brand-900/10">
                <Link
                  to={`/resources/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-900 hover:text-terracotta transition-colors"
                >
                  Read Guide <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
