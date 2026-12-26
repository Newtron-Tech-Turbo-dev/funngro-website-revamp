import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const OUT = path.join(process.cwd(), 'research', 'screens');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'sections'), { recursive: true });
const base = 'http://127.0.0.1:4173';
const exe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: exe });
const report = [];

async function capture(name, pathname, viewport, opts = {}) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    reducedMotion: opts.reducedMotion || 'no-preference',
    hasTouch: viewport.width < 768,
    isMobile: false,
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  await page.goto(base + pathname, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, `${name}-hero.png`) });
  await page.screenshot({ path: path.join(OUT, `${name}-full.png`), fullPage: true });

  // Section-level captures for design review (scroll each section into view first).
  if (opts.sections) {
    const handles = await page.locator('main > section, footer').all();
    let index = 0;
    for (const handle of handles) {
      const id = (await handle.getAttribute('id')) || (await handle.getAttribute('aria-label')) || (await handle.evaluate((el) => el.tagName.toLowerCase()));
      const slug = String(id).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || `block-${index}`;
      await handle.scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
      await handle.screenshot({ path: path.join(OUT, 'sections', `${name}-${String(index).padStart(2, '0')}-${slug}.png`) });
      index += 1;
    }
  }

  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  }));
  report.push({ name, pathname, viewport, metrics, errors });
  await context.close();
}

for (const [name, pathname] of [
  ['company', '/'],
  ['teen', '/teen'],
]) {
  await capture(`${name}-desktop`, pathname, { width: 1440, height: 900 }, { sections: true });
  await capture(`${name}-laptop`, pathname, { width: 1024, height: 768 });
  await capture(`${name}-tablet`, pathname, { width: 768, height: 1024 });
  await capture(`${name}-mobile`, pathname, { width: 390, height: 844 });
  await capture(`${name}-mobile-small`, pathname, { width: 320, height: 640 });
}

// Mobile menu open state for both pages.
for (const [name, pathname] of [
  ['company', '/'],
  ['teen', '/teen'],
]) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = await context.newPage();
  await page.goto(base + pathname, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.waitForFunction(() => {
    const dialog = document.querySelector('[role="dialog"]');
    return Boolean(dialog) && Number(getComputedStyle(dialog.parentElement).opacity) > 0.99;
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `${name}-mobile-menu.png`) });
  await context.close();
}

console.log(JSON.stringify(report, null, 2));
await browser.close();
