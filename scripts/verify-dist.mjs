import fs from 'node:fs';
import path from 'node:path';
import { COMPANY_FAQS } from '../src/data/company.js';
import { TEEN_FAQS } from '../src/data/teen.js';
import { SHARK_TANK_VIDEO, SOCIAL_LINKS, STORE_LINKS } from '../src/data/site.js';
import { getSeo } from '../src/seo/metadata.js';
import { resolveSiteUrl } from './site-files.mjs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const siteUrl = resolveSiteUrl('production', ROOT);

const failures = [];
let checkCount = 0;

function check(condition, message) {
  checkCount += 1;
  if (!condition) failures.push(message);
}

function decodeEntities(value = '') {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'");
}

function parseAttrs(tag) {
  const body = tag.replace(/^<\w+/, '').replace(/\/?>$/, '');
  const attrs = {};
  for (const match of body.matchAll(
    /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g,
  )) {
    attrs[match[1].toLowerCase()] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '');
  }
  return attrs;
}

function getTags(html, tagName) {
  const regex = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  return [...html.matchAll(regex)].map((match) => ({
    raw: match[0],
    attrs: parseAttrs(match[0]),
  }));
}

function getMeta(html, attr, key) {
  const tag = getTags(html, 'meta').find((item) => item.attrs[attr] === key);
  return tag?.attrs.content;
}

function jpegSize(buffer) {
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset < buffer.length - 9) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buffer[offset + 1];
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const length = buffer.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return {
        height: buffer.readUInt16BE(offset + 5),
        width: buffer.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + length;
  }
  return null;
}

const PAGES = [
  {
    label: 'Company',
    route: '/',
    file: path.join(DIST, 'index.html'),
    faqs: COMPANY_FAQS,
    sectionIds: [
      'what-is-funngro',
      'how-it-works',
      'features',
      'collaborate',
      'shark-tank',
      'faq',
      'contact',
    ],
    expectBreadcrumb: false,
    expectIframe: true,
    headingText: 'Young India doesn’t just scroll.',
  },
  {
    label: 'Teen',
    route: '/teen',
    file: path.join(DIST, 'teen', 'index.html'),
    faqs: TEEN_FAQS,
    sectionIds: [
      'why-funngro',
      'how-it-works',
      'opportunities',
      'benefits',
      'path',
      'get-started',
      'faq',
    ],
    expectBreadcrumb: true,
    expectIframe: false,
    headingText: 'Earn from',
  },
];

const seenTitles = new Set();
const seenDescriptions = new Set();

for (const page of PAGES) {
  const { label } = page;
  check(fs.existsSync(page.file), `${label}: built file missing at ${page.file}`);
  if (!fs.existsSync(page.file)) continue;

  const html = fs.readFileSync(page.file, 'utf8');
  const expected = getSeo(page.route, siteUrl);
  const canonicalUrl = page.route === '/' ? `${siteUrl}/` : `${siteUrl}${page.route}`;

  // --- Document basics -----------------------------------------------------
  check(/^<!doctype html>/i.test(html.trimStart()), `${label}: missing HTML5 doctype`);
  check(/<html[^>]+lang="en-IN"/i.test(html), `${label}: <html lang="en-IN"> missing`);
  check(html.includes('id="root"'), `${label}: #root container missing`);
  check(
    /<div id="root">\s*(?!<\/div>)[\s\S]{0,400}<a href="#main-content"/i.test(html) &&
      /<div id="root">[\s\S]*?<main id="main-content"/i.test(html),
    `${label}: #root looks empty — SSR markup was not injected`,
  );
  check(!html.includes('<!--app-head-->'), `${label}: app-head placeholder still present`);
  check(!html.includes('<!--app-html-->'), `${label}: app-html placeholder still present`);
  check(
    !/\b(lorem ipsum|coming soon|TODO|FIXME|undefined|NaN)\b/i.test(html),
    `${label}: placeholder or undefined value found in HTML`,
  );

  // --- Title, meta, canonical, social -------------------------------------
  const title = decodeEntities(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  check(title === expected.title, `${label}: <title> does not match expected metadata`);
  check(title.length >= 30 && title.length <= 65, `${label}: title length is ${title.length} (target 30–65)`);
  check(!seenTitles.has(title), `${label}: title is duplicated across pages`);
  seenTitles.add(title);

  const description = getMeta(html, 'name', 'description') ?? '';
  check(description === expected.description, `${label}: meta description does not match expected`);
  check(
    description.length >= 80 && description.length <= 165,
    `${label}: description length is ${description.length} (target 80–165)`,
  );
  check(!seenDescriptions.has(description), `${label}: meta description duplicated across pages`);
  seenDescriptions.add(description);

  check(getMeta(html, 'name', 'robots') === expected.robots, `${label}: robots meta mismatch`);
  check(getMeta(html, 'name', 'keywords') === undefined, `${label}: obsolete meta keywords present`);

  const canonicalTags = getTags(html, 'link').filter(
    (item) => item.attrs.rel === 'canonical',
  );
  check(canonicalTags.length === 1, `${label}: expected exactly one canonical link`);
  check(
    canonicalTags[0]?.attrs.href === canonicalUrl,
    `${label}: canonical is ${canonicalTags[0]?.attrs.href} (expected ${canonicalUrl})`,
  );
  check(
    canonicalTags[0]?.attrs.href === expected.canonical,
    `${label}: canonical differs from metadata source`,
  );

  check(getMeta(html, 'property', 'og:type') === 'website', `${label}: og:type mismatch`);
  check(getMeta(html, 'property', 'og:site_name') === 'Funngro', `${label}: og:site_name mismatch`);
  check(getMeta(html, 'property', 'og:locale') === 'en_IN', `${label}: og:locale mismatch`);
  check(getMeta(html, 'property', 'og:title') === expected.title, `${label}: og:title mismatch`);
  check(
    getMeta(html, 'property', 'og:description') === expected.description,
    `${label}: og:description mismatch`,
  );
  check(getMeta(html, 'property', 'og:url') === expected.canonical, `${label}: og:url mismatch`);
  check(getMeta(html, 'property', 'og:image') === expected.image, `${label}: og:image mismatch`);
  check(getMeta(html, 'property', 'og:image:width') === '1200', `${label}: og:image:width mismatch`);
  check(getMeta(html, 'property', 'og:image:height') === '630', `${label}: og:image:height mismatch`);
  check(getMeta(html, 'property', 'og:image:type') === 'image/jpeg', `${label}: og:image:type mismatch`);
  check(getMeta(html, 'property', 'og:image:alt') === expected.imageAlt, `${label}: og:image:alt mismatch`);
  check(
    getMeta(html, 'name', 'twitter:card') === 'summary_large_image',
    `${label}: twitter:card mismatch`,
  );
  check(getMeta(html, 'name', 'twitter:site') === expected.twitterSite, `${label}: twitter:site mismatch`);
  check(getMeta(html, 'name', 'twitter:title') === expected.title, `${label}: twitter:title mismatch`);
  check(
    getMeta(html, 'name', 'twitter:description') === expected.description,
    `${label}: twitter:description mismatch`,
  );
  check(getMeta(html, 'name', 'twitter:image') === expected.image, `${label}: twitter:image mismatch`);
  check(getMeta(html, 'name', 'twitter:image:alt') === expected.imageAlt, `${label}: twitter:image:alt mismatch`);

  // --- Headings & landmarks ------------------------------------------------
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  check(h1Matches.length === 1, `${label}: expected exactly one <h1>, found ${h1Matches.length}`);
  const h1Text = (h1Matches[0]?.[1] ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  check(
    decodeEntities(h1Text).includes(page.headingText),
    `${label}: H1 text unexpected → "${decodeEntities(h1Text).slice(0, 80)}"`,
  );
  const h2Count = (html.match(/<h2\b/gi) ?? []).length;
  check(h2Count >= 5, `${label}: expected 5+ H2 sections, found ${h2Count}`);
  check(
    html.indexOf('<h1') < html.indexOf('<h2'),
    `${label}: an H2 appears before the H1 in document order`,
  );
  check((html.match(/<main\b/gi) ?? []).length === 1, `${label}: expected exactly one <main>`);
  check(/<main id="main-content"/.test(html), `${label}: <main id="main-content"> missing`);
  check((html.match(/<footer\b/gi) ?? []).length === 1, `${label}: expected exactly one <footer>`);
  check((html.match(/<header\b/gi) ?? []).length === 1, `${label}: expected exactly one <header>`);
  check((html.match(/<nav\b/gi) ?? []).length >= 1, `${label}: no <nav> landmark found`);

  const sectionTags = getTags(html, 'section');
  for (const section of sectionTags) {
    check(
      Boolean(section.attrs['aria-label'] || section.attrs['aria-labelledby']),
      `${label}: <section> without accessible name → ${section.raw.slice(0, 90)}`,
    );
    if (section.attrs['aria-labelledby']) {
      check(
        html.includes(`id="${section.attrs['aria-labelledby']}"`),
        `${label}: aria-labelledby="${section.attrs['aria-labelledby']}" target missing`,
      );
    }
  }
  for (const id of page.sectionIds) {
    check(html.includes(`id="${id}"`), `${label}: expected section #${id} missing`);
  }

  // --- Images --------------------------------------------------------------
  const imgs = getTags(html, 'img');
  check(imgs.length >= 2, `${label}: expected at least 2 <img> elements, found ${imgs.length}`);
  for (const img of imgs) {
    check(Boolean(img.attrs.alt && img.attrs.alt.trim()), `${label}: <img> without alt → ${img.raw}`);
    check(
      Boolean(img.attrs.width && img.attrs.height),
      `${label}: <img> without width/height → ${img.raw.slice(0, 100)}`,
    );
    if (img.attrs.src?.startsWith('/images/')) {
      check(img.attrs.loading === 'lazy', `${label}: illustration not lazy-loaded → ${img.attrs.src}`);
      check(img.attrs.decoding === 'async', `${label}: illustration missing decoding=async`);
    }
  }
  check(
    imgs.some((img) => img.attrs.src === '/brand/funngro-mark.png' && img.attrs.alt),
    `${label}: brand logo image missing`,
  );

  // --- Embedded video (Company) -------------------------------------------
  const iframes = getTags(html, 'iframe');
  if (page.expectIframe) {
    check(iframes.length === 1, `${label}: expected exactly one iframe, found ${iframes.length}`);
    const frame = iframes[0];
    check(
      frame?.attrs.src?.startsWith('https://www.youtube-nocookie.com/embed/sGysgwm02YY'),
      `${label}: Shark Tank iframe src unexpected → ${frame?.attrs.src}`,
    );
    check(
      Boolean(frame?.attrs.title && frame.attrs.title.length > 20),
      `${label}: iframe needs a descriptive title`,
    );
    check(frame?.attrs.loading === 'lazy', `${label}: YouTube iframe should be lazy-loaded`);
    check(
      'allowfullscreen' in (frame?.attrs ?? {}),
      `${label}: YouTube iframe missing allowfullscreen`,
    );
    check(
      html.includes(`https://youtu.be/${SHARK_TANK_VIDEO.id}`) &&
        html.includes('Watch on YouTube'),
      `${label}: direct "Watch on YouTube" fallback link missing`,
    );
  } else {
    check(iframes.length === 0, `${label}: unexpected iframe on this page`);
  }

  // --- Links ---------------------------------------------------------------
  const anchors = getTags(html, 'a');
  check(anchors.length >= 15, `${label}: expected 15+ links, found ${anchors.length}`);
  for (const anchor of anchors) {
    const { href, target, rel, 'aria-label': ariaLabel } = anchor.attrs;
    const text = anchor.raw; // attrs only; label checked via aria-label or surrounding text separately
    check(Boolean(href && href.trim()), `${label}: link without href → ${text.slice(0, 90)}`);
    check(href !== '#' && !href?.startsWith('javascript:'), `${label}: dead link href="${href}"`);
    if (href?.startsWith('#')) {
      check(
        html.includes(`id="${href.slice(1)}"`),
        `${label}: in-page link ${href} has no matching target id`,
      );
    }
    if (/^https?:\/\//.test(href ?? '')) {
      check(target === '_blank', `${label}: external link should open in a new tab → ${href}`);
      check(
        /noopener/.test(rel ?? '') && /noreferrer/.test(rel ?? ''),
        `${label}: external link missing rel="noopener noreferrer" → ${href}`,
      );
    }
    check(Boolean(href || ariaLabel), `${label}: link is missing an accessible target`);
  }

  // Each anchor needs visible text or an aria-label. Parse inner text for this.
  const anchorPairs = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  for (const [, attrString, inner] of anchorPairs) {
    const attrs = parseAttrs(`<a ${attrString}>`);
    const visible = decodeEntities(inner.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    const hasImgAlt = /<img\b[^>]*\balt="[^"]+"/i.test(inner);
    check(
      Boolean(visible || attrs['aria-label'] || hasImgAlt),
      `${label}: link has no accessible name → href="${attrs.href}"`,
    );
  }

  // --- Link targets specific to each page ---------------------------------
  if (page.route === '/teen') {
    check(html.includes(STORE_LINKS.playStore), `${label}: Google Play link missing`);
    check(html.includes(STORE_LINKS.appStore), `${label}: App Store link missing`);
    check(
      anchorPairs.some(([, attrs]) => attrs.includes(STORE_LINKS.playStore) && attrs.includes('Google Play')),
      `${label}: Google Play store button missing accessible label`,
    );
    check(html.includes('12+'), `${label}: "12+" work categories copy missing`);
  } else {
    check(
      anchorPairs.some(([full]) => full.includes('href="/teen"')),
      `${label}: internal link to /teen missing`,
    );
    check(
      anchorPairs.some(([full]) => full.includes('href="mailto:hello@funngro.com')),
      `${label}: brand contact mailto missing`,
    );
    check(html.includes('company-collab.svg'), `${label}: collaboration illustration missing`);
    check(html.includes('loading="lazy"'), `${label}: no lazy-loaded assets`);
  }

  // --- Fonts & app shell ---------------------------------------------------
  const preloads = getTags(html, 'link').filter((item) => item.attrs.rel === 'preload');
  check(
    preloads.some((item) => item.attrs.href === '/fonts/bricolage-grotesque-latin-variable.woff2'),
    `${label}: display font preload missing`,
  );
  check(
    preloads.some((item) => item.attrs.href === '/fonts/dm-sans-latin-variable.woff2'),
    `${label}: body font preload missing`,
  );
  check(/<script type="module"[^>]+src="\/assets\/[^"]+\.js"/.test(html), `${label}: JS bundle tag missing`);
  check(/<link rel="stylesheet"[^>]+href="\/assets\/[^"]+\.css"/.test(html), `${label}: CSS bundle link missing`);
  check(html.includes('rel="manifest" href="/site.webmanifest"'), `${label}: manifest link missing`);

  // --- JSON-LD -------------------------------------------------------------
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  check(ldMatches.length === 1, `${label}: expected one JSON-LD block, found ${ldMatches.length}`);
  if (ldMatches.length === 1) {
    let data = null;
    try {
      data = JSON.parse(ldMatches[0][1]);
    } catch {
      check(false, `${label}: JSON-LD is not valid JSON`);
    }
    if (data) {
      check(data['@context'] === 'https://schema.org', `${label}: JSON-LD @context mismatch`);
      const graph = Array.isArray(data['@graph']) ? data['@graph'] : [];
      const types = graph.map((node) => node['@type']);
      check(types.includes('Organization'), `${label}: Organization schema missing`);
      check(types.includes('WebSite'), `${label}: WebSite schema missing`);
      check(types.includes('WebPage'), `${label}: WebPage schema missing`);
      check(types.includes('FAQPage'), `${label}: FAQPage schema missing`);
      check(
        types.includes('BreadcrumbList') === page.expectBreadcrumb,
        `${label}: BreadcrumbList presence mismatch`,
      );
      check(!JSON.stringify(data).includes('SearchAction'), `${label}: unverified SearchAction found`);
      check(!JSON.stringify(data).includes('AggregateRating'), `${label}: unverified rating found`);

      const ids = new Set(graph.map((node) => node['@id']).filter(Boolean));
      const referenced = [];
      const collect = (value) => {
        if (Array.isArray(value)) value.forEach(collect);
        else if (value && typeof value === 'object') {
          if (Object.keys(value).length === 1 && typeof value['@id'] === 'string') {
            referenced.push(value['@id']);
          } else if (value['@id'] && typeof value['@id'] === 'string') {
            referenced.push(value['@id']);
          }
          Object.values(value).forEach((child) => {
            if (child && typeof child === 'object') collect(child);
          });
        }
      };
      collect(graph);
      for (const ref of referenced) {
        check(ids.has(ref), `${label}: JSON-LD reference ${ref} has no matching @id`);
      }

      const pageNode = graph.find((node) => node['@type'] === 'WebPage');
      check(pageNode?.url === canonicalUrl, `${label}: WebPage.url mismatch`);
      check(pageNode?.name === expected.title, `${label}: WebPage.name mismatch`);
      check(
        pageNode?.primaryImageOfPage?.url === expected.image,
        `${label}: WebPage primaryImageOfPage mismatch`,
      );

      const org = graph.find((node) => node['@type'] === 'Organization');
      check(org?.name === 'Funngro', `${label}: Organization.name mismatch`);
      check(
        org?.legalName === 'Wishbanc Technologies Private Limited',
        `${label}: Organization.legalName mismatch`,
      );
      check(org?.foundingDate === '2022', `${label}: Organization.foundingDate mismatch`);
      check(org?.address?.addressLocality === 'Mumbai', `${label}: Organization address mismatch`);
      check(
        Array.isArray(org?.sameAs) && org.sameAs.length === SOCIAL_LINKS.length,
        `${label}: Organization.sameAs mismatch`,
      );

      const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
      check(
        faqNode?.mainEntity?.length === page.faqs.length,
        `${label}: FAQPage question count mismatch (${faqNode?.mainEntity?.length} vs ${page.faqs.length})`,
      );
      page.faqs.forEach((faq, index) => {
        const entity = faqNode?.mainEntity?.[index];
        check(
          entity?.name === faq.question && entity?.acceptedAnswer?.text === faq.answer,
          `${label}: FAQPage item ${index + 1} does not match the visible FAQ data`,
        );
      });

      if (page.expectBreadcrumb) {
        const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
        check(crumbs?.itemListElement?.length === 2, `${label}: breadcrumb should have 2 items`);
        check(
          crumbs?.itemListElement?.[1]?.item === canonicalUrl,
          `${label}: breadcrumb current page URL mismatch`,
        );
      }
    }
  }
}

// --- Clean-URL alias for the Teen page -------------------------------------
const teenIndexPath = path.join(DIST, 'teen', 'index.html');
const teenAliasPath = path.join(DIST, 'teen.html');
check(
  fs.existsSync(teenAliasPath) &&
    fs.existsSync(teenIndexPath) &&
    fs.readFileSync(teenAliasPath, 'utf8') === fs.readFileSync(teenIndexPath, 'utf8'),
  'dist/teen.html is missing or differs from dist/teen/index.html (clean-URL preview alias)',
);

// --- robots.txt & sitemap.xml ---------------------------------------------
const robotsPath = path.join(DIST, 'robots.txt');
check(fs.existsSync(robotsPath), 'robots.txt missing from dist');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  check(robots.includes('User-agent: *'), 'robots.txt: User-agent missing');
  check(robots.includes('Allow: /'), 'robots.txt: Allow rule missing');
  check(robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`), 'robots.txt: Sitemap URL mismatch');
}

const sitemapPath = path.join(DIST, 'sitemap.xml');
check(fs.existsSync(sitemapPath), 'sitemap.xml missing from dist');
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
  const expectedLocs = [`${siteUrl}/`, `${siteUrl}/teen`];
  check(
    JSON.stringify(locs) === JSON.stringify(expectedLocs),
    `sitemap.xml: expected ${expectedLocs.join(', ')}, found ${locs.join(', ')}`,
  );
  check(!sitemap.includes('/company'), 'sitemap.xml: redirecting /company URL must not be listed');
  check(!/<changefreq>|<priority>/.test(sitemap), 'sitemap.xml: drop changefreq/priority (ignored by Google)');
  check(
    [...sitemap.matchAll(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)].length === 2,
    'sitemap.xml: ISO lastmod missing on one or more URLs',
  );
  check(
    (sitemap.match(/<url>/g) ?? []).length === 2,
    'sitemap.xml: should contain exactly the two indexable pages',
  );
}

// --- Static assets ---------------------------------------------------------
const manifestPath = path.join(DIST, 'site.webmanifest');
check(fs.existsSync(manifestPath), 'site.webmanifest missing from dist');
if (fs.existsSync(manifestPath)) {
  try {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    check(manifest.name === 'Funngro', 'manifest: name mismatch');
    check(manifest.display === 'standalone', 'manifest: display mismatch');
    check(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'manifest: icons missing');
    for (const icon of manifest.icons ?? []) {
      check(fs.existsSync(path.join(DIST, icon.src.replace(/^\//, ''))), `manifest: ${icon.src} missing in dist`);
    }
  } catch {
    check(false, 'site.webmanifest is not valid JSON');
  }
}

for (const required of [
  'favicon.ico',
  'favicon-16.png',
  'favicon-32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'brand/funngro-mark.png',
  'fonts/bricolage-grotesque-latin-variable.woff2',
  'fonts/dm-sans-latin-variable.woff2',
  'images/company-collab.svg',
  'images/teen-journey.svg',
]) {
  check(fs.existsSync(path.join(DIST, required)), `dist/${required} is missing`);
}

for (const [name, expectedPath] of [
  ['og-company.jpg', '/images/og-company.jpg'],
  ['og-teen.jpg', '/images/og-teen.jpg'],
]) {
  const file = path.join(DIST, 'images', name);
  if (!fs.existsSync(file)) {
    check(false, `dist/images/${name} is missing`);
    continue;
  }
  const buffer = fs.readFileSync(file);
  const size = jpegSize(buffer);
  check(size?.width === 1200 && size?.height === 630, `${name}: must be a 1200×630 JPEG (got ${JSON.stringify(size)})`);
  check(buffer.length > 25_000 && buffer.length < 400_000, `${name}: size ${buffer.length} bytes outside 25–400 KB`);
  const used = getSeo('/', siteUrl).image.endsWith(expectedPath)
    ? fs.readFileSync(path.join(DIST, 'index.html'), 'utf8')
    : fs.readFileSync(path.join(DIST, 'teen', 'index.html'), 'utf8');
  check(used.includes(`${siteUrl}${expectedPath}`), `${name}: not referenced in matching page metadata`);
}

// --- Report ---------------------------------------------------------------
if (failures.length > 0) {
  console.error(`\n[verify-dist] ${failures.length} of ${checkCount} checks FAILED:\n`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  process.exit(1);
}

console.log(`[verify-dist] All ${checkCount} static SEO / HTML / asset checks passed for ${siteUrl}.`);
