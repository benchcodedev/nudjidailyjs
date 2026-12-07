import { useEffect } from 'react';
import { nudjiConfig } from '../data/nudji';

export function usePageMeta({ title, description, ogType = 'website' }) {
  useEffect(() => {
    const finalTitle = title ? `${title}${nudjiConfig.seo.titleSuffix}` : nudjiConfig.seo.defaultTitle;
    const finalDesc = description || nudjiConfig.seo.defaultDescription;

    document.title = finalTitle;

    const setMeta = (selector, attr, key, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'name', 'description', finalDesc);
    setMeta('meta[property="og:title"]', 'property', 'og:title', finalTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', finalDesc);
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  }, [title, description, ogType]);
}
