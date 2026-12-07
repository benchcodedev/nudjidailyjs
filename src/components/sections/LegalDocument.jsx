import { pagesData } from '../../data/pages';

export function LegalDocument({ documentData }) {
  const { reviewNotice, lastUpdated } = pagesData.legal;

  return (
    <section className="section-pad bg-cream">
      <div className="container-nudji">
        {/* Review Notice Banner */}
        <div className="mb-10 rounded-2xl border border-terracotta/30 bg-terracotta-soft px-5 py-4 text-sm text-brand-900">
          <p className="font-bold uppercase tracking-wider text-xs text-terracotta-dark mb-1">
            Notice for Client / Legal Review
          </p>
          <p className="leading-relaxed">{reviewNotice}</p>
          <p className="mt-2 text-xs text-brand-900/70">Last Updated: {lastUpdated}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Table of Contents */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-3xl bg-cream-dark border border-brand-900/10 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-terracotta mb-4">
              On This Page
            </p>
            <nav aria-label="Document sections" className="space-y-2.5 text-sm">
              {documentData.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-brand-900/75 hover:text-terracotta font-medium transition-colors"
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </aside>

          {/* Sections Content */}
          <div className="lg:col-span-8 space-y-8">
            {documentData.sections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-28 rounded-3xl bg-white border border-brand-900/10 p-6 sm:p-8 shadow-nudji-soft"
              >
                <h2 className="heading-card text-brand-900">{sec.title}</h2>
                <div className="mt-4 space-y-3 text-sm sm:text-base text-brand-900/80 leading-relaxed">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
