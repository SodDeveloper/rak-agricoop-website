# AGRICOOP – RAK Cooperative Agricultural

A bilingual scrollytelling preview for the Ras Al Khaimah Cooperative Agricultural Society.

**Preview URL:** https://soddeveloper.github.io/rak-agricoop-website/

The published preview is marked `noindex`. It is a static site for review, not an online shop.

## Story

Scrolling is the narrative. Pinned chapters move from the land, through the cooperative’s purpose, and along a soil-to-harvest sequence into the ten real packs, the wider shelves, feed, services, and a WhatsApp enquiry. A chapter rail tracks progress. English and Arabic share one page; Arabic sets `dir="rtl"`.

## Stack

Vite, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, and Lenis (desktop wheel only). Fonts are self-hosted. Motion is skipped when `prefers-reduced-motion` is set, and also with `?static=1`. `?lang=ar` opens the Arabic page. `?intro=0` skips the opening emblem.

## Assets

Product photographs are exported as sRGB WebP. The Optimal and Farmer packs were CMYK JPEGs and were converted before they were placed on the page, so browsers do not invert them. Palm Secrets keeps its transparency and sits on a photographic ground. The ALPHA bottle is not enlarged past its 720×1280 source. Scene photographs are illustrative stand-ins and are labelled as such.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

The production base path is `/rak-agricoop-website/`. `npm run preview` serves `dist` on that path.

## GitHub Pages

`.github/workflows/deploy.yml` builds on pushes to `main` and deploys with GitHub Pages actions. In the repository settings, set Pages to deploy from GitHub Actions. The build writes `dist/.nojekyll` and `dist/404.html` so client routes such as `/privacy/` resolve.

## Enquiry form

The form opens WhatsApp with the text the visitor typed. It does not post to a server. The privacy page is a draft for the cooperative to approve.
