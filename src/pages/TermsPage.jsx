import { pagesData } from '../data/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { HeroInner } from '../components/sections/HeroInner';
import { LegalDocument } from '../components/sections/LegalDocument';

export function TermsPage() {
  const { terms } = pagesData.legal;

  usePageMeta({
    title: 'Terms & Conditions',
    description: terms.subtitle,
  });

  return (
    <>
      <HeroInner breadcrumb="Terms & Conditions" title={terms.title} subtitle={terms.subtitle} />
      <LegalDocument documentData={terms} />
    </>
  );
}
