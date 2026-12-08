import { useState } from 'react';
import { nudjiConfig } from '../data/nudji';
import { pagesData } from '../data/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { SectionLabel } from '../components/SectionLabel';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { HeroInner } from '../components/sections/HeroInner';

export function ContactPage() {
  const { hero, topics } = pagesData.contact;

  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [waPreviewUrl, setWaPreviewUrl] = useState('');

  usePageMeta({
    title: 'Contact Us',
    description: hero.subtitle,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!contactInfo.trim()) nextErrors.contactInfo = 'Please provide an email or WhatsApp number.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters so we can assist you clearly.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setWaPreviewUrl('');
      return;
    }

    const composed = `Hi Nudji Daily! My name is ${name.trim()} (${contactInfo.trim()}).\nTopic: ${topic}\n\n${message.trim()}`;
    const url = `https://wa.me/${nudjiConfig.contact.whatsappNumber}?text=${encodeURIComponent(composed)}`;
    setWaPreviewUrl(url);
  };

  return (
    <>
      <HeroInner breadcrumb={hero.breadcrumb} title={hero.title} subtitle={hero.subtitle} />

      <section className="section-pad bg-cream">
        <div className="container-nudji">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6" data-reveal="true">
              <div>
                <SectionLabel tone="terracotta">DIRECT CHANNELS</SectionLabel>
                <h2 className="heading-section mt-4 text-brand-900">REACH THE NUDJI DAILY TEAM.</h2>
                <p className="mt-4 text-sm sm:text-base text-brand-900/75 leading-relaxed text-justify">
                  This frontend site prepares a direct WhatsApp message for your inquiry without storing private submissions in a database.
                </p>
              </div>

              <div className="space-y-3">
                {/* 2-Column Primary Social & Store Links */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={nudjiConfig.brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-white border border-brand-900/10 px-4 py-3.5 flex items-center gap-3 hover:border-terracotta/50 transition-colors"
                  >
                    <span className="w-9 h-9 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                      <Icon name="instagram" className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-900/60">Instagram</p>
                      <p className="text-sm font-semibold text-brand-900 truncate">{nudjiConfig.brand.instagramHandle}</p>
                    </div>
                  </a>

                  <a
                    href={nudjiConfig.shop.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-2xl bg-white border border-brand-900/10 px-4 py-3.5 flex items-center gap-3 hover:border-terracotta/50 transition-colors"
                  >
                    <span className="w-9 h-9 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                      <Icon name="shop" className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-900/60">Shopee</p>
                      <p className="text-sm font-semibold text-brand-900 truncate">Official Store</p>
                    </div>
                  </a>
                </div>

                {/* Unified Contact Details Card */}
                <div className="rounded-3xl bg-white border border-brand-900/10 divide-y divide-brand-900/10">
                  <div className="p-4 flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-cream-dark text-terracotta flex items-center justify-center shrink-0">
                      <Icon name="whatsapp" className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-900/60">WhatsApp</p>
                      <p className="text-sm text-brand-900 font-medium">{nudjiConfig.contact.whatsappDisplay}</p>
                    </div>
                  </div>

                  <div className="p-4 flex items-center gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-cream-dark text-terracotta flex items-center justify-center shrink-0">
                      <Icon name="mail" className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-900/60">Email</p>
                      <p className="text-sm text-brand-900 font-medium break-all">{nudjiConfig.contact.email}</p>
                    </div>
                  </div>

                  <div className="p-4 flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-xl bg-cream-dark text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name="map-pin" className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-900/60">Location & Hours</p>
                      <p className="text-xs text-brand-900 font-medium leading-relaxed">{nudjiConfig.contact.address}</p>
                      <p className="text-xs text-brand-900/60 mt-0.5">{nudjiConfig.contact.hours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right WhatsApp Composer Form */}
            <div className="lg:col-span-7 flex" data-reveal="true" data-reveal-delay="1">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="w-full flex flex-col justify-between rounded-3xl bg-white border border-brand-900/10 p-6 sm:p-8 lg:p-9 shadow-nudji-soft"
              >
                <div className="space-y-5">
                  <div>
                    <SectionLabel tone="terracotta">MESSAGE COMPOSER</SectionLabel>
                    <h3 className="heading-card mt-3 text-brand-900">PREPARE A WHATSAPP MESSAGE</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Nanda Pratama"
                        className="w-full rounded-2xl border border-brand-900/15 bg-cream/35 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-terracotta-dark font-medium">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-info" className="block text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                        Email or WhatsApp
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        value={contactInfo}
                        onChange={(e) => setContactInfo(e.target.value)}
                        placeholder="you@example.com or 0812..."
                        className="w-full rounded-2xl border border-brand-900/15 bg-cream/35 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                      />
                      {errors.contactInfo && (
                        <p className="mt-1.5 text-xs text-terracotta-dark font-medium">{errors.contactInfo}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                      Topic
                    </label>
                    <div className="relative">
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-brand-900/15 bg-cream/35 px-4 pr-10 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                      >
                        {topics.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-900/50">
                        <Icon name="chevron-down" className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ask about Hojicha vs Taro, Mix Pack bundles, or bulk pantry requests..."
                      className="w-full rounded-2xl border border-brand-900/15 bg-cream/35 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-terracotta-dark font-medium">{errors.message}</p>}
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <Button type="submit" variant="dark" size="lg" className="w-full">
                    Prepare WhatsApp Message
                  </Button>

                  {waPreviewUrl && (
                    <div className="rounded-2xl border border-terracotta/30 bg-apricot-soft/75 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-900">
                        Message Ready to Send
                      </p>
                      <a
                        href={waPreviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta hover:bg-terracotta-dark px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                      >
                        <Icon name="whatsapp" className="w-4 h-4" />
                        <span>Open in WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion />
    </>
  );
}
