/*
 * Nudji Daily Brand Identity (@nudjidaily)
 * Edit brand details, Shopee URL, contact info, marquee, nutrition summary, and links here.
 */
export const nudjiConfig = {
  brand: {
    name: 'Nudji Daily',
    shortName: 'nudji',
    wordmark: 'nudji daily®',
    tagline: 'Your on-the-go practical oatmeal nutrition for busy days.',
    badge: 'Practical. Wholesome. Zero fuss.',
    instagramHandle: '@nudjidaily',
    instagramUrl: 'https://instagram.com/nudjidaily',
    copyrightYear: '2026',
    trademark: 'BENCHCODE™',
  },
  shop: {
    shopeeUrl: 'https://shopee.co.id/nudjidaily', // TODO: confirm with client (official Shopee store URL)
    shopeeLabel: 'Shopee Official Store',
    qrTargetUrl: 'https://instagram.com/nudjidaily', // TODO: confirm with client (Shopee or Instagram @nudjidaily)
    qrCaption: 'Scan for @nudjidaily / Shopee',
  },
  contact: {
    whatsappNumber: '6281200000000', // TODO: confirm with client (international format without +)
    whatsappDisplay: '+62 812-0000-0000 (TODO: confirm)',
    email: 'hello@nudjidaily.id', // TODO: confirm with client
    address: 'Jakarta, Indonesia (TODO: add confirmed operational address)', // TODO: confirm with client
    hours: 'Monday – Friday, 09:00 – 17:00 WIB (TODO: confirm)', // TODO: confirm with client
  },
  marqueeItems: ['ZERO FUSS', '14G PROTEIN', '9G FIBER', 'OATMEAL', 'ON-THE-GO'],
  nutritionSummary: [
    { label: 'Energy', value: '~240', unit: 'kcal', caption: 'Balanced nutrition per sachet' },
    { label: 'Protein', value: '14', unit: 'g', caption: 'High protein per sachet' },
    { label: 'Fiber', value: '9', unit: 'g', caption: 'Rich in fiber per sachet' },
    { label: 'Fat', value: '~1.5', unit: 'g', caption: 'Low fat per sachet' },
  ],
  nav: [
    { label: 'Home', to: '/', end: true },
    { label: 'About', to: '/about' },
    { label: 'How It Works', to: '/how-to-use' },
    { label: 'Products', to: '/products' },
    { label: 'Resources', to: '/resources' },
    { label: 'Contact', to: '/contact' },
  ],
  footer: {
    menu: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'How It Works', to: '/how-to-use' },
      { label: 'Products', to: '/products' },
      { label: 'Lifestyle Stories', to: '/lifestyle' },
      { label: 'Resources', to: '/resources' },
    ],
    info: [
      { label: 'Reviews', to: '/reviews' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
  seo: {
    titleSuffix: ' | Nudji Daily',
    defaultTitle: 'Nudji Daily — Practical On-The-Go Oatmeal Meal Replacement',
    defaultDescription:
      'Nudji Daily is a practical oatmeal-based meal replacement you can mix or shake with cold or room-temp water — no hot water needed. About 240 kcal, 14g protein, and 9g fiber per sachet.',
  },
};
