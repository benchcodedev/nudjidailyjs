import { pagesData } from '../data/pages';
import { usePageMeta } from '../hooks/usePageMeta';
import { HeroInner } from '../components/sections/HeroInner';
import { LegalDocument } from '../components/sections/LegalDocument';

export function PrivacyPage() {
  const { privacy } = pagesData.legal;

  usePageMeta({
    title: 'Privacy Policy',
    description: privacy.subtitle,
  });

  return (
    <>
      <HeroInner breadcrumb="Privacy Policy" title={privacy.title} subtitle={privacy.subtitle} />
      <LegalDocument documentData={privacy} />
    </>
  );
}
