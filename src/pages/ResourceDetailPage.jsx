import { Link, useParams } from 'react-router-dom';
import { articlesData } from '../data/articles';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { NotFoundPage } from './NotFoundPage';

export function ResourceDetailPage() {
  const { slug } = useParams();
  const article = articlesData.items.find((a) => a.slug === slug);

  usePageMeta({
    title: article ? article.title : 'Article Not Found',
    description: article ? article.excerpt : articlesData.placeholderNotice,
    ogType: 'article',
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const related = articlesData.items.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <section className="hero-botanical-bg pt-28 pb-14 text-cream">
        <div className="container-nudji max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="inline-flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-cream/70">
              <li>
                <Link to="/" className="hover:text-apricot transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevron-right" className="w-3.5 h-3.5 text-cream/40" />
              </li>
              <li>
                <Link to="/resources" className="hover:text-apricot transition-colors">
                  Resources
                </Link>
              </li>
              <li aria-hidden="true">
                <Icon name="chevron-right" className="w-3.5 h-3.5 text-cream/40" />
              </li>
              <li className="text-apricot font-semibold" aria-current="page">
                {article.category}
              </li>
            </ol>
          </nav>

          <SectionLabel tone="apricot">{article.category}</SectionLabel>
          <h1 className="heading-display mt-4 text-white">{article.title}</h1>
          <p className="mt-4 text-sm text-cream/70">
            {article.date} • {article.readTime}
          </p>
        </div>
      </section>

      <section className="section-pad bg-cream pt-12">
        <div className="container-nudji max-w-4xl">
          <div className="nudji-card bg-white p-3 border border-brand-900/10 mb-10">
            <ImageSlot
              src={article.image}
              alt={article.title}
              eager
              tone="cream"
              rounded="rounded-2xl"
              className="aspect-[16/9] w-full"
            />
          </div>

          <article className="nudji-card bg-white border border-brand-900/10 p-6 sm:p-10 space-y-5">
            <p className="text-lg font-medium text-brand-900 leading-relaxed border-b border-brand-900/10 pb-5">
              {article.excerpt}
            </p>

            {article.body.map((block, idx) => {
              if (block.type === 'heading') {
                return (
                  <h2 key={idx} className="heading-card pt-3 text-brand-900">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={idx} className="space-y-2.5 pl-1">
                    {block.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-brand-900/80">
                        <span className="mt-1 w-4 h-4 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">
                          <Icon name="check" className="w-2.5 h-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'note') {
                return (
                  <div
                    key={idx}
                    className="rounded-xl bg-apricot-soft/65 border border-apricot/45 px-4 py-3 text-xs text-brand-900/80"
                  >
                    {block.text}
                  </div>
                );
              }
              return (
                <p key={idx} className="text-sm sm:text-base text-brand-900/80 leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </article>

          <div className="mt-8 flex items-center justify-between gap-4">
            <Button to="/resources" variant="outline-dark" size="md" arrow={false}>
              ← Back to Resources
            </Button>
            <Button to="/products" variant="dark" size="md">
              Explore Products
            </Button>
          </div>

          {/* Related Guides */}
          <div className="mt-16 pt-12 border-t border-brand-900/10">
            <h2 className="heading-card text-brand-900 mb-6">More Everyday Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/resources/${item.slug}`}
                  className="nudji-card-hover bg-white border border-brand-900/10 p-5 block"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                    {item.category} • {item.readTime}
                  </span>
                  <h3 className="heading-card text-brand-900 mt-1.5">{item.title}</h3>
                  <p className="mt-2 text-xs text-brand-900/75 line-clamp-2">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
