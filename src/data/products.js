/*
 * Nudji Daily Products & Flavors Data
 * Verified facts only: ~240 kcal, 14g protein, 9g fiber, ~1.5g fat per sachet.
 * Pack prices (6 sachets Rp134,000; 12 sachets Rp247,000) marked TODO: confirm with client.
 */
export const productsData = {
  priceNote: 'Price guide may change with active Shopee promos. (TODO: confirm official pricing with client)',
  packages: [
    {
      id: 'single',
      category: 'single',
      label: 'Single / Trial',
      sachetCount: 1,
      price: 'Check on Shopee', // TODO: confirm with client
      pricePerSachet: 'TODO: confirm trial pack pricing',
      badge: 'Try First',
      description: 'Ideal if you want to get to know Nudji Daily’s smooth texture and flavors first.',
    },
    {
      id: 'pack-6',
      category: 'bundle',
      label: '6-Sachet Pack',
      sachetCount: 6,
      price: 'Rp134,000', // TODO: confirm with client
      pricePerSachet: '~Rp22,300 / sachet',
      badge: 'Most Popular',
      description: 'Just right for a busy workweek or keeping a handy stash in your bag.',
    },
    {
      id: 'pack-12',
      category: 'bundle',
      label: '12-Sachet Pack',
      sachetCount: 12,
      price: 'Rp247,000', // TODO: confirm with client
      pricePerSachet: '~Rp20,600 / sachet',
      badge: 'Best Value',
      description: 'The smartest value pack for your daily office, gym, or home routine.',
    },
  ],
  variants: [
    {
      slug: 'hojicha',
      name: 'Hojicha',
      subtitle: 'Oatmeal Meal Replacement',
      category: 'single',
      availableIn: ['single', 'bundle'],
      badge: 'Best Seller',
      tone: 'hojicha',
      shortDescription: 'Warm, toasty Japanese roasted tea notes blended into a smooth, comforting oatmeal shake.',
      description:
        'Hojicha brings a mellow roasted green tea aroma paired with a creamy oat finish — easy to enjoy before morning meetings or as an afternoon pick-me-up. Just mix or shake with cold or room-temperature water and you’re good to go in seconds, no hot water needed.',
      priceRange: 'From Rp134,000 (6 sachets)', // TODO: confirm with client
      image: 'flavor-hojicha.jpg',
      gallery: [
        { file: 'flavor-hojicha.jpg', alt: 'Nudji Daily Hojicha oatmeal pouch and sachet' },
        { file: 'step-2.jpg', alt: 'Shaking chilled Nudji Daily Hojicha with cold water' },
        { file: 'usecase-office.jpg', alt: 'Enjoying Nudji Daily Hojicha at your desk' },
      ],
      tasteNotes: [
        'Smooth, toasty roasted green tea (hojicha) aroma',
        'Creamy oat texture when shaken with cold water',
        'Comforting flavor that’s easy to sip every day',
      ],
      bestFor: 'Busy work mornings, focus sessions, and commute days.',
      nutrition: [
        { label: 'Energy', value: 'Approx. 240 kcal' },
        { label: 'Protein', value: '14 g' },
        { label: 'Fiber', value: '9 g' },
        { label: 'Fat', value: 'Approx. 1.5 g' },
        { label: 'Preparation', value: 'Cold or room-temp water (no hot water needed)' },
      ],
    },
    {
      slug: 'taro',
      name: 'Taro',
      subtitle: 'Oatmeal Meal Replacement',
      category: 'single',
      availableIn: ['single', 'bundle'],
      badge: 'Creamy Favorite',
      tone: 'taro',
      shortDescription: 'Velvety, familiar taro notes with a creamy oat body that tastes amazing ice-cold.',
      description:
        'Taro is the go-to choice if you love a cozy, creamy café-style flavor in a practical everyday format. Packed in a lightweight oatmeal sachet that dissolves easily with cold or room-temperature water — ready whenever your day gets packed.',
      priceRange: 'From Rp134,000 (6 sachets)', // TODO: confirm with client
      image: 'flavor-taro.jpg',
      gallery: [
        { file: 'flavor-taro.jpg', alt: 'Nudji Daily Taro oatmeal pouch and sachet' },
        { file: 'step-1.jpg', alt: 'Pouring Nudji Daily Taro sachet into a shaker' },
        { file: 'usecase-workout.jpg', alt: 'Enjoying chilled Nudji Daily Taro after a workout' },
      ],
      tasteNotes: [
        'Familiar, gently velvety taro flavor profile',
        'Extra refreshing shaken with chilled water or ice',
        'Blends smoothly in a shaker within seconds',
      ],
      bestFor: 'Post-workout refreshers or quick meals between errands.',
      nutrition: [
        { label: 'Energy', value: 'Approx. 240 kcal' },
        { label: 'Protein', value: '14 g' },
        { label: 'Fiber', value: '9 g' },
        { label: 'Fat', value: 'Approx. 1.5 g' },
        { label: 'Preparation', value: 'Cold or room-temp water (no hot water needed)' },
      ],
    },
    {
      slug: 'mix-pack',
      name: 'Mix Pack',
      subtitle: 'Hojicha & Taro Variety Bundle',
      category: 'bundle',
      availableIn: ['bundle'],
      badge: 'Most Flexible',
      tone: 'mix',
      shortDescription: 'Can’t pick just one? Enjoy both Hojicha and Taro in one bundle so every day stays fresh.',
      description:
        'Our Mix Pack brings together Hojicha and Taro in a single pack so you can switch flavors to match your mood. Great for first-timers discovering Nudji Daily or regulars stocking up for the office, gym bag, and trips.',
      priceRange: 'Rp134,000 (6 sachets) / Rp247,000 (12 sachets)', // TODO: confirm with client
      image: 'flavor-mix.jpg',
      gallery: [
        { file: 'flavor-mix.jpg', alt: 'Nudji Daily Mix Pack with Hojicha and Taro' },
        { file: 'flavor-hojicha.jpg', alt: 'Hojicha flavor included in the Mix Pack' },
        { file: 'flavor-taro.jpg', alt: 'Taro flavor included in the Mix Pack' },
      ],
      tasteNotes: [
        'Includes both Hojicha & Taro in one convenient pack',
        'Available in 6-sachet and 12-sachet bundle options',
        'Ideal for weekly routines and multi-day travel',
      ],
      bestFor: 'First-time buyers, travel kits, and keeping daily variety effortless.',
      nutrition: [
        { label: 'Energy', value: 'Approx. 240 kcal / sachet' },
        { label: 'Protein', value: '14 g / sachet' },
        { label: 'Fiber', value: '9 g / sachet' },
        { label: 'Fat', value: 'Approx. 1.5 g / sachet' },
        { label: 'Preparation', value: 'Cold or room-temp water (no hot water needed)' },
      ],
    },
  ],
  comparison: {
    label: 'THE DIFFERENCE',
    heading: 'WHY NUDJI DAILY FITS REAL SCHEDULES.',
    subtitle: 'See how a measured, shake-and-go oatmeal sachet stacks up against rushed habits on your busiest days.',
    leftPoints: [
      {
        title: 'READY IN SECONDS',
        body: 'No queues, no stove, and no hunting for hot water. Pour, add cold or room-temp water, shake, and head out.',
      },
      {
        title: 'CLEAR NUMBERS PER SACHET',
        body: 'Every sachet delivers ~240 kcal, 14g protein, 9g fiber, and ~1.5g fat so your daily routine stays straightforward.',
      },
      {
        title: 'LIGHTWEIGHT & PORTABLE',
        body: 'Slim dry sachets slip easily into your work tote, gym bag, or carry-on without spills or heavy containers.',
      },
    ],
    rows: [
      { feature: 'Ready in seconds', sub: 'Just pour, shake, and sip', nudji: true, fastfood: false, skip: false },
      { feature: 'Cold or room-temp water', sub: 'No hot water or kettle needed', nudji: true, fastfood: false, skip: false },
      { feature: 'Measured nutrition', sub: '~240 kcal • 14g protein • 9g fiber', nudji: true, fastfood: false, skip: false },
      { feature: 'Lightweight & portable', sub: 'Slim sachet fits any bag', nudji: true, fastfood: false, skip: false },
      { feature: 'Keeps you fueled on busy days', sub: 'Steady option between schedules', nudji: true, fastfood: true, skip: false },
    ],
  },
};
