# Nudji Daily — React Edition (`@nudjidaily`)

Modern multi-page DTC website for **Nudji Daily**, a practical shake-and-go oatmeal meal replacement brand (`~240 kcal`, `14g protein`, `9g fiber`, `~1.5g fat`) prepared with cold or room-temperature water without hot water.

Built with **React 18**, **Vite**, **React Router DOM v6**, **Tailwind CSS**, and **Swiper.js**. No database required—all content lives in clean data modules under `src/data/`.

---

## Tech Stack

- **Framework**: React 18 + Vite
- **Routing**: `react-router-dom` (with SPA fallback via `vercel.json`)
- **Styling**: Tailwind CSS (`@tailwindcss/typography`) + custom brand tokens matching `@nudjidaily`
- **Carousel**: Swiper (`swiper/react` + pagination/navigation)
- **Typography**: `Barlow Condensed`, `Fredoka`, `DM Sans`

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── images/
├── src/
│   ├── components/
│   │   ├── sections/      # Reusable section components
│   │   ├── BrandLogo.jsx
│   │   ├── Button.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── Footer.jsx
│   │   ├── Icon.jsx
│   │   ├── ImageSlot.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.jsx
│   │   ├── QrCode.jsx
│   │   ├── SearchModal.jsx
│   │   └── SectionLabel.jsx
│   ├── context/
│   │   └── StoreContext.jsx
│   ├── data/              # Central content store
│   │   ├── articles.js
│   │   ├── faqs.js
│   │   ├── nudji.js
│   │   ├── pages.js
│   │   ├── products.js
│   │   └── reviews.js
│   ├── hooks/
│   │   ├── usePageMeta.js
│   │   └── useScrollReveal.js
│   ├── pages/             # Route-level page views
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── vercel.json
```

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production (outputs to `dist/`):

```bash
npm run build
npm run preview
```

---

## Routes

- `/` — Home
- `/about` — About Nudji Daily
- `/how-to-use` — How to Use
- `/products` — Flavors & Bundles
- `/products/:slug` — Product Detail (`hojicha`, `taro`, `mix-pack`)
- `/lifestyle` — Lifestyle Scenarios
- `/resources` & `/resources/:slug` — Guides & Articles
- `/reviews` — Reviews
- `/contact` — Contact & Store Links
- `/privacy-policy` & `/terms` — Legal Templates (`TODO` placeholders marked)

---

Crafted by **BENCHCODE™**
