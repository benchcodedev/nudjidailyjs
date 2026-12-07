import { useState } from 'react';
import { Link } from 'react-router-dom';
import { articlesData } from '../data/articles';
import { usePageMeta } from '../hooks/usePageMeta';
import { ImageSlot } from '../components/ImageSlot';
import { SectionLabel } from '../components/SectionLabel';
import { CtaBanner } from '../components/sections/CtaBanner';
import { HeroInner } from '../components/sections/HeroInner';

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  usePageMeta({
    title: 'Resources & Guides',
    description:
      'Practical serving tips, topping ideas, and commute habits for getting the most out of Nudji Daily oatmeal meal replacement.',
  });

  const featuredArticle = articlesData.items.find((a) => a.featured) || articlesData.items[0];
  const filteredArticles = articlesData.items.filter((a) =>
    selectedCategory === 'All' ? true : a.category === selectedCategory
  );

  return (
    <>
      <HeroInner
        breadcrumb="Resources"
        title="PRACTICAL GUIDES & EVERYDAY IDEAS."
        subtitle="Serving tips, flavor pairing notes, and zero-fuss habits tailored for tight schedules."
      />

      <section className="section-pad bg-cream">
        <div className="container-nudji">
          {/* Temporary Content Notice */}
          <div className="mb-10 rounded-2xl border border-apricot/45 bg-apricot-soft/65 px-5 py-4 text-xs sm:text-sm text-brand-900">
            <strong className="uppercase tracking-wider mr-2 text-terracotta-dark">Notice:</strong>
            {articlesData.placeholderNotice}
          </div>

          {/* Featured Guide */}
          {featuredArticle && (
            <article
              data-reveal="true"
              className="nudji-card bg-white border border-brand-900/10 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-14"
            >
              <Link
                to={`/resources/${featuredArticle.slug}`}
                className="lg:col-span-6 block overflow-hidden rounded-2xl bg-cream-dark aspect-[16/10]"
              >
                <ImageSlot
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  tone="cream"
                  rounded="rounded-2xl"
                  className="w-full h-full"
                />
              </Link>

              <div className="lg:col-span-6">
                <SectionLabel tone="terracotta">FEATURED • {featuredArticle.category}</SectionLabel>
                <h2 className="heading-section mt-4 text-brand-900">
                  <Link to={`/resources/${featuredArticle.slug}`} className="hover:text-terracotta transition-colors">
                    {featuredArticle.title}
                  </Link>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-brand-900/75 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-brand-900/10 text-xs text-brand-900/60">
                  <span>
                    {featuredArticle.date} • {featuredArticle.readTime}
                  </span>
                  <Link
                    to={`/resources/${featuredArticle.slug}`}
                    className="font-bold uppercase tracking-wider text-brand-900 hover:text-terracotta transition-colors"
                  >
                    Read Full Guide →
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Category Filter Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-8">
            <h2 className="heading-card text-brand-900">Browse All Articles</h2>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by category">
              {articlesData.categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-brand-900 text-apricot'
                        : 'bg-white text-brand-900/75 border border-brand-900/15 hover:border-brand-900/40'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="nudji-card-hover bg-white border border-brand-900/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <Link
                    to={`/resources/${article.slug}`}
                    className="block overflow-hidden rounded-2xl bg-cream-dark aspect-[16/10]"
                  >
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

                <div className="mt-5 pt-3 border-t border-brand-900/10 flex items-center justify-between text-xs text-brand-900/60">
                  <span>{article.date}</span>
                  <Link
                    to={`/resources/${article.slug}`}
                    className="font-bold uppercase tracking-wider text-brand-900 hover:text-terracotta"
                  >
                    Read →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
