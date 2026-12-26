import fs from 'node:fs';
import { chromium } from '@playwright/test';

const base = 'http://127.0.0.1:4173';
const exe = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = await chromium.launch({ executablePath: exe });
const logs = [];

for (const pathname of ['/', '/teen', '/company', '/does-not-exist', '/teen/', '/teen.html', '/teen/index.html', '/index.html']) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      logs.push(`[${pathname}] console.${msg.type()}: ${msg.text().slice(0, 500)}`);
    }
  });
  page.on('pageerror', (err) => logs.push(`[${pathname}] pageerror: ${err.message.slice(0, 500)}`));
  await page.goto(base + pathname, { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  // interact: open FAQ accordion item
  const trigger = page.locator('button[aria-expanded]').filter({ hasText: /./ }).nth(0);
  if (await trigger.count()) {
    await trigger.click({ timeout: 3000 }).catch(() => {});
    await page.waitForTimeout(300);
  }
  logs.push(`[${pathname}] done → ${page.url()}`);
  await context.close();
}

fs.writeFileSync('research/hydration-log.txt', logs.join('\n'));
console.log(logs.join('\n'));
await browser.close();
