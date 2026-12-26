import { test, expect } from '@playwright/test';
import { getSeo } from '../src/seo/metadata.js';
import { COMPANY_FAQS } from '../src/data/company.js';
import { TEEN_FAQS } from '../src/data/teen.js';
import { SHARK_TANK_VIDEO, STORE_LINKS } from '../src/data/site.js';
import { resolveSiteUrl } from '../scripts/site-files.mjs';

const SITE_URL = resolveSiteUrl('production', process.cwd());
const COMPANY = getSeo('/', SITE_URL);
const TEEN = getSeo('/teen', SITE_URL);

const PAGES = [
  {
    key: 'company',
    path: '/',
    seo: COMPANY,
    faqs: COMPANY_FAQS,
    h1: 'Young India doesn’t just scroll.',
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
  },
  {
    key: 'teen',
    path: '/teen',
    seo: TEEN,
    faqs: TEEN_FAQS,
    h1: 'Earn from real brand projects.',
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
  },
];

/** Collects console errors, uncaught page errors and failed same-origin requests. */
function watchForErrors(page) {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console.error: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('requestfailed', (request) => {
    const reason = request.failure()?.errorText ?? '';
    if (/ERR_ABORTED|NS_BINDING_ABORTED/.test(reason)) return;
    const url = request.url();
    // Ignore third-party embed noise (YouTube iframe internals); our own assets must load.
    if (/^https?:\/\/127\.0\.0\.1/.test(url) || url.startsWith('/')) {
      errors.push(`requestfailed: ${url} (${reason})`);
    }
  });
  return errors;
}

async function readHead(page) {
  return page.evaluate(() => {
    const meta = (selector) => document.head.querySelector(selector)?.getAttribute('content') ?? null;
    const jsonLd = [...document.head.querySelectorAll('script[type="application/ld+json"]')].map(
      (node) => {
        try {
          return JSON.parse(node.textContent);
        } catch {
          return null;
        }
      },
    );
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      canonical: document.head.querySelector('link[rel="canonical"]')?.getAttribute('href'),
      ogTitle: meta('meta[property="og:title"]'),
      ogUrl: meta('meta[property="og:url"]'),
      ogImage: meta('meta[property="og:image"]'),
      twitterTitle: meta('meta[name="twitter:title"]'),
      canonicalCount: document.head.querySelectorAll('link[rel="canonical"]').length,
      jsonLdCount: document.head.querySelectorAll('script[type="application/ld+json"]').length,
      jsonLd,
    };
  });
}

function expectHeadToMatch(head, seo) {
  expect(head.title).toBe(seo.title);
  expect(head.description).toBe(seo.description);
  expect(head.canonical).toBe(seo.canonical);
  expect(head.canonicalCount).toBe(1);
  expect(head.ogTitle).toBe(seo.title);
  expect(head.ogUrl).toBe(seo.canonical);
  expect(head.ogImage).toBe(seo.image);
  expect(head.twitterTitle).toBe(seo.title);
  expect(head.jsonLdCount).toBe(1);
  expect(head.jsonLd.filter(Boolean)).toHaveLength(1);
  const graph = head.jsonLd.find(Boolean)?.['@graph'] ?? [];
  const pageNode = graph.find((node) => node['@type'] === 'WebPage');
  expect(pageNode?.url).toBe(seo.canonical);
  expect(JSON.stringify(head.jsonLd)).not.toContain('SearchAction');
}

async function topOf(page, selector) {
  return page.locator(selector).evaluate((element) => element.getBoundingClientRect().top);
}

async function expectSectionAtTop(page, selector) {
  // `scroll-margin-top` is 5.75rem (92px); the smooth scroll needs a moment to settle.
  await expect
    .poll(async () => Math.round(await topOf(page, selector)), { timeout: 5_000 })
    .toBeGreaterThanOrEqual(0);
  await expect
    .poll(async () => Math.round(await topOf(page, selector)), { timeout: 5_000 })
    .toBeLessThanOrEqual(170);
}

test.describe('Page metadata, content and structure', () => {
  for (const spec of PAGES) {
    test(`${spec.key}: head tags, single H1 and expected sections`, async ({ page }) => {
      const errors = watchForErrors(page);
      const response = await page.goto(spec.path, { waitUntil: 'load' });
      expect(response?.status()).toBe(200);

      const head = await readHead(page);
      expectHeadToMatch(head, spec.seo);

      // Exactly one H1, and it is the hero headline.
      const h1s = page.locator('h1');
      await expect(h1s).toHaveCount(1);
      await expect(h1s.first()).toContainText(spec.h1);

      // All key sections exist and are visible.
      for (const id of spec.sectionIds) {
        await expect(page.locator(`#${id}`)).toBeVisible();
      }

      // Landmarks.
      await expect(page.locator('header')).toHaveCount(1);
      await expect(page.locator('main#main-content')).toHaveCount(1);
      await expect(page.locator('footer')).toHaveCount(1);

      // 404-fodder: no placeholder copy leaked into the rendered page.
      const text = await page.locator('body').innerText();
      expect(text).not.toMatch(/\b(lorem ipsum|coming soon|TODO|FIXME|undefined|NaN)\b/i);

      // Structured data includes all FAQ entries for this page.
      const graph = head.jsonLd.find(Boolean)['@graph'];
      const faqNode = graph.find((node) => node['@type'] === 'FAQPage');
      expect(faqNode.mainEntity).toHaveLength(spec.faqs.length);
      expect(faqNode.mainEntity[0].name).toBe(spec.faqs[0].question);

      // Breadcrumbs only on the nested Teen page.
      expect(graph.some((node) => node['@type'] === 'BreadcrumbList')).toBe(spec.expectBreadcrumb);

      expect(errors).toEqual([]);
    });
  }
});

test.describe('Interactive behaviour', () => {
  for (const spec of PAGES) {
    test(`${spec.key}: FAQ accordion opens one answer at a time (mouse + keyboard)`, async ({
      page,
    }) => {
      const errors = watchForErrors(page);
      await page.goto(spec.path, { waitUntil: 'load' });

      const triggers = page.locator('#faq h3 > button[aria-expanded]');
      const regions = page.locator('#faq [role="region"]');
      await expect(triggers).toHaveCount(spec.faqs.length);

      // First item is open by default; the rest are closed.
      await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'true');
      await expect(regions.nth(0)).toHaveAttribute('aria-hidden', 'false');
      await expect(regions.nth(1)).toHaveAttribute('aria-hidden', 'true');

      // Closing the first item collapses its region.
      await triggers.nth(0).click();
      await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'false');
      await expect(regions.nth(0)).toHaveAttribute('aria-hidden', 'true');

      // Opening the second item reveals its answer and keeps the first closed.
      await triggers.nth(1).click();
      await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');
      await expect(triggers.nth(0)).toHaveAttribute('aria-expanded', 'false');
      await expect(regions.nth(1)).toHaveAttribute('aria-hidden', 'false');
      await expect(regions.nth(1)).toContainText(spec.faqs[1].answer.slice(0, 48));

      // Every panel is linked to its trigger for assistive technology.
      for (let index = 0; index < spec.faqs.length; index += 1) {
        const controls = await triggers.nth(index).getAttribute('aria-controls');
        await expect(regions.nth(index)).toHaveAttribute('id', controls);
        await expect(regions.nth(index)).toHaveAttribute(
          'aria-labelledby',
          await triggers.nth(index).getAttribute('id'),
        );
      }

      // Keyboard: Enter closes, Space re-opens.
      await triggers.nth(1).focus();
      await page.keyboard.press('Enter');
      await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'false');
      await page.keyboard.press('Space');
      await expect(triggers.nth(1)).toHaveAttribute('aria-expanded', 'true');

      expect(errors).toEqual([]);
    });
  }

  test('company: primary nav anchors scroll to their sections', async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto('/', { waitUntil: 'load' });
    const nav = page.getByRole('navigation', { name: 'Primary', exact: true });

    await nav.getByRole('link', { name: 'How it works', exact: true }).click();
    await expect(page).toHaveURL(/\/#how-it-works$/);
    await expectSectionAtTop(page, '#how-it-works');

    await nav.getByRole('link', { name: 'FAQ', exact: true }).click();
    await expect(page).toHaveURL(/\/#faq$/);
    await expectSectionAtTop(page, '#faq');

    await nav.getByRole('link', { name: 'Why Funngro', exact: true }).click();
    await expect(page).toHaveURL(/\/#features$/);
    await expectSectionAtTop(page, '#features');

    expect(errors).toEqual([]);
  });

  test('company: Shark Tank pitch is embedded from the no-cookie domain and lazy-loaded', async ({
    page,
  }) => {
    const errors = watchForErrors(page);
    await page.goto('/', { waitUntil: 'load' });

    const iframes = page.locator('iframe');
    await expect(iframes).toHaveCount(1);
    const frame = iframes.first();
    await expect(frame).toHaveAttribute('src', SHARK_TANK_VIDEO.embedUrl);
    await expect(frame).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/sGysgwm02YY/);
    await expect(frame).toHaveAttribute('title', /Shark Tank India Season 2/);
    await expect(frame).toHaveAttribute('loading', 'lazy');
    await expect(frame).toHaveAttribute('allowfullscreen', '');

    const watchLink = page.locator('#shark-tank a', { hasText: 'Watch on YouTube' });
    await expect(watchLink).toHaveAttribute('href', 'https://youtu.be/sGysgwm02YY');
    await expect(watchLink).toHaveAttribute('target', '_blank');
    await expect(watchLink).toHaveAttribute('rel', /noopener/);
    await expect(watchLink).toHaveAttribute('rel', /noreferrer/);

    // The section is reachable from the footer.
    await expect(page.locator('footer a[href="#shark-tank"]')).toHaveCount(1);

    expect(errors).toEqual([]);
  });

  test('teen: no embedded video, store links resolve to the real app listings', async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto('/teen', { waitUntil: 'load' });

    await expect(page.locator('iframe')).toHaveCount(0);

    const playLinks = page.locator(`a[href="${STORE_LINKS.playStore}"]`);
    const appLinks = page.locator(`a[href="${STORE_LINKS.appStore}"]`);
    expect(await playLinks.count()).toBeGreaterThanOrEqual(2);
    expect(await appLinks.count()).toBeGreaterThanOrEqual(2);

    // The getting-started section and the final CTA both offer the store buttons.
    for (const label of [
      'Get it on Google Play — download Funngro (opens in a new tab)',
      'Download on the App Store — get Funngro (opens in a new tab)',
    ]) {
      const buttons = page.getByRole('link', { name: label });
      const expectedHref =
        label.includes('Google Play') ? STORE_LINKS.playStore : STORE_LINKS.appStore;
      expect(await buttons.count()).toBeGreaterThanOrEqual(2);
      for (const button of await buttons.all()) {
        await expect(button).toHaveAttribute('href', expectedHref);
        await expect(button).toHaveAttribute('target', '_blank');
        await expect(button).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
    await expect(page.locator('#get-started').getByRole('link', { name: /Google Play/ })).toHaveAttribute(
      'href',
      STORE_LINKS.playStore,
    );

    // No dead links anywhere on the page.
    const hrefs = await page.locator('a').evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute('href')),
    );
    for (const href of hrefs) {
      expect(href).toBeTruthy();
      expect(href).not.toBe('#');
      expect(href).not.toMatch(/^javascript:/i);
    }

    expect(errors).toEqual([]);
  });

  test('client-side navigation swaps page, content and head metadata', async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto('/', { waitUntil: 'load' });
    expectHeadToMatch(await readHead(page), COMPANY);

    await page
      .getByRole('navigation', { name: 'Primary', exact: true })
      .getByRole('link', { name: 'For teens', exact: true })
      .click();

    await expect(page).toHaveURL(/\/teen$/);
    await expect(page.locator('h1')).toContainText('Earn from real brand projects.');
    await expect.poll(async () => (await readHead(page)).title).toBe(TEEN.title);
    expectHeadToMatch(await readHead(page), TEEN);
    // A fresh route starts at the top of the page, with the hero in view.
    await expect.poll(async () => Math.round(await page.evaluate(() => window.scrollY))).toBe(0);
    await expect(page.locator('h1')).toBeInViewport();

    // And back to the Company page.
    await page
      .getByRole('navigation', { name: 'Primary', exact: true })
      .getByRole('link', { name: 'For brands', exact: true })
      .click();

    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('h1')).toContainText('Young India doesn’t just scroll.');
    await expect.poll(async () => (await readHead(page)).title).toBe(COMPANY.title);
    expectHeadToMatch(await readHead(page), COMPANY);

    expect(errors).toEqual([]);
  });

  test('footer cross-page hash link lands on the Teen section', async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto('/', { waitUntil: 'load' });

    await page.locator('footer a[href="/teen#why-funngro"]').click();
    await expect(page).toHaveURL(/\/teen#why-funngro$/);
    await expect.poll(async () => (await readHead(page)).title).toBe(TEEN.title);
    await expect(page.locator('#why-funngro')).toBeVisible();
    await expectSectionAtTop(page, '#why-funngro');

    // Reverse direction: Teen footer → Company FAQ.
    await page.locator('footer a[href="/#faq"]').click();
    await expect(page).toHaveURL(/\/#faq$/);
    await expect.poll(async () => (await readHead(page)).title).toBe(COMPANY.title);
    await expectSectionAtTop(page, '#faq');

    expect(errors).toEqual([]);
  });

  test('redirects: /company and unknown paths land on the Company home', async ({ page }) => {
    const errors = watchForErrors(page);

    await page.goto('/company', { waitUntil: 'load' });
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('h1')).toContainText('Young India doesn’t just scroll.');
    expectHeadToMatch(await readHead(page), COMPANY);

    await page.goto('/this-page-does-not-exist', { waitUntil: 'load' });
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('h1')).toContainText('Young India doesn’t just scroll.');
    expectHeadToMatch(await readHead(page), COMPANY);

    // /teen keeps working after redirects, and its URL aliases resolve to /teen.
    await page.goto('/teen', { waitUntil: 'load' });
    await expect(page.locator('h1')).toContainText('Earn from real brand projects.');
    expectHeadToMatch(await readHead(page), TEEN);

    for (const alias of ['/teen/', '/teen.html', '/teen/index.html']) {
      await page.goto(alias, { waitUntil: 'load' });
      await expect(page, `alias ${alias}`).toHaveURL(/\/teen$/);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toContainText('Earn from real brand projects.');
      await expect(page.locator('header')).toHaveCount(1);
      expectHeadToMatch(await readHead(page), TEEN);
    }

    expect(errors).toEqual([]);
  });

  test('skip link is the first tab stop and jumps to main content', async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto('/teen', { waitUntil: 'load' });
    await page.evaluate(() => window.scrollTo(0, 0));

    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => ({
      text: document.activeElement?.textContent?.trim(),
      href: document.activeElement?.getAttribute('href'),
    }));
    expect(focused).toEqual({ text: 'Skip to main content', href: '#main-content' });

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main-content$/);
    await expect
      .poll(async () => Math.round((await page.locator('main').boundingBox()).y))
      .toBeLessThan(200);

    expect(errors).toEqual([]);
  });
});

test.describe('Responsive layout', () => {
  test('mobile navigation dialog: focus handling, Escape and anchor/route links', async ({
    page,
  }) => {
    const errors = watchForErrors(page);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'load' });

    const trigger = page.getByRole('button', { name: 'Open navigation menu' });
    const dialog = page.getByRole('dialog', { name: 'Site navigation' });

    await expect(trigger).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Primary', exact: true })).toBeHidden();

    // Open: dialog appears, focus moves into it, page scroll locks and #root becomes inert.
    await trigger.click();
    await expect(dialog).toBeVisible();
    // Regression guard: the dialog must actually be painted. With framer-motion's
    // lightweight `m` components this requires <LazyMotion> in App.jsx; without
    // it the enter animation never runs and the overlay stays at opacity 0.
    await expect
      .poll(async () =>
        dialog.evaluate((element) => Number(getComputedStyle(element.parentElement).opacity)),
      )
      .toBeGreaterThan(0.95);
    await expect
      .poll(async () => Math.round(await dialog.evaluate((element) => element.getBoundingClientRect().top)))
      .toBe(0);
    await expect(page.getByRole('button', { name: 'Close navigation menu' })).toBeFocused();
    const openedState = await page.evaluate(() => ({
      overflow: document.body.style.overflow,
      rootInert: document.getElementById('root')?.hasAttribute('inert'),
    }));
    expect(openedState).toEqual({ overflow: 'hidden', rootInert: true });

    // Tab stays trapped inside the dialog.
    for (let index = 0; index < 12; index += 1) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() =>
        document.getElementById('mobile-navigation')?.contains(document.activeElement),
      );
      expect(inside).toBe(true);
    }

    // Escape closes, restores scroll and returns focus to the trigger.
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    const closedState = await page.evaluate(() => ({
      overflow: document.body.style.overflow,
      rootInert: document.getElementById('root')?.hasAttribute('inert'),
    }));
    expect(closedState).toEqual({ overflow: '', rootInert: false });

    // Anchor link: closes the dialog and scrolls to the section.
    await trigger.click();
    await expect(dialog).toBeVisible();
    await dialog.locator('a[href="#how-it-works"]').click();
    await expect(dialog).toHaveCount(0);
    await expect(page).toHaveURL(/#how-it-works$/);
    await expectSectionAtTop(page, '#how-it-works');

    // Route link: navigates to /teen and updates the head.
    await trigger.click();
    await expect(dialog).toBeVisible();
    await dialog.locator('a[href="/teen"]').click();
    await expect(page).toHaveURL(/\/teen$/);
    await expect(dialog).toHaveCount(0);
    await expect(page.locator('h1')).toContainText('Earn from real brand projects.');
    await expect.poll(async () => (await readHead(page)).title).toBe(TEEN.title);

    expect(errors).toEqual([]);
  });

  test('header fits without overlap at 1024px on both pages', async ({ page }) => {
    const errors = watchForErrors(page);
    await page.setViewportSize({ width: 1024, height: 768 });

    for (const spec of PAGES) {
      await page.goto(spec.path, { waitUntil: 'load' });
      const nav = page.getByRole('navigation', { name: 'Primary', exact: true });
      await expect(nav).toBeVisible();
      await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeHidden();

      const boxes = await page.evaluate(() => {
        const rect = (el) => {
          const box = el.getBoundingClientRect();
          return { left: box.left, right: box.right, width: box.width };
        };
        const header = document.querySelector('header');
        const logo = header.querySelector('a[href="/"]');
        const primary = header.querySelector('nav[aria-label="Primary"]');
        const cta = primary.nextElementSibling.querySelector('a');
        const links = [...primary.querySelectorAll('a')];
        return {
          logo: rect(logo),
          nav: rect(primary),
          cta: cta ? rect(cta) : null,
          links: links.map(rect),
          viewport: window.innerWidth,
        };
      });

      expect(boxes.nav.left).toBeGreaterThanOrEqual(boxes.logo.right - 1);
      expect(boxes.cta).not.toBeNull();
      expect(boxes.nav.right).toBeLessThanOrEqual(boxes.cta.left + 1);
      expect(boxes.cta.right).toBeLessThanOrEqual(boxes.viewport - 20);
      // Nav links all sit on one line (no wrapping into a second row).
      const tops = await nav.locator('a').evaluateAll((links) =>
        links.map((link) => Math.round(link.getBoundingClientRect().top)),
      );
      expect(new Set(tops).size).toBe(1);
    }

    expect(errors).toEqual([]);
  });

  const WIDTHS = [320, 360, 390, 414, 768, 1024, 1280, 1440, 1920];

  for (const spec of PAGES) {
    test(`${spec.key}: no horizontal overflow or clipped text at 320–1920px`, async ({
      browser,
    }) => {
      for (const width of WIDTHS) {
        const context = await browser.newContext({
          viewport: { width, height: 900 },
          hasTouch: width < 768,
        });
        const page = await context.newPage();
        const errors = watchForErrors(page);
        await page.goto(spec.path, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);

        const result = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          const leaks = [];
          const isClipped = (element) => {
            let node = element.parentElement;
            while (node && node !== document.documentElement) {
              const style = getComputedStyle(node);
              const clipsX = /(hidden|clip|auto|scroll)/.test(style.overflowX);
              if (clipsX && node.getBoundingClientRect().width <= vw + 1) return true;
              node = node.parentElement;
            }
            return false;
          };
          for (const element of document.querySelectorAll('body *')) {
            if (element.closest('.sr-only')) continue;
            const box = element.getBoundingClientRect();
            if (box.width === 0 || box.height === 0) continue;
            if (box.right > vw + 1 || box.left < -1) {
              if (!isClipped(element)) {
                leaks.push(
                  `${element.tagName.toLowerCase()}.${String(element.className).slice(0, 70)} [${Math.round(box.left)}..${Math.round(box.right)}]`,
                );
              }
            }
          }
          const header = document.querySelector('header');
          const headerBox = header.getBoundingClientRect();
          const headerContent = header.querySelector('.container-page');
          return {
            viewport: vw,
            scrollWidth: document.documentElement.scrollWidth,
            bodyScrollWidth: document.body.scrollWidth,
            leaks: leaks.slice(0, 10),
            headerHeight: Math.round(headerBox.height),
            headerOverflow: headerContent.scrollWidth - headerContent.clientWidth,
          };
        });

        expect(result.scrollWidth, `document scrollWidth at ${width}px`).toBeLessThanOrEqual(
          result.viewport,
        );
        expect(result.bodyScrollWidth, `body scrollWidth at ${width}px`).toBeLessThanOrEqual(
          result.viewport,
        );
        expect(result.leaks, `elements escaping the viewport at ${width}px`).toEqual([]);
        expect(result.headerOverflow, `header content overflow at ${width}px`).toBeLessThanOrEqual(0);
        expect(errors, `console errors at ${width}px`).toEqual([]);

        await context.close();
      }
    });
  }
});

test.describe('Accessibility and motion preferences', () => {
  for (const spec of PAGES) {
    test(`${spec.key}: images, buttons and links have accessible names; heading levels don't skip`, async ({
      page,
    }) => {
      const errors = watchForErrors(page);
      await page.goto(spec.path, { waitUntil: 'load' });

      const report = await page.evaluate(() => {
        const accessibleName = (element) => {
          const label = element.getAttribute('aria-label');
          if (label && label.trim()) return label.trim();
          const labelledBy = element.getAttribute('aria-labelledby');
          if (labelledBy) {
            const text = labelledBy
              .split(/\s+/)
              .map((id) => document.getElementById(id)?.textContent ?? '')
              .join(' ')
              .trim();
            if (text) return text;
          }
          const text = (element.innerText || element.textContent || '').trim();
          if (text) return text;
          const image = element.querySelector('img[alt]');
          return image?.getAttribute('alt')?.trim() ?? '';
        };

        const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].map((heading) => ({
          level: Number(heading.tagName[1]),
          text: heading.textContent.replace(/\s+/g, ' ').trim().slice(0, 70),
        }));
        const jumps = [];
        for (let index = 1; index < headings.length; index += 1) {
          if (headings[index].level - headings[index - 1].level > 1) {
            jumps.push(`${headings[index - 1].text} (h${headings[index - 1].level}) → ${headings[index].text} (h${headings[index].level})`);
          }
        }

        const images = [...document.querySelectorAll('img')].map((image) => ({
          src: image.getAttribute('src'),
          alt: image.getAttribute('alt'),
          width: image.getAttribute('width'),
          height: image.getAttribute('height'),
          loading: image.getAttribute('loading'),
          naturalWidth: image.naturalWidth,
        }));

        return {
          headingLevels: headings.map((heading) => heading.level),
          h1Count: headings.filter((heading) => heading.level === 1).length,
          jumps,
          images,
          unnamedButtons: [...document.querySelectorAll('button')]
            .filter((button) => !accessibleName(button))
            .map((button) => button.outerHTML.slice(0, 80)),
          unnamedLinks: [...document.querySelectorAll('a')]
            .filter((link) => !accessibleName(link))
            .map((link) => link.outerHTML.slice(0, 80)),
          duplicateIds: (() => {
            const seen = new Set();
            const duplicates = [];
            for (const element of document.querySelectorAll('[id]')) {
              if (seen.has(element.id)) duplicates.push(element.id);
              seen.add(element.id);
            }
            return duplicates;
          })(),
          iframeTitles: [...document.querySelectorAll('iframe')].map((frame) => frame.getAttribute('title')),
          focusedOutline: (() => {
            const firstNavLink = document.querySelector('header nav a');
            firstNavLink.focus();
            const style = getComputedStyle(firstNavLink);
            return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
          })(),
        };
      });

      expect(report.h1Count).toBe(1);
      expect(report.jumps).toEqual([]);
      expect(report.unnamedButtons).toEqual([]);
      expect(report.unnamedLinks).toEqual([]);
      expect(report.duplicateIds).toEqual([]);
      for (const frameTitle of report.iframeTitles) {
        expect(frameTitle?.length ?? 0).toBeGreaterThan(20);
      }

      // Illustrations: descriptive alt, explicit size (prevents CLS) and lazy loading.
      for (const image of report.images) {
        expect(image.alt, `alt text for ${image.src}`).toBeTruthy();
        expect(image.width, `width for ${image.src}`).toBeTruthy();
        expect(image.height, `height for ${image.src}`).toBeTruthy();
        if (image.src?.startsWith('/images/')) {
          expect(image.loading, `${image.src} should be lazy`).toBe('lazy');
          // Lazy images only load once they are near the viewport — scroll to them first.
          const img = page.locator(`img[src="${image.src}"]`).first();
          await img.scrollIntoViewIfNeeded();
          await expect
            .poll(async () => img.evaluate((element) => element.naturalWidth), {
              message: `${image.src} failed to load`,
            })
            .toBeGreaterThan(0);
        } else {
          expect(image.naturalWidth, `${image.src} failed to load`).toBeGreaterThan(0);
        }
      }
      expect(report.images.some((image) => image.src === '/images/company-collab.svg' || image.src === '/images/teen-journey.svg')).toBe(true);

      // Keyboard focus is clearly visible.
      expect(report.focusedOutline.outlineStyle).not.toBe('none');
      expect(parseFloat(report.focusedOutline.outlineWidth)).toBeGreaterThanOrEqual(2);

      expect(errors).toEqual([]);
    });

    test(`${spec.key}: reduced motion keeps all content visible and stops the marquee`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      const errors = watchForErrors(page);
      await page.goto(spec.path, { waitUntil: 'load' });

      const state = await page.evaluate(() => {
        const duplicate = document.querySelector('.marquee-dup');
        const control = document.querySelector('.motion-control');
        const track = document.querySelector('.marquee-track');
        const list = document.querySelector('.marquee-list');
        const visibleSections = [...document.querySelectorAll('main section')].map((section) => {
          const style = getComputedStyle(section);
          return { id: section.id || section.getAttribute('aria-label'), opacity: style.opacity, display: style.display };
        });
        const revealNodes = [...document.querySelectorAll('main section h2')].map((heading) => {
          let node = heading;
          let minOpacity = 1;
          while (node && node.tagName !== 'SECTION') {
            const value = parseFloat(getComputedStyle(node).opacity);
            minOpacity = Math.min(minOpacity, value);
            node = node.parentElement;
          }
          return minOpacity;
        });
        return {
          duplicateDisplay: duplicate ? getComputedStyle(duplicate).display : null,
          controlDisplay: control ? getComputedStyle(control).display : null,
          animationName: track ? getComputedStyle(track).animationName : null,
          listRight: list?.getBoundingClientRect().right ?? 0,
          viewport: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          hiddenSections: visibleSections.filter((section) => section.opacity !== '1' || section.display === 'none'),
          minHeadingOpacity: Math.min(...revealNodes),
          h2Count: revealNodes.length,
        };
      });

      expect(state.duplicateDisplay).toBe('none');
      expect(state.controlDisplay).toBe('none');
      expect(state.animationName).toBe('none');
      expect(state.listRight).toBeLessThanOrEqual(state.viewport + 1);
      expect(state.scrollWidth).toBeLessThanOrEqual(state.viewport);
      expect(state.hiddenSections).toEqual([]);
      expect(state.h2Count).toBeGreaterThanOrEqual(5);
      expect(state.minHeadingOpacity).toBe(1);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('#faq')).toBeVisible();
      expect(errors).toEqual([]);
      await context.close();
    });
  }
});
