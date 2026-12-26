# Funngro Website Revamp — Company (`/`) and Teen (`/teen`)

A production-ready, SEO-first, fully responsive two-page redesign concept for **Funngro**, built as a skill assessment. It keeps the product's core idea — real paid projects for young Indians and real, verifiable actions for brands — and rebuilds the presentation around clarity, trust, speed and accessibility.

| Page | Route | Audience | Primary goal |
| --- | --- | --- | --- |
| Company | `/` | Brands & partners | Explain Funngro, show how it works, start a brand conversation |
| Teen | `/teen` | Teens (Teenlancers) | Explain the opportunity, build trust, drive app downloads and sign-ups |

`/company` permanently redirects to `/`. Unknown routes redirect to `/`.

---

## 1. Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) with custom `@theme` design tokens |
| Motion | Framer Motion (scroll reveals, mobile menu, reduced-motion aware) |
| Icons | Lucide React |
| Routing | React Router 7 |
| Fonts | Self-hosted Fontsource variable fonts — Bricolage Grotesque (display) + DM Sans (body), latin subsets only |
| Build | Vite client build → Vite SSR build → custom prerender script (`scripts/prerender.mjs`) |
| Tests | Node static-dist verifier (`scripts/verify-dist.mjs`) + Playwright end-to-end tests |

No UI kit, CSS framework runtime, analytics script or third-party script is loaded apart from the single YouTube `youtube-nocookie.com` iframe on the Company page (lazy-loaded).

---

## 2. Quick start

Requirements: **Node.js ≥ 20.19** (developed and tested on Node 26.13.1, npm 11.20.0).

```bash
npm install
npm run dev        # http://localhost:5173  (Company at /, Teen at /teen)
npm run build      # production build in dist/
npm run preview    # serve the production build at http://localhost:4173
```

In `npm run dev`, the Vite plugin injects the correct route-specific `<head>` for `/` and `/teen`, and serves `robots.txt` / `sitemap.xml` dynamically.

---

## 3. Production build & prerendering

`npm run build` runs three steps:

1. **Client build** (`vite build`) — bundles JS/CSS into `dist/assets/` and copies `public/` into `dist/`. `index.html` contains two markers: `<!--app-head-->` and `<!--app-html-->`.
2. **SSR build** (`vite build --ssr src/entry-server.jsx --outDir dist-ssr`) — compiles the app for `renderToString`.
3. **Prerender** (`node scripts/prerender.mjs`) — renders `/` and `/teen` and writes:
   - `dist/index.html` — full Company HTML + route-specific head
   - `dist/teen/index.html` — full Teen HTML + route-specific head
   - `dist/teen.html` — identical copy used by static clean-URL resolution (so `vite preview` and any plain static host serve `/teen` correctly; hosts redirect `/teen.html` → `/teen`)
   - `dist/robots.txt` and `dist/sitemap.xml` with the resolved `VITE_SITE_URL`

   The `dist-ssr/` bundle is then deleted. Prerender fails loudly if a marker is missing or the rendered output looks empty.

The page hydrates into the prerendered markup (`hydrateRoot`). There is no SSR server at runtime: the deployment is a static site.

`npm run preview` serves `/` from `dist/index.html` and `/teen` from `dist/teen.html`.

---

## 4. Configuration — `VITE_SITE_URL`

All absolute URLs (canonical, Open Graph, Twitter, JSON-LD, `robots.txt` sitemap line, `sitemap.xml`) come from **one** variable:

```bash
# .env.production (or your host's environment variables)
VITE_SITE_URL=https://your-final-domain.example
```

- Default when unset: `https://funngro-revamp.vercel.app` (see `src/config/site.js`, `scripts/site-files.mjs`, `.env.example`).
- Environment variables take priority over `.env*` files.
- **Changing it requires a rebuild** — the values are baked into the static HTML at build time. Always set `VITE_SITE_URL` to the final submitted live URL and redeploy so canonical/OG/sitemap URLs are self-referencing.

---

## 5. Deploying

The repo is host-ready. `git` was not installed in the authoring environment, so no commits were made; push these files to GitHub/GitLab and import the repo, or use the CLIs below.

### Vercel

1. Import the repository in Vercel. Framework preset: **Vite** (or "Other"). Build command `npm run build`, output directory `dist` (already declared in `vercel.json`).
2. Add environment variable `VITE_SITE_URL` = final URL (e.g. `https://your-project.vercel.app` or your custom domain) for Production.
3. Deploy. Then **redeploy** once more if you added the variable after the first build (or simply set it before the first deploy).
4. CLI alternative: `npx vercel --prod` (set the env var in the project settings first).

`vercel.json` provides:
- `301 /company → /` and `301 /teen.html → /teen`; `trailingSlash: false` removes `/teen/`
- rewrites: `/teen → /teen/index.html`, everything else → `/index.html` (SPA fallback for client redirects)
- long-lived immutable caching for `/assets/*` and `/fonts/*`
- security headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`

### Netlify

1. Import the repository. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`, Node 22.
2. Add environment variable `VITE_SITE_URL` = final URL, then deploy.
3. CLI / drag-and-drop alternative: run `npm run build` locally, then `npx netlify deploy --prod --dir=dist` (for drag-and-drop, set `VITE_SITE_URL` locally first and rebuild).

`netlify.toml` provides:
- `301 /company → /`, `301 /teen/ → /teen`, `301 /teen.html → /teen`
- `200 /teen → /teen/index.html` and `200 /* → /index.html` (SPA fallback)
- immutable caching for assets/fonts and the same security headers

### Verified build output (local, default `VITE_SITE_URL`)

| Artifact | Size | Gzip |
| --- | --- | --- |
| `dist/index.html` (Company, prerendered) | 109.6 kB | 17.7 kB |
| `dist/teen/index.html` (Teen, prerendered) | 108.3 kB | 16.8 kB |
| `dist/assets/index-*.js` (React, Router, Framer Motion, icons) | 483 kB | 147 kB |
| `dist/assets/index-*.css` | 82.7 kB | 13.0 kB |

---

## 6. What is on each page

### Company — `/`

1. **Navbar** — sticky glass header; anchor links, "For teens" route link, "Talk to us" CTA; keyboard-accessible portal mobile menu (focus trap, Escape, scroll lock, focus restore).
2. **Hero** — "Young India doesn't just scroll. They act." with primary CTA (Talk to us) and secondary link to the Shark Tank pitch; campaign-board visual built in code.
3. **Work ticker** — 12+ ways brands work with young India; slow marquee with pause control (static wrapped list when `prefers-reduced-motion`).
4. **Company intro** — who Funngro is for and what it does.
5. **What is Funngro?** (`#what-is-funngro`) — plain-language explanation of the two-sided model.
6. **How it works** (`#how-it-works`) — four steps: brief → match the cohort → teens take action → review verified outcomes.
7. **Why Funngro / features** (`#features`) — benefit cards grounded in what Funngro actually offers.
8. **How brands and teens connect** (`#collaborate`) — loop diagram (`public/images/company-collab.svg`) and explanation.
9. **The Shark Tank pitch** (`#shark-tank`) — the full Funngro pitch from *Shark Tank India Season 2* embedded from `youtube-nocookie.com` (`sGysgwm02YY`), lazy-loaded, with title, source facts and a "Watch on YouTube" fallback link.
10. **Brand FAQ** (`#faq`) — six accessible accordion items, each question/answer mirrored in `FAQPage` JSON-LD.
11. **Final CTA** (`#contact`) — email the team (pre-filled `mailto:`).
12. **Footer** — sitemap-style links, social profiles, store links, legal name, disclaimer.

### Teen — `/teen`

1. **Navbar** — Teen-specific links and "Get the app" CTA; "For brands" route link.
2. **Hero** — "Earn from real brand projects. Build skills as you go." with store buttons and phone UI visual.
3. **Work ticker** — 12+ Teenlancer work types.
4. **Why Funngro / who is a Teenlancer** (`#why-funngro`) — stats strip with the source note and value propositions.
5. **How it works** (`#how-it-works`) — pick → do & submit proof → get reviewed & paid.
6. **Projects & skills** (`#opportunities`) — six project categories and the skill each builds.
7. **Benefits** (`#benefits`) — what teens get out of it (no joining fee, real briefs, skill-building, payouts after approval).
8. **The Teenlancer path** (`#path`) — Start → Grow → Build stages plus illustration (`public/images/teen-journey.svg`).
9. **Getting started** (`#get-started`) — four steps on the app, with Google Play and App Store buttons.
10. **Teen FAQ** (`#faq`) — seven accordion items mirrored in `FAQPage` JSON-LD.
11. **Final CTA** — download the app (store buttons, dark surface).
12. **Footer** — Teen-specific links, cross-links to the Company page, contact, social, legal, disclaimer.

---

## 7. SEO implementation

Single source of truth: **`src/seo/metadata.js`** (`getSeo(pathname, siteUrl)`), rendered to static HTML by `scripts/prerender.mjs` and kept in sync on client-side navigation by `src/seo/Seo.jsx`. Head markup comes from `src/seo/head.js` (`renderSeoHead`, `applySeoToDocument`).

| Item | Company `/` | Teen `/teen` |
| --- | --- | --- |
| Title (49 / 51 chars) | `Funngro for Brands \| Real Youth Action, Not Just Reach` | `Funngro for Teens \| Earn From Real Brand Projects` |
| Meta description (~150 / 156 chars) | Brand-focused | Teen-focused |
| Canonical | `<site>/` | `<site>/teen` |
| OG image (1200×630 JPEG) | `/images/og-company.jpg` | `/images/og-teen.jpg` |
| JSON-LD | `Organization`, `WebSite`, `WebPage`, `FAQPage` | same + `BreadcrumbList` |
| `<h1>` | 1 (hero) | 1 (hero) |
| H2 sections | 8 + FAQ H3 questions | 9 + FAQ H3 questions |

- **Prerendered HTML**: title, description, canonical, social tags, JSON-LD and all body content are in the static HTML — no JavaScript needed to see them.
- **JSON-LD** is emitted only for verified/visible facts: legal name, founders, address, contact email, founding year and social profiles as stated on funngro.com; FAQs exactly match the visible accordion text. No `SearchAction`, ratings, reviews or offers are added. `FAQPage` questions are generated from the same data arrays as the accordion (`src/data/company.js`, `src/data/teen.js`).
- **OG images**: distinct per page, designed and exported at 1200×630, JPEG, 25–400 kB (`npm run assets:og` regenerates them from `scripts/generate-og.mjs`).
- **`robots.txt`** (`scripts/site-files.mjs`): allows all crawlers, points to `<site>/sitemap.xml`.
- **`sitemap.xml`**: exactly the two indexable URLs — `<site>/` and `<site>/teen` — with `<loc>` and ISO `<lastmod>` only. No `changefreq`/`priority` (ignored by Google), no redirecting `/company`, no `/teen.html`.
- **Canonicals and redirects**: `/company` and unknown routes are excluded from metadata and redirect to `/`; `/teen.html` and `/teen/` redirect to `/teen` on the host.
- **Favicons / manifest**: `favicon.ico`, 16/32 px PNG, apple-touch-icon, 192/512 px icons, `site.webmanifest`.
- **Semantic HTML**: one `<header>`, one `<nav aria-label="Primary">`, one `<main id="main-content">`, sections with `aria-labelledby` or `aria-label`, one `<footer>`, ordered headings without skipped levels.
- **Internal linking**: header/footer cross-links, section anchors, footer deep links (`/teen#why-funngro`, `/#faq`).
- **Links**: all external links use `target="_blank" rel="noopener noreferrer"`; all in-page anchors resolve to existing IDs; no `href="#"` or placeholder text.

Screenshots of the built pages are captured locally by `research/capture-review.mjs` (`research/screens/`), which is also how the layout was visually reviewed.

---

## 8. Performance & accessibility

- **Fonts**: self-hosted variable WOFF2 latin subsets (`public/fonts/`), `@font-face` with `font-display: swap`, and `<link rel="preload" as="font" type="font/woff2" crossorigin>` for both families. No external font requests.
- **Images**: illustrations are lightweight SVGs with explicit `width`/`height`, `loading="lazy"` and `decoding="async"`; alt text is descriptive. Logo and icons have intrinsic dimensions. The header brand mark (`public/brand/funngro-mark.png`) was resized from 512×512 to 128×128 (13.4 kB, original kept in `research/brand-funngro-mark-512.png`); it is served as PNG and still draws an unweighted ~12 KiB image-delivery estimate in Lighthouse.
- **YouTube**: `youtube-nocookie.com` privacy-enhanced embed, `loading="lazy"`, descriptive `title`, fullscreen allowed, referrer policy set, plus a direct watch link.
- **Reveal animations** never hide content at `opacity: 0`; they animate only a small Y translation, so text is readable even if JavaScript fails or motion is reduced. They are driven by Framer Motion `m` components backed by `<LazyMotion features={domAnimation} strict>` in `App.jsx`.
- **Reduced motion**: `<MotionConfig reducedMotion="user">` plus CSS `@media (prefers-reduced-motion: reduce)` disables marquee/ticker motion, hides the duplicated ticker list and pause button, and wraps ticker items in a static centered list.
- **Keyboard**: skip link is the first tab stop, visible `:focus-visible` outlines, all interactive elements are real `<a>`/`<button>`, mobile menu traps focus and closes on Escape.
- **Mobile menu**: rendered through a portal as `role="dialog" aria-modal="true"`, animated to full opacity, background `#root` set `inert`, body scroll locked, safe-area padding, 44px+ touch targets.
- **Contrast & typography**: ink `#0b1f17` on white/soft greens, system fallbacks, `text-wrap: balance/pretty` for headings and paragraphs.
- **No horizontal overflow**: verified from 320 px to 1920 px wide.

---

## 9. Tests & verification

| Command | What it does |
| --- | --- |
| `npm run build` | Client build → SSR build → prerender → robots/sitemap → removes SSR bundle |
| `npm run test:seo` | `scripts/verify-dist.mjs` — static checks over the built `dist/` |
| `npm run test:e2e` | Playwright tests in `tests/site.spec.js` against `vite preview` |
| `npm run check` | `build` + `test:seo` + `test:e2e` |
| `npm run assets:og` | Regenerates the two Open Graph JPEGs (needs Chrome or Playwright Chromium) |

`test:seo` asserts, among other things (674 checks): distinct titles/descriptions and lengths, canonical/OG/Twitter tags, single `<h1>` before any `<h2>`, required section IDs, landmark accessibility names, non-empty prerendered `#root`, image `alt`/`width`/`height`/`loading`, exactly one lazy `youtube-nocookie` iframe on Company and none on Teen, external-link `rel`, JSON-LD validity and FAQ parity with visible data, absence of `SearchAction`/`AggregateRating`, robots/sitemap content (two URLs, no `/company`, no `changefreq`/`priority`), OG JPEG dimensions via JPEG SOF parsing, manifest icons and required static assets.

`test:e2e` (Playwright, Chromium/Chrome via `playwright.config.js`, desktop 1280×900 by default) covers: metadata + content per page, FAQ accordion (mouse + keyboard, ARIA wiring), anchor scrolling, Shark Tank iframe attributes, store buttons (links, `rel`, and accessible names that include the visible label), client-side navigation head updates, footer deep links with hashes, `/company`, `/teen.html`, `/teen/`, `/teen/index.html` and unknown-route resolution, skip link, mobile dialog (actually painted at full opacity, focus trap, Escape, focus restore, anchors, route link), 1024 px header fit, overflow at 9 widths (320–1920) on both pages, accessible names/heading order/alt text, focus outline, and reduced-motion behaviour.

### Executed results

Recorded on 26 December 2026 in the authoring environment (Windows, Node 26.13.1, local Google Chrome):

- `npm run build` — succeeded. Final build artifacts: `dist/index.html` 109,593 B, `dist/teen/index.html` 108,284 B (with an identical `dist/teen.html`), `dist/assets/index-*.js` 483,082 B raw / 146,973 B gzip, `dist/assets/index-*.css` 82,608 B raw / 12,992 B gzip.
- `npm run test:seo` — **674 / 674 checks passed**.
- `npm run test:e2e` — **19 / 19 Playwright tests passed (51.1 s)** against `vite preview` of the final build (`research/e2e-output.txt`).
- Hydration check against a development-mode build (`research/hydration-check.mjs`, React development warnings enabled) — no hydration warnings, console errors or page errors on `/`, `/teen`, `/company`, `/does-not-exist`, `/teen/`, `/teen.html`, `/teen/index.html` or `/index.html` (`research/hydration-log.txt`; the production build was restored and re-verified with `test:seo` afterwards).
- Local Lighthouse 13.9.1, mobile emulation, lab run against `vite preview` of the final build on 26 December 2026 (`research/lighthouse-local-home.json`, `research/lighthouse-local-teen.json`):

| Page | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Weight | Requests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Company `/` | 91 | 100 | 100 | 100 | 0.9 s | 0.9 s | 370 ms | 0 | 294 KiB | 9 |
| Teen `/teen` | 100 | 100 | 100 | 100 | 1.1 s | 1.1 s | 70 ms | 0 | 293 KiB | 9 |

Performance is a lab-only score and fluctuates between runs on this machine (across the local runs: 91–98 for `/`, 94–100 for `/teen`). Both pages scored 100 in Accessibility, Best Practices and SEO with CLS 0 in the recorded final run; earlier local-run issues (contrast, accessible-name/label mismatch on the store buttons, list markup) were fixed and re-measured with Lighthouse 13.9.1 and axe-core 4.14.1 (`research/axe-results.json`: 0 violations on both pages at mobile and desktop, and with the mobile menu open). Remaining unweighted diagnostics in the final run were unused JavaScript (estimated 67–70 KiB), render-blocking CSS (estimated ~90 ms on `/`), the network dependency tree, and the 128 px logo PNG (estimated 12 KiB potential saving). These are **not** fixed and are listed as known trade-offs.

> If Chrome/Chromium is not installed on another machine, run `npx playwright install chromium` before `npm run test:e2e`. `playwright.config.js` auto-detects Chrome on Windows, macOS and common Linux paths, and otherwise falls back to Playwright's bundled Chromium.

---

## 10. Project structure

```
funngro-revamp/
├── index.html                    # Vite HTML template with app-head / app-html markers
├── vite.config.js                # React + Tailwind plugins, dev SEO head + robots/sitemap, build files
├── vercel.json / netlify.toml    # redirects, rewrites, caching, security headers
├── playwright.config.js
├── .env.example
├── public/
│   ├── brand/funngro-mark.png    # official Funngro mark used in the UI
│   ├── fonts/                    # self-hosted variable fonts + OFL licences
│   ├── images/                   # OG JPEGs + two SVG illustrations
│   ├── favicon* / icon-* / apple-touch-icon.png / site.webmanifest
│   ├── robots.txt / sitemap.xml  # defaults; overwritten with VITE_SITE_URL at build
├── scripts/
│   ├── prerender.mjs             # renders / and /teen into dist
│   ├── site-files.mjs            # resolves VITE_SITE_URL, renders robots/sitemap
│   ├── generate-og.mjs           # builds the 1200×630 OG cards
│   └── verify-dist.mjs           # static SEO/HTML/asset checks
├── src/
│   ├── main.jsx                  # hydrateRoot + BrowserRouter
│   ├── entry-server.jsx          # renderToString + StaticRouter (build-time only)
│   ├── App.jsx                   # LazyMotion, MotionConfig, skip link, ScrollManager, Seo, routes
│   ├── index.css                 # Tailwind v4 theme, fonts, base, components
│   ├── config/site.js            # SITE_URL / names
│   ├── data/                     # site.js, company.js, teen.js (copy, FAQs, links)
│   ├── seo/                      # metadata.js, head.js, Seo.jsx
│   ├── lib/cn.js
│   ├── pages/                    # CompanyPage.jsx, TeenPage.jsx
│   └── components/
│       ├── layout/               # Navbar, Footer, ScrollManager
│       ├── ui/                   # Logo, Button, StoreButtons, Reveal, Accordion, WorkMarquee, …
│       ├── illustrations/        # CompanyHeroVisual, TeenHeroVisual (code-built UI visuals)
│       ├── company/              # Hero, Intro, WhatIsFunngro, HowItWorks, FeaturesBento, Collaboration, SharkTank, Faq, FinalCta
│       └── teen/                 # Hero, Why, HowItWorks, Opportunities, Benefits, Path, GettingStarted, Faq, FinalCta
├── tests/site.spec.js            # Playwright e2e suite
├── research/                     # live-site captures, Lighthouse/PSI attempts, review screenshots & scripts
├── README.md
└── FUNNGRO_SEO_AUDIT.md          # separate audit of the current live funngro.com site
```

---

## 11. Content sources, claims & limitations

**Grounded in Funngro's public pages (observed 26 December 2026)** — see `FUNNGRO_SEO_AUDIT.md` and `research/`:

- 90 lakh+ registered users, 5,000+ brands, 1,000+ live projects, 12+ work categories, audience described as aged 14–25, no joining/registration fee, payouts to UPI or bank within 24 hours of approval, review typically under 10 days, work types, Teenlancer growth path (including Clan Leader), and contact addresses (`hello@funngro.com`, `teenlancer@funngro.com`). Figures are labelled with the on-page source note "Figures as reported on funngro.com in December 2026."
- Legal name *Wishbanc Technologies Private Limited*, founders Payal Jain and Anik Jain, Mumbai address and 2022 founding year as shown on Funngro's public pages/structured data.
- *Shark Tank India Season 2*: the full pitch video is embedded from the official Shark Tank India channel; facts shown beside it (Season 2; investment from Amit Jain via SucSEED Indovation; official channel source) match Funngro's public About page and the video's YouTube metadata.
- Store links, social profiles and the YouTube video URL were checked and returned HTTP 200 on 26 December 2026. App store availability and content can change.

**What was deliberately not invented**

- No testimonials, ratings, review counts, customer logos, awards, revenue claims, "guaranteed income/earnings" statements or user counts beyond those published by Funngro.
- No unverified schema (`SearchAction`, `AggregateRating`, product offers). `FAQPage` only mirrors visible FAQs.
- No urgent/scarcity claims ("only 2 spots left") and no fake counters.

**Limitations**

- This is a two-page redesign concept, not a full migration of every page on funngro.com; navigation items point only to content that exists in these two pages, external profiles or verified contact/store links.
- Figures and claims reflect Funngro's public website on the research date and should be re-confirmed before a real launch.
- The live-site audit (`FUNNGRO_SEO_AUDIT.md`) is a point-in-time snapshot from one crawler environment and one local Lighthouse run; PageSpeed Insights API quota was exhausted (HTTP 429), so CrUX/field data was not available.
- External YouTube playback depends on the video staying public on the official channel; the embed uses the privacy-enhanced no-cookie domain.
- Fonts: Bricolage Grotesque and DM Sans are self-hosted under the SIL Open Font License 1.1 (licence texts in `public/fonts/`); Lucide icons are ISC-licensed; the Funngro name, wordmark and app icons belong to Wishbanc Technologies Private Limited and are used here for the assessment.
- `research/` contains scratch captures and helper scripts used during research and visual review; they are not part of the shipped site and are safe to exclude from deployment.
- No git history exists because git was unavailable in the authoring environment.

---

## 12. Video credit

**Funngro on Shark Tank India Season 2 — Full Pitch**, video ID `sGysgwm02YY`, © the respective rights holders, embedded from the official *Shark Tank India* YouTube channel via `https://www.youtube-nocookie.com/embed/sGysgwm02YY`. Watch on YouTube: <https://youtu.be/sGysgwm02YY>.
