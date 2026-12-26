import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const executablePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const urls = [
  'https://www.funngro.com/',
  'https://www.funngro.com/teen',
  'https://www.funngro.com/earn',
  'https://www.funngro.com/about',
  'https://www.funngro.com/for-brands',
  'https://www.funngro.com/faq',
];

const browser = await chromium.launch({ executablePath, headless: true });
const results = [];

for (const url of urls) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent:
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  const totalBytes = { total: 0, js: 0, css: 0, image: 0, font: 0, other: 0 };
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('requestfailed', (req) => failedRequests.push(`${req.method()} ${req.url()} :: ${req.failure()?.errorText}`));
  page.on('response', async (res) => {
    try {
      const type = res.request().resourceType();
      const body = await res.body();
      const size = body.length;
      totalBytes.total += size;
      if (type in totalBytes) totalBytes[type] += size;
      else totalBytes.other += size;
    } catch {}
  });

  let navError = null;
  const started = Date.now();
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(5000);
  } catch (error) {
    navError = String(error);
  }
  const elapsedMs = Date.now() - started;

  const data = await page.evaluate(() => {
    const meta = (selector) => document.querySelector(selector)?.getAttribute('content') ?? null;
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null;
    const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => {
      try {
        const parsed = JSON.parse(script.textContent);
        return Array.isArray(parsed) ? parsed.map((item) => item['@type']) : parsed['@type'];
      } catch {
        return 'INVALID_JSON';
      }
    });
    const images = [...document.querySelectorAll('img')];
    const links = [...document.querySelectorAll('a[href]')];
    const externalLinks = links.filter((a) => a.origin !== location.origin);
    const emptyLinks = links.filter((a) => !a.textContent.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]'));
    const h1s = [...document.querySelectorAll('h1')].map((h) => h.textContent.replace(/\s+/g, ' ').trim());
    const h2s = [...document.querySelectorAll('h2')].map((h) => h.textContent.replace(/\s+/g, ' ').trim());
    return {
      title: document.title,
      titleLength: document.title.length,
      description: meta('meta[name="description"]'),
      descriptionLength: (meta('meta[name="description"]') ?? '').length,
      robots: meta('meta[name="robots"]'),
      canonical,
      ogTitle: meta('meta[property="og:title"]'),
      ogUrl: meta('meta[property="og:url"]'),
      ogImage: meta('meta[property="og:image"]'),
      ogLocale: meta('meta[property="og:locale"]'),
      twitterSite: meta('meta[name="twitter:site"]'),
      twitterCard: meta('meta[name="twitter:card"]'),
      lang: document.documentElement.lang,
      jsonLd,
      h1Count: h1s.length,
      h1s,
      h2Count: h2s.length,
      h2s: h2s.slice(0, 12),
      imageCount: images.length,
      imagesMissingAlt: images.filter((img) => !img.hasAttribute('alt') || !img.getAttribute('alt').trim()).map((img) => img.src),
      imagesLazy: images.filter((img) => img.loading === 'lazy').length,
      imagesWithDimensions: images.filter((img) => img.hasAttribute('width') && img.hasAttribute('height')).length,
      linkCount: links.length,
      externalLinkCount: externalLinks.length,
      emptyLinkCount: emptyLinks.length,
      emptyLinks: emptyLinks.slice(0, 5).map((a) => a.outerHTML.slice(0, 180)),
      wordCount: document.body.innerText.trim().split(/\s+/).filter(Boolean).length,
      navText: [...document.querySelectorAll('header a, nav a')].slice(0, 20).map((a) => `${a.textContent.replace(/\s+/g, ' ').trim()} -> ${a.getAttribute('href')}`),
      performance: (() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const paint = performance.getEntriesByType('paint');
        const lcp = performance.getEntriesByType('largest-contentful-paint');
        return {
          domContentLoaded: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
          load: nav ? Math.round(nav.loadEventEnd) : null,
          fcp: paint.find((p) => p.name === 'first-contentful-paint')?.startTime ?? null,
          lcp: lcp.length ? Math.round(lcp[lcp.length - 1].startTime) : null,
          resources: performance.getEntriesByType('resource').length,
        };
      })(),
    };
  });

  results.push({
    url,
    finalUrl: page.url(),
    navError,
    elapsedMs,
    consoleErrors,
    failedRequests,
    bytes: { ...totalBytes, totalKB: Math.round(totalBytes.total / 1024) },
    ...data,
  });
  await context.close();
}

await browser.close();
await fs.writeFile('research/live-audit.json', JSON.stringify(results, null, 2));
for (const r of results) {
  console.log('\n===', r.url, '===');
  console.log({
    finalUrl: r.finalUrl,
    title: r.title,
    titleLength: r.titleLength,
    descriptionLength: r.descriptionLength,
    canonical: r.canonical,
    ogUrl: r.ogUrl,
    robots: r.robots,
    jsonLd: r.jsonLd,
    h1Count: r.h1Count,
    h1s: r.h1s,
    h2Count: r.h2Count,
    imageCount: r.imageCount,
    imagesMissingAlt: r.imagesMissingAlt.length,
    imagesLazy: r.imagesLazy,
    imagesWithDimensions: r.imagesWithDimensions,
    linkCount: r.linkCount,
    emptyLinkCount: r.emptyLinkCount,
    wordCount: r.wordCount,
    performance: r.performance,
    totalKB: r.bytes.totalKB,
    jsKB: Math.round(r.bytes.js / 1024),
    cssKB: Math.round(r.bytes.css / 1024),
    imgKB: Math.round(r.bytes.image / 1024),
    fontKB: Math.round(r.bytes.font / 1024),
    consoleErrors: r.consoleErrors.length,
    failedRequests: r.failedRequests.length,
    navError: r.navError,
  });
}
