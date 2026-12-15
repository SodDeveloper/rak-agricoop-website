# AGRICOOP – RAK Cooperative Agricultural

A bilingual (English and Arabic) website for the Ras Al Khaimah Cooperative Agricultural Society.

**Preview:** https://soddeveloper.github.io/rak-agricoop-website/

The preview is a static site for client review. Every page carries `noindex, nofollow`, and nothing is sold online.

## The site

Every page uses a light surface: white, ivory, pale sage or warm sand. The header carries the official cooperative mark with the AGRICOOP wordmark directly beneath it, on every page. The footer repeats the lockup; the home hero does not, so the logo appears once at the top of the screen.

| Section | What it holds |
| --- | --- |
| Home | History, vision, mission, board seats, a draft chairman’s message, partner slots, achievements, news and sustainability. Names and news stay marked “To be confirmed”. Then the product story: a pinned soil-to-harvest descent, how to read a grade, a pinned spotlight on the ten photographed packs and a horizontal track through the product ranges. |
| Products | Fertilizers, pesticides, seeds, feeds, soil amendments, irrigation and equipment, with category tabs and live search. The ten photographed packs stay in the category they actually belong to. |
| Services | Technical advice, farm management, greenhouse and irrigation projects, machinery rental, and pest control management, plus an enquiry form. |
| Projects | Government and private project slots, case studies, and impact indicators labelled as samples until the cooperative confirms them. |
| Knowledge Centre | A UAE / Ras Al Khaimah seasonal calendar, crop guides, technical notes, video slots for the creative team, and an FAQ accordion. |
| About us | The cooperative’s public story, membership, governance seats and the Al Digdaga visit. |
| Contact | Address, phone, WhatsApp, email, opening hours still to confirm, a map placeholder and an enquiry form. |

Search in the header looks through products, services, projects and the knowledge centre in English and Arabic, then opens the matching section.

A visit that lands on the home page opens with a short intro: a ring draws around the cooperative mark, the name rises, and the curtain opens onto the grove. Links into a section (`#products`, `#home/history` and so on) skip it.

The home hero fills the screen with the grove and a giant AGRICOOP behind the tall palm. Scrolling folds it into the history arch, and each chapter of the product story pins while it plays. The other sections reveal their content as it scrolls in, and the Products grid re-flows when a tab or search changes it.

URL switches:

- `?lang=ar` opens the Arabic page (`lang="ar"`, `dir="rtl"`).
- `?static=1` turns off the intro and scroll animation. The same static layout is used automatically when the system asks for reduced motion.
- `?intro=0` skips the opening intro but keeps the scroll animation.
- `#products`, `#services`, `#projects`, `#knowledge`, `#about` and `#contact` open those sections. A second part, such as `#products/agri-20`, scrolls to that item.

## Architecture

- **Build:** Vite multi-page build with three HTML entries: `index.html`, `privacy/index.html` and `404.html`. A small plugin in `vite.config.ts` writes `dist/.nojekyll` and fails the build if any of the three pages is missing.
- **UI:** React 19 and TypeScript. Sections live in `src/views/`, and the home page's scroll chapters in `src/chapters/` with their styles in `src/styles/scenes.css`. Design tokens (colour, type scale, spacing) live in `src/styles/tokens.css`.
- **Motion:** GSAP ScrollTrigger, SplitText, DrawSVG and Flip. Lenis smooths the wheel on fine-pointer devices only, so touch scrolling stays native. `useScene` in `src/lib/motion.tsx` builds a chapter's timelines only when motion is on, and `src/lib/reveal.ts` holds the reveals shared by every section. An inline script in each HTML entry sets `is-motion` or `is-static` on `<html>` before first paint, so the static layout never flashes the animated one. On the home landing it also sets `is-intro`, which `src/components/Intro.tsx` clears when the curtain opens; `src/lib/intro.ts` tells the hero when to start its entrance.
- **Pinned scenes:** these pin below the header, whose rendered height is published as `--hdr-h`, and size themselves to the first viewport height (`--app-h`), so mobile toolbars appearing and disappearing do not resize them mid-scroll.
- **Content:** shared copy is in `src/content/site.ts` as `{ en, ar }` pairs. The newer sections are in `src/content/ia.ts`. Product data is in `src/content/products.ts`.
- **Arabic and RTL:** Arabic sets `dir="rtl"` on `<html>`. Layout uses logical CSS properties. Phone numbers and email addresses are isolated in `<bdi dir="ltr">` so they never reorder.
- **Type:** English uses Bricolage Grotesque, with Instrument Serif accents and IBM Plex Mono labels. Arabic uses Noto Kufi Arabic for display, IBM Plex Sans Arabic for body text and Noto Naskh Arabic for serif accents. All fonts are self-hosted.

## Media pipeline

`scripts/prepare_media.py` turns the client's source bundle into the files under `public/`:

```bash
pip install pillow numpy rembg pymatting
python3 scripts/prepare_media.py --src /path/to/agricoop-assets --out public
```

- The Optimal and Farmer pack photos arrive as CMYK JPEGs. They are converted to sRGB through ICC profiles (relative colorimetric with black point compensation) rather than left for browsers to guess.
- Every pack is cut out of its background, edge colours are cleaned, and it is exported as transparent sRGB WebP at three heights (`lg`, `sm`, `xs`). Nothing is enlarged past its source pixels, so ALPHA stays within its 720×1280 original.
- Palm Secrets already has transparency. Its baked-in drop shadow is removed so its edges sit cleanly on the coloured spotlight backgrounds.
- The three AGRICOOP lifestyle photographs and the illustrative scene photographs are exported at native size. The opening also gets a separate cut-out of the foreground palm for its layered parallax.
- The script also writes the brand files, favicons, the grain texture and the Open Graph card.

## Content rules

- Every grade, size and mark shown for a product is read from the pack itself. Badges appear only for marks printed on the pack, such as Made in UAE, ECOCERT, BASF and ASTRACHEM.
- No prices are published. Visitors are asked to check availability on WhatsApp.
- Scene photographs are illustrative stand-ins, not the cooperative's own photos. They are labelled as illustrative on the page and in their alt text.
- Opening hours read "[Opening hours to confirm]" until the cooperative confirms them.
- The map is a placeholder pin with a link to Google Maps.
- The privacy page is a draft for the cooperative to approve.
- The footer credit reads "Designed by SOD Infotech".

## Develop

Requires Node 22.

```bash
npm install
npm run dev       # local development server
npm run build     # type-check, then production build into dist/
npm run preview   # serve dist/ at http://localhost:4173/rak-agricoop-website/
```

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` with the GitHub Pages actions. In the repository settings, Pages must be set to deploy from GitHub Actions.

The base path comes from `PAGES_BASE_PATH` and defaults to `/rak-agricoop-website`. GitHub Pages serves a folder through its `index.html`, so `/rak-agricoop-website/privacy/` is a real file (`dist/privacy/index.html`). Unknown paths fall through to `dist/404.html`.

## Enquiry form

The form builds a WhatsApp message from what the visitor typed and opens WhatsApp. Nothing is posted to a server.

## Checking a build

1. Run `npm run build`. It must finish without TypeScript or Vite errors.
2. Run `npm run preview` and open `/rak-agricoop-website/`, `/rak-agricoop-website/?lang=ar`, `/rak-agricoop-website/?static=1` and `/rak-agricoop-website/#products`. The first two open with the intro; the last two go straight to the page.
3. Confirm that `/rak-agricoop-website/privacy/` returns HTTP 200 and that an unknown path shows the 404 page.
4. Check phone widths from 360px up in both languages. Nothing should scroll sideways.
