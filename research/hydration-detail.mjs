import fs from 'node:fs';
import { chromium } from '@playwright/test';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
});
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const lines = [];
page.on('console', (msg) => {
  lines.push(`--- console.${msg.type()} ---\n${msg.text()}`);
});
page.on('pageerror', (err) => {
  lines.push(`--- pageerror ---\n${err.stack || err.message}`);
});
await page.goto('http://127.0.0.1:4173/teen', { waitUntil: 'load' });
await page.waitForTimeout(1500);
fs.writeFileSync('research/hydration-teen.txt', lines.join('\n\n'));
console.log(`wrote ${lines.length} entries`);
await browser.close();
