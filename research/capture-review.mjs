import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const OUT = path.join(process.cwd(), 'research', 'screens');
fs.mkdirSync(OUT, { recursive: true });
const base = 'http://127.0.0.1:4173';
const exe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: exe });

async function inspect(pathname, width, height, name, opts = {}) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: opts.reducedMotion || 'no-preference',
    hasTouch: width < 768,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('requestfailed', (req) => {
    if (!/ERR_ABORTED/.test(req.failure()?.errorText || '')) {
      errors.push(`requestfailed: ${req.url()} ${req.failure()?.errorText}`);
    }
  });
  const response = await page.goto(base + pathname, { waitUntil: 'load' });
  await page.waitForTimeout(700);
  const info = await page.evaluate(() => {
    const de = document.documentElement;
    const h1 = document.querySelector('h1');
    const header = document.querySelector('header');
    const navVisible = header
      ? [...header.querySelectorAll('nav a, a')].filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.top < 120;
        }).map((el) => `${el.textContent.trim()}=${Math.round(el.getBoundingClientRect().left)}-${Math.round(el.getBoundingClientRect().right)}`)
      : [];
    return {
      url: location.pathname + location.search + location.hash,
      finalUrl: location.href,
      title: document.title,
      h1: h1?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 80),
      scrollW: de.scrollWidth,
      clientW: de.clientWidth,
      bodyScrollW: document.body.scrollWidth,
      docHeight: de.scrollHeight,
      topButtons: navVisible,
    };
  });
  const fullPath = path.join(OUT, `${name}-full.png`);
  await page.screenshot({ path: fullPath, fullPage: true });
  // First viewport screenshot
  await page.screenshot({ path: path.join(OUT, `${name}-hero.png`) });
  await context.close();
  return { status: response?.status(), info, errors };
}

const results = {};
for (const [name, pathname, w, h] of [
  ['company-desktop', '/', 1440, 900],
  ['teen-desktop', '/teen', 1440, 900],
  ['company-mobile', '/', 390, 844],
  ['teen-mobile', '/teen', 390, 844],
]) {
  results[name] = await inspect(pathname, w, h, name);
}

const overflow = {};
for (const pathname of ['/', '/teen']) {
  overflow[pathname] = {};
  for (const w of [320, 360, 390, 414, 768, 1024, 1280]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 800 } });
    const page = await ctx.newPage();
    await page.goto(base + pathname, { waitUntil: 'load' });
    await page.waitForTimeout(250);
    const data = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      bodyScrollW: document.body.scrollWidth,
    }));
    overflow[pathname][w] = data;
    if (w === 1024) {
      await page.screenshot({ path: path.join(OUT, `${pathname === '/' ? 'company' : 'teen'}-1024.png`) });
    }
    await ctx.close();
  }
}

// Probe redirects/trailing slash
const probeCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
for (const p of ['/company', '/teen/', '/nope-xyz', '/teen']) {
  const page = await probeCtx.newPage();
  await page.goto(base + p, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  console.log('PROBE', p, '=>', page.url(), '|', await page.title());
  await page.close();
}
await probeCtx.close();

console.log(JSON.stringify({ results, overflow }, null, 2));
await browser.close();
