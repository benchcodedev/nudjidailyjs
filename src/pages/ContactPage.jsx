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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Channels */}
            <div className="lg:col-span-5 space-y-5" data-reveal="true">
              <SectionLabel tone="terracotta">DIRECT CHANNELS</SectionLabel>
              <h2 className="heading-section text-brand-900">REACH THE NUDJI DAILY TEAM.</h2>
              <p className="text-sm sm:text-base text-brand-900/75 leading-relaxed">
                This frontend site prepares a direct WhatsApp message for your inquiry without storing private submissions in a database.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href={nudjiConfig.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nudji-card bg-white border border-brand-900/10 p-4 flex items-center gap-4 hover:border-terracotta/50 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                    <Icon name="instagram" className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-900">Instagram</p>
                    <p className="text-sm text-brand-900/75">{nudjiConfig.brand.instagramHandle}</p>
                  </div>
                </a>

                <a
                  href={nudjiConfig.shop.shopeeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nudji-card bg-white border border-brand-900/10 p-4 flex items-center gap-4 hover:border-terracotta/50 transition-colors"
                >
                  <span className="w-10 h-10 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                    <Icon name="shop" className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-900">Shopee</p>
                    <p className="text-sm text-brand-900/75">{nudjiConfig.shop.shopeeLabel}</p>
                  </div>
                </a>

                <div className="nudji-card bg-white border border-brand-900/10 p-4 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                    <Icon name="whatsapp" className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-900">WhatsApp</p>
                    <p className="text-sm text-brand-900/75">{nudjiConfig.contact.whatsappDisplay}</p>
                  </div>
                </div>

                <div className="nudji-card bg-white border border-brand-900/10 p-4 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                    <Icon name="mail" className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-900">Email</p>
                    <p className="text-sm text-brand-900/75">{nudjiConfig.contact.email}</p>
                  </div>
                </div>

                <div className="nudji-card bg-white border border-brand-900/10 p-4 flex items-center gap-4">
                  <span className="w-10 h-10 rounded-xl bg-apricot-soft text-terracotta flex items-center justify-center shrink-0">
                    <Icon name="map-pin" className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-900">Location & Hours</p>
                    <p className="text-xs text-brand-900/75">{nudjiConfig.contact.address}</p>
                    <p className="text-xs text-brand-900/60 mt-0.5">{nudjiConfig.contact.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right WhatsApp Composer Form */}
            <div className="lg:col-span-7" data-reveal="true" data-reveal-delay="1">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="nudji-card bg-white border border-brand-900/10 p-6 sm:p-9 shadow-nudji-card space-y-5"
              >
                <div>
                  <SectionLabel tone="terracotta">MESSAGE COMPOSER</SectionLabel>
                  <h3 className="heading-card mt-3 text-brand-900">PREPARE A WHATSAPP MESSAGE</h3>
                </div>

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
                    className="w-full rounded-2xl border border-brand-900/20 bg-cream/40 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-terracotta-dark font-medium">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-info" className="block text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                    Email or WhatsApp Number
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="you@example.com or 0812..."
                    className="w-full rounded-2xl border border-brand-900/20 bg-cream/40 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                  />
                  {errors.contactInfo && (
                    <p className="mt-1.5 text-xs text-terracotta-dark font-medium">{errors.contactInfo}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-bold uppercase tracking-wider text-brand-900 mb-2">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-2xl border border-brand-900/20 bg-cream/40 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                  >
                    {topics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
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
                    className="w-full rounded-2xl border border-brand-900/20 bg-cream/40 px-4 py-3 text-sm text-brand-900 focus:outline-none focus:border-terracotta"
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-terracotta-dark font-medium">{errors.message}</p>}
                </div>

                <Button type="submit" variant="dark" size="lg" className="w-full">
                  Prepare WhatsApp Message
                </Button>

                {waPreviewUrl && (
                  <div className="rounded-2xl border border-terracotta/30 bg-apricot-soft/75 p-5 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-900">
                      Message Ready! Click below to open WhatsApp:
                    </p>
                    <a
                      href={waPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-terracotta hover:bg-terracotta-dark px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors"
                    >
                      <Icon name="whatsapp" className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion />
    </>
  );
}
