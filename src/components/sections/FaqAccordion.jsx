import { useState } from 'react';
import { faqsData } from '../../data/faqs';
import { Icon } from '../Icon';
import { SectionLabel } from '../SectionLabel';

export function FaqAccordion({ items = faqsData, bgClass = 'bg-cream' }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={`section-pad ${bgClass} border-t border-brand-900/10`}>
      <div className="container-nudji max-w-4xl">
        <div className="text-center" data-reveal="true">
          <SectionLabel tone="terracotta">FAQ</SectionLabel>
          <h2 className="heading-section mt-4 text-brand-900">COMMON QUESTIONS, ANSWERED.</h2>
          <p className="mt-3 text-sm sm:text-base text-brand-900/70">
            Everything you need to know about shaking, carrying, and ordering Nudji Daily.
          </p>
        </div>

        <div className="mt-10 space-y-3" data-reveal="true">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors ${
                  isOpen ? 'bg-white border-terracotta/40 shadow-nudji-soft' : 'bg-cream-dark/70 border-brand-900/10'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display font-bold uppercase text-lg tracking-tight text-brand-900">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 ${
                      isOpen ? 'bg-terracotta text-white rotate-180' : 'bg-white text-brand-900'
                    }`}
                  >
                    <Icon name="chevron-down" className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm text-brand-900/80 leading-relaxed">
                    <p>{faq.answer}</p>
                    {faq.needsConfirmation && faq.todoNote && (
                      <p className="mt-3 inline-block rounded-lg bg-apricot-soft/75 border border-apricot/50 px-3 py-1.5 text-xs font-medium text-brand-900">
                        {faq.todoNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
