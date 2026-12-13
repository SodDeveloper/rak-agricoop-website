# AGRICOOP – RAK Cooperative Agricultural

A bilingual (English and Arabic) scrollytelling website for the Ras Al Khaimah Cooperative Agricultural Society.

**Preview:** https://soddeveloper.github.io/rak-agricoop-website/

The preview is a static site for client review. Every page carries `noindex, nofollow`, and nothing is sold online.

## The story

Scrolling drives the narrative. A chapter rail on the page edge tracks progress, and the header changes tone with the section beneath it.

| Chapter | What happens |
| --- | --- |
| The land | Full-bleed opening over date palms beneath the Hajar mountains. On scroll, the photograph closes into an arch window. |
| The cooperative | The arch frames the cooperative's story: founded in 2011, owned by its members, based in Al Digdaga. |
| Into the soil | A pinned descent from the surface through topsoil, subsoil and deeper layers, with roots growing, nutrient callouts and the harvest at the end. |
| Reading a grade | What the three numbers on a bag mean, worked through for a 25 kg bag of 20-20-20+TE. |
| Ten packs | A pinned spotlight of the ten real product photographs, with grade readouts, pack sizes, the marks printed on each pack, and a size line-up for SaproGro. |
| The full shelf | A filterable grid of all ten packs. Each card opens a spec drawer with everything read from the pack. |
| The whole farm | A horizontal track through the eight wider shelves, from pesticides and seeds to animal feed and feed grains. |
| Services | Technical advice, ordering on WhatsApp, cooperative membership, and visiting the store in Al Digdaga. |
| Contact | Address, phone, WhatsApp, email, a map link, and an enquiry form that opens WhatsApp. |

URL switches:

- `?lang=ar` opens the Arabic page (`lang="ar"`, `dir="rtl"`).
- `?static=1` turns off scroll animation. The same static layout is used automatically when the system asks for reduced motion.
- `?intro=0` skips the opening emblem animation.

## Architecture

- **Build:** Vite multi-page build with three HTML entries: `index.html`, `privacy/index.html` and `404.html`. A small plugin in `vite.config.ts` writes `dist/.nojekyll` and fails the build if any of the three pages is missing.
- **UI:** React 19 and TypeScript. Each chapter is a component in `src/chapters/` with its own stylesheet in `src/styles/`. Design tokens (colour, type scale, spacing) live in `src/styles/tokens.css`.
- **Motion:** GSAP ScrollTrigger, SplitText and Flip. Lenis smooths the wheel on fine-pointer devices only, so touch scrolling stays native. `useScene` in `src/lib/motion.tsx` builds a chapter's timelines only when motion is on. An inline script in each HTML entry sets `is-motion` or `is-static` on `<html>` before first paint, so the static layout never flashes the animated one.
- **Pinned scenes:** these size themselves to the first viewport height (`--app-h`), so mobile toolbars appearing and disappearing do not resize them mid-scroll.
- **Header tone:** each section declares `data-tone="light"` or `"dark"`. The header and rail sample what lies under them and switch colour to match.
- **Content:** all copy is in `src/content/site.ts` as `{ en, ar }` pairs. Product data is in `src/content/products.ts`.
- **Arabic and RTL:** Arabic sets `dir="rtl"` on `<html>`. Layout uses logical CSS properties, and horizontal tracks and spotlight transitions run in the reading direction. Phone numbers and email addresses are isolated in `<bdi dir="ltr">` so they never reorder.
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
2. Run `npm run preview` and open `/rak-agricoop-website/`, `/rak-agricoop-website/?lang=ar` and `/rak-agricoop-website/?static=1`.
3. Confirm that `/rak-agricoop-website/privacy/` returns HTTP 200 and that an unknown path shows the 404 page.
4. Check phone widths from 360px up in both languages. Nothing should scroll sideways.
