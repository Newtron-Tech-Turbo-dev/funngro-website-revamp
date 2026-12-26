# Funngro — Independent SEO Audit of the Live Site

**Audited property:** `https://www.funngro.com/` (live production site, not the redesign)
**Audit date:** 26 December 2026
**Auditor's environment:** Windows, Node.js 26.13.1, local Google Chrome (Playwright 1.66) + Lighthouse 13 (mobile emulation, lab data)
**Evidence bundle:** `research/` in this repository (`home.html`, `teen.html`, `earn.html`, `about.html`, `for-brands.html`, `faq.html`, `robots.txt`, `sitemap.xml`, `live-audit.json`, `lighthouse-home.json`, `psi-home-mobile.json`, `psi-teen-mobile.json`)

> This document is intentionally separate from the revamp. It records what was **observed** on the current live site; it does not describe the redesigned pages except in the final mapping section. Findings are a point-in-time snapshot and should be re-validated before acting on them.

---

## 1. Scope & methodology

### URLs inspected

| URL | Raw HTML captured | Rendered DOM inspected (Playwright) | Lighthouse mobile |
| --- | --- | --- | --- |
| `https://www.funngro.com/` | ✅ | ✅ | ✅ |
| `https://www.funngro.com/teen` | ✅ | ✅ (ends at `/earn`) | — |
| `https://www.funngro.com/earn` | ✅ | ✅ | — |
| `https://www.funngro.com/about` | ✅ | ✅ | — |
| `https://www.funngro.com/for-brands` | ✅ | ✅ | — |
| `https://www.funngro.com/faq` | ✅ | ✅ | — |
| `robots.txt`, `sitemap.xml` | ✅ | — | — |

### How each signal was collected

1. **Raw HTML** — fetched directly (no JavaScript executed), saved under `research/*.html`. This is what a social scraper, a non-rendering crawler or a link-preview bot receives.
2. **Rendered DOM** — loaded in headless Google Chrome with Playwright at desktop size; title, meta, canonical, JSON-LD, headings, images, links and performance timings were extracted into `research/live-audit.json` (script: `research/audit-live.mjs`).
3. **Lab performance** — Lighthouse mobile run against the live home page (`research/lighthouse-home.json`, captured 2026-12-26T08:16:08Z).
4. **Field data** — the PageSpeed Insights API was attempted for the home page and `/teen` but returned **HTTP 429 (daily quota exceeded)** for both. No CrUX/field data is included (`research/psi-home-mobile.json`, `research/psi-teen-mobile.json`).

### Limitations up front

- Raw fetches used a normal HTTP client, not Googlebot. Google can render JavaScript, so client-only content is not necessarily invisible to Google — but it is deferred, consumes render budget, and is invisible to most other consumers (social/LinkPreview bots, many AI/LLM crawlers, feed readers).
- Only the six URLs above were examined in depth. The sitemap lists 47 URLs; the others were not individually crawled or checked for status codes, duplicate content or indexability.
- Lighthouse ran once, lab-only, mobile emulation, against the home page only. No real-user field data.
- No access to Google Search Console, Bing Webmaster Tools, analytics, server logs, redirect rules or CMS configuration.
- No visual design review of the live site is included beyond DOM/layout signals that affect Core Web Vitals.

---

## 2. Scorecard (observed)

| Area | Result | Note |
| --- | --- | --- |
| Unique route metadata for every important URL | ⚠️ Mixed | `/teen` serves the home page's metadata and is absent from the sitemap |
| Metadata present in raw HTML | ✅ for titles/descriptions/canonical (except `/teen` content is the home page's) | Rendered and raw agree for the sampled pages other than `/teen` |
| Main content present in raw HTML | ❌ | Root is empty in every raw capture; body copy, H1/H2 and FAQ answers exist only after JS |
| Structured data in raw HTML | ⚠️ Partial | Core `Organization` is present; `MobileApplication` and `FAQPage` are injected only after JS; `SearchAction` target unverified |
| Social sharing tags | ⚠️ Partial | `twitter:site` handle conflicts with the X profile used elsewhere; one global `og:image` reused on all sampled pages |
| Sitemap hygiene | ⚠️ | 47 URLs with both `changefreq` and `priority` on all of them (Google ignores both); `/teen` missing; `/earn` listed |
| Crawl directives | ✅ | `robots.txt` is valid and references the sitemap; no stray `noindex` observed on the rendered pages |
| Mobile Lighthouse (home) | 79 Performance · 100 Accessibility · 100 Best Practices · 100 SEO | LCP 1.0 s, **TBT 760 ms**, **CLS 0.098**, 534 KiB |
| Headings & image accessibility (rendered home) | ✅ mostly | 1 H1, 9 H2s, all 19 images have alt text, 18/19 lazy-loaded |
| Console / network health (rendered pages) | ✅ | 0 console errors and 0 failed requests on all six sampled pages |

---

## 3. Detailed findings

Severity reflects likely impact on organic search, social sharing or user experience. Evidence is quoted from the captures in `research/`.

### F1 — `/teen` is not a real page: it returns the home page and redirects client-side to `/earn` · **Critical**

**What was observed**

- A raw request to `https://www.funngro.com/teen` returns a **4,972-byte HTML document whose metadata is the home page's**:
  - `<title>Earn Money Online with India's Biggest Brands | Funngro</title>`
  - canonical `https://www.funngro.com/`
  - the same home description, OG tags and JSON-LD (`Organization`, `WebSite`).
- The raw `<div id="root"></div>` is empty. After JavaScript runs, the browser lands on `https://www.funngro.com/earn` (Playwright `finalUrl`), which is the real page (`/earn`, title `Earn Money Online Through Online Jobs & Remote Work`, canonical `/earn`).
- `sitemap.xml` lists `/earn` but **not `/teen`** (47 URLs checked: 0 matches for `/teen`).

**Why it matters**

- Any crawler, social bot or user following an external `/teen` link first receives a document that duplicates the home page's title/description/canonical and contains no content. Only after executing JS is the destination discovered. That is fragile: link equity and indexing signals are split between `/teen` and `/earn`, and social/link previews for `/teen` show home-page metadata.
- `/teen` is exactly the kind of short, memorable URL that external partners, blogs and app-store listings link to. It is also the route the assessment brief uses for the Teen page.
- The sitemap omission suggests `/teen` is not treated as the canonical Teen URL, while `/earn` is — so the live site has two URLs for one intent with inconsistent presentation.

**Recommendation:** make `/teen` (or `/earn`) the single canonical Teen URL and serve that page's own HTML + metadata there. If `/earn` is the chosen canonical, 301-redirect `/teen → /earn` at the server. If `/teen` is chosen, 301 `/earn → /teen` (or keep `/earn` canonical and still 301 `/teen`). Never rely on a client-side redirect for a URL that has incoming links or is advertised.

---

### F2 — Pages are metadata-only in raw HTML; the React root ships empty · **High**

**What was observed**

| Page | Raw `<title>` | Raw root length | Raw H1/H2 count | Rendered H1 |
| --- | --- | --- | --- | --- |
| `/` | ✅ `Earn Money Online with India's Biggest Brands \| Funngro` | 0 chars | 0 / 0 | `Get Paid by India's biggest brands withflexible remote opportunities.` |
| `/earn` | ✅ | 0 chars | 0 / 0 | `Start your online earning journey in five simple steps.` |
| `/about` | ✅ | 0 chars | 0 / 0 | `Built so young Indians can earn for real.` |
| `/for-brands` | ✅ | 0 chars | 0 / 0 | `Work with 90 lakh+ registered young Indians on the things brands actually need.` |
| `/faq` | ✅ | 0 chars | 0 / 0 | `Funngro FAQ: everything you're wondering.` |

- Head metadata (title, description, canonical, OG/Twitter, some JSON-LD) is pre-injected into the raw HTML, but **no body content, headings or FAQ answers exist until JavaScript executes**.
- Structured data differs between raw and rendered HTML:
  - Home raw JSON-LD: `Organization`, `WebSite`. Rendered adds `MobileApplication` (client-injected).
  - `/faq` raw JSON-LD: `Organization`, `BreadcrumbList` only. `FAQPage` appears only in the rendered DOM.
  - `/earn` raw: `Organization`, `BreadcrumbList`; rendered adds `FAQPage`.

**Why it matters:** Meta-only shells are enough for Googlebot's first pass to read the title/description, but main-content understanding, FAQ eligibility signals and many third-party consumers depend on rendered HTML. JS rendering is deferred and can fail or be skipped; AI crawlers, preview bots and many SEO tools generally do not execute JavaScript. Pre-rendering or SSR removes this dependency entirely.

**Recommendation:** server-render or pre-render the body content (as the redesign does in `scripts/prerender.mjs`) and place structured data that matches visible content in the initial HTML.

---

### F3 — `/earn` title omits the brand name · **Medium**

- `/earn` title: `Earn Money Online Through Online Jobs & Remote Work` (51 chars) — no "Funngro". Every other sampled page ends its title with `| Funngro` or `— ...`.
- The same title is used on `/teen`'s rendered destination, so after the redirect the browser title does not identify the brand.

**Recommendation:** ensure every indexable page's `<title>` contains the brand (e.g., `… | Funngro for Teens`), while keeping titles unique (pattern already used elsewhere on the site).

---

### F4 — Social metadata inconsistencies · **Medium**

1. **X/Twitter handle mismatch.** Every sampled page sets `twitter:site` to **`@Funngro`**, while the site's own `Organization.sameAs` and official X profile use **`https://x.com/funngroofficial`** (`@funngroofficial`). Tags point at a different handle from the brand's verified X profile, which weakens attribution and can misattribute or drop X card attribution.
2. **One global Open Graph image.** `og:image` is `https://www.funngro.com/og-image.jpg` on every sampled page (home, earn, about, for-brands, faq). Sharing the Teen, Brands, FAQ or About pages all produce the same preview card.
3. **Organization `logo` points to the social share banner.** In the raw and rendered `Organization` JSON-LD, `"logo": "https://www.funngro.com/og-image.jpg"` — a wide 1200×630 social card, not a square brand logo. Google's logo guidance expects a crawlable, square-ish logo image.

**Recommendations:** align `twitter:site` with the official X handle; ship per-page OG images (at least defaults for Company and Teen); point `Organization.logo` at a dedicated square logo.

---

### F5 — Structured data: `SearchAction` target unverified; FAQ markup is JS-only · **Medium/Low**

- The `WebSite` JSON-LD on `/` and `/teen` declares:

  ```json
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.funngro.com/blog?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
  ```

  Whether `/blog?q=` actually implements site search for that parameter was **not verified**. Google has retired the sitelinks search box that used this markup, so it currently adds no visible benefit; if the target does not function, the claim is inaccurate structured data.
- `FAQPage` markup is present on `/earn` and `/faq` only after client-side rendering (`F2`). The visible FAQ answers do match the markup in the rendered DOM.
- No `AggregateRating`/`Review` spam was observed on the sampled pages.

**Recommendation:** drop `SearchAction` unless a working site-search endpoint exists; emit `FAQPage` in server HTML for pages with visible FAQs; keep JSON-LD identical between raw and rendered HTML.

---

### F6 — Sitemap hygiene · **Medium/Low**

- `sitemap.xml` contains **47 `<url>` entries**, all with `<loc>`, `<lastmod>`, `<changefreq>` and `<priority>`.
- `/teen` is absent; `/earn` is present. `/company` is absent (fine).
- Google ignores `changefreq` and `priority`; their presence adds noise and can mask the signals that matter (`loc`, accurate `lastmod`).
- All 47 URLs were not checked for status codes, canonical consistency, `noindex`, or thin/duplicate content.

**Recommendation:** keep only canonical, indexable, 200-status URLs; keep `<loc>` and accurate `<lastmod>`; drop `changefreq`/`priority`. Crawl the remaining sitemap URLs in batches to catch redirects, 404s and duplicates.

---

### F7 — Performance and layout stability (home, mobile Lighthouse) · **Medium**

Local Lighthouse mobile run (`research/lighthouse-home.json`, 26 Dec 2026):

| Metric | Value |
| --- | --- |
| Performance score | **79 / 100** |
| Accessibility / Best Practices / SEO | 100 / 100 / 100 |
| LCP | 1.0 s |
| First Contentful Paint | 1.0 s |
| Speed Index | 1.9 s |
| **Total Blocking Time** | **760 ms** |
| **Cumulative Layout Shift** | **0.098** |
| Total byte weight (Lighthouse) | 534 KiB |

- In the Playwright run, the home page transferred roughly **1,013 KB** across 16 resources (uncached, unthrottled), and LCP was not exposed by the timing API used.
- **TBT (760 ms)** is the dominant drag on the Performance score: heavy main-thread work from client-side rendering/hydration and third-party scripts. This also delays content becoming interactive.
- **CLS 0.098** is just under the 0.1 "good" threshold — fragile. Of 19 home-page images in the rendered DOM, **only 2 had explicit `width`/`height` attributes**; 18 were lazy-loaded. No `srcset`/`sizes` was present in raw HTML on any sampled page, so responsive image delivery is not evident.

**Recommendations:** reduce JS shipped to the client and defer/defer-hydrate non-critical widgets; give every content image explicit dimensions or `aspect-ratio` (and hero media a reserved box); add responsive `srcset`/`sizes` + AVIF/WebP where images dominate; re-test with PSI field data when quota allows.

---

### F8 — Smaller content & markup observations · **Low**

- **Missing spaces in the H1.** The rendered home H1 reads `Get Paid by India's biggest brands withflexible remote opportunities.` and `Your first rupeeis three taps away.` appears as an H2 — words are concatenated where separate inline spans meet. This affects readability and how the text is quoted in search snippets.
- **Logo link has no text node.** The header logo link wraps an SVG that carries `aria-label="Funngro"`; screen readers get a name, but simple "link has text" auditors flag it (reported as 1 empty link). Adding visually hidden text or `aria-label` on the `<a>` removes the ambiguity.
- **`meta name="keywords"` on every page.** Ignored by Google; harmless, but unnecessary.
- **No `meta name="robots"` on sampled pages.** Not a defect (default is `index, follow`); the rendered pages show no accidental `noindex`.
- **`robots.txt`** is valid: `User-agent: *`, `Allow: /`, disallows for `/admin`, `/auth`, `/feedback`, `/preview/`, `/api/`, and `Sitemap: https://www.funngro.com/sitemap.xml`.
- **`<html lang="en-IN">`** is set on all pages.
- **Console health:** zero console errors and zero failed requests across the six rendered pages.
- **Titles / descriptions:** home and sampled pages (other than `/earn` brand omission) sit in reasonable lengths — e.g., home title 55 chars, description 159 chars; canonical URLs are self-referencing and absolute.

---

## 4. Prioritised action plan

| Priority | Action | Finding | Effort |
| --- | --- | --- | --- |
| **P0** | Decide the canonical Teen URL (`/teen` vs `/earn`), serve its own HTML + metadata there and 301 the other at the server; add the canonical URL to the sitemap | F1 | Medium |
| **P0** | Pre-render or SSR body content (at minimum titles/H1s, FAQ answers and JSON-LD) so raw HTML is complete | F2, F5 | High |
| **P1** | Put `FAQPage`/`MobileApplication` JSON-LD in the initial HTML, matching visible content; remove or verify `SearchAction` | F5 | Low–Medium |
| **P1** | Align `twitter:site` with the official X handle; create per-page OG images; use a dedicated square logo in `Organization` | F4 | Low |
| **P1** | Add the brand to the `/earn` (or canonical Teen) title | F3 | Low |
| **P1** | Improve Core Web Vitals: cut main-thread work (TBT 760 ms), reserve space for hero/media (CLS 0.098), add explicit image dimensions and `srcset` | F7 | High |
| **P2** | Sitemap cleanup: canonical 200 URLs only, `loc` + `lastmod`, remove `changefreq`/`priority`; crawl remaining URLs for status/duplication | F6 | Low |
| **P2** | Fix concatenated words in headings; add text/`aria-label` to the logo link; remove `meta keywords` | F8 | Low |
| **P2** | Re-measure with PSI/CrUX field data and Search Console once API quota/access is available | All | Low |

---

## 5. How the two-page revamp addresses these findings

The redesign in this repository is not a fix applied to the live site, but it was built against the findings above. Each fix is checked by `npm run test:seo`, `npm run test:e2e` and/or local Lighthouse mobile runs (executed results are recorded in `README.md`).

| Finding | Revamp implementation | Verification |
| --- | --- | --- |
| F1 `/teen` shell + redirect | `/teen` is a real, prerendered page (`dist/teen/index.html`) with its own title, description, canonical, OG image, JSON-LD and body; `/company` 301s to `/`; `/teen.html` and `/teen/` resolve to `/teen`; client normalises redirecting URLs before hydration | Static checks on `dist/teen/index.html`; Playwright tests for `/teen`, `/company`, `/teen/`, `/teen.html`, `/teen/index.html`, unknown paths; single `<h1>` asserted |
| F2 metadata-only HTML | `scripts/prerender.mjs` renders both routes with `renderToString` into static HTML (≈100k chars of body markup per page) | `#root` non-empty check + section/heading checks; raw HTML contains H1/H2s/FAQ answers |
| F3 missing brand | Titles are `Funngro for Brands \| Real Youth Action, Not Just Reach` and `Funngro for Teens \| Earn From Real Brand Projects`, unique per page | Static title equality, length (30–65) and uniqueness checks |
| F4 social metadata | `twitter:site` = `@funngroofficial` (matches the X profile in `sameAs`); distinct 1200×630 JPEG OG images per page; square PNG logo in `Organization` | Static checks for all Twitter/OG fields, JPEG dimension parsing via SOF markers, JSON-LD logo assertion |
| F5 structured data | One JSON-LD `@graph` per page in raw HTML: `Organization`, `WebSite`, `WebPage`, `FAQPage` (+ `BreadcrumbList` on Teen); FAQ entities generated from the same arrays as the visible accordion; no `SearchAction` or ratings | JSON-LD parse + type + FAQ text parity + forbidden-type checks; JSON-LD `@id` reference checks |
| F6 sitemap | Exactly two URLs (`/`, `/teen`), `<loc>` + ISO `<lastmod>` only, no `changefreq`/`priority`, no `/company` or `/teen.html` | Static sitemap checks |
| F7 performance/CLS | Static HTML hydrates in place; self-hosted latin woff2 fonts with preload; code-built hero visuals (no heavy raster art); SVGs with width/height and lazy loading; no analytics/third-party JS; only one lazy YouTube iframe | E2E image `alt`/`width`/`height`/`loading` checks; local Lighthouse 13.9.1 mobile run against the built site: Accessibility 100, Best Practices 100, SEO 100 and CLS 0 on both pages in the final run; Performance 91 (`/`) and 100 (`/teen`), lab-only and varying between runs (see README §9) |
| F8 markup details | H1/H2 built with explicit spacing; logo link has `aria-label` via visually hidden text + image alt; no `meta keywords`; valid robots meta | Static checks (`meta keywords` absent, link accessible names); E2E accessible-name and heading-order checks |

Targeted SEO lessons applied in the revamp: one `<h1>` per page before any `<h2>`; heading levels never skip; every section has an accessible name (`aria-labelledby`/`aria-label`) and its `aria-labelledby` target exists; section IDs are stable deep-link targets; canonical and OG URLs are always absolute and self-referencing; internal links point only at real routes; external links carry `rel="noopener noreferrer"`.

---

## 6. What was not verified

- **Field data (CrUX) / PSI scores** — PSI API returned HTTP 429 for both requests; only a single local Lighthouse lab run on the home page exists.
- **Google index status / Search Console** — not accessible. No claims are made about how many URLs are indexed, about crawl errors, or manual actions.
- **Full sitemap crawl** — 41 of 47 sitemap URLs were not inspected for status codes, canonical consistency, thin content or duplication.
- **`SearchAction` functionality** — `/blog?q=` was not tested.
- **Server / CDN behaviour** — redirect status codes, cache headers and compression on the live host were not audited (only HTML documents, robots.txt and sitemap.xml were fetched).
- **Mobile rendering of the live site** — the live DOM was inspected at desktop viewport only; Lighthouse used its own mobile emulation.
- **Third-party scripts** — individual third-party requests and their privacy/consent behaviour were not audited.
- **Visual design, brand, conversion** — this audit covers technical SEO and some accessibility/markup signals only.
- **Timing** — the live site can change at any moment; all observations are dated 26 December 2026.

---

## 7. Evidence index

| File | Contents |
| --- | --- |
| `research/home.html`, `teen.html`, `earn.html`, `about.html`, `for-brands.html`, `faq.html` | Raw HTML captures of the live pages (no JS) |
| `research/robots.txt`, `research/sitemap.xml` | Live crawl files (47 sitemap URLs; `changefreq` + `priority` on all) |
| `research/live-audit.json` | Rendered-DOM extraction: titles, descriptions, canonicals, social tags, JSON-LD types, headings, images, links, timings |
| `research/audit-live.mjs` | Playwright script that produced `live-audit.json` |
| `research/lighthouse-home.json` | Lighthouse mobile lab report for the live home page (Perf 79, A11y 100, BP 100, SEO 100) |
| `research/psi-home-mobile.json`, `psi-teen-mobile.json` | PSI API error responses (HTTP 429 quota exceeded) |
| `research/earn.html` | Raw HTML of the page `/teen` redirects to (canonical `/earn`) |
| `research/lighthouse-local-home.json`, `research/lighthouse-local-teen.json` | Final local Lighthouse 13.9.1 mobile lab reports for the revamped build (`/` 91–100–100–100, `/teen` 100–100–100–100; Perf–A11y–BP–SEO) |
| `research/e2e-output.txt` | Playwright run output (19 / 19 passed) |
| `research/axe-results.json` | axe-core 4.14.1 scans of the revamped build: mobile, desktop, and mobile menu open (0 violations) |
