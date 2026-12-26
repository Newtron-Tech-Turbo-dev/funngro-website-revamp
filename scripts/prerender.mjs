import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderSeoHead } from '../src/seo/head.js';
import { renderRobots, renderSitemap, resolveSiteUrl } from './site-files.mjs';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const HEAD_MARKER = '<!--app-head-->';
const HTML_MARKER = '<!--app-html-->';

const ROUTES = [
  { path: '/', outFile: path.join('dist', 'index.html'), label: 'Company' },
  {
    path: '/teen',
    outFile: path.join('dist', 'teen', 'index.html'),
    // Also emitted as dist/teen.html so static servers that resolve clean URLs
    // (including `vite preview`) serve the prerendered page at `/teen`.
    aliasFile: path.join('dist', 'teen.html'),
    label: 'Teen',
  },
];

function fail(message) {
  console.error(`\n[prerender] ${message}`);
  process.exit(1);
}

const templatePath = path.join(DIST_DIR, 'index.html');
if (!fs.existsSync(templatePath)) {
  fail('dist/index.html was not found. Run the client build first.');
}
if (!fs.existsSync(SSR_DIR)) {
  fail('dist-ssr was not found. Run the SSR build first.');
}

const entryFile = fs
  .readdirSync(SSR_DIR)
  .find((file) => file.startsWith('entry-server') && file.endsWith('.js'));
if (!entryFile) {
  fail('Could not find an SSR entry (entry-server*.js) inside dist-ssr.');
}

const template = fs.readFileSync(templatePath, 'utf8');
for (const marker of [HEAD_MARKER, HTML_MARKER]) {
  if (!template.includes(marker)) {
    fail(
      `The built dist/index.html no longer contains the ${marker} placeholder. ` +
        'Check index.html and the Vite HTML build before deploying.',
    );
  }
}

const siteUrl = resolveSiteUrl('production', ROOT);
const entryUrl = `${pathToFileURL(path.join(SSR_DIR, entryFile)).href}?t=${Date.now()}`;
const { render } = await import(entryUrl);

const results = [];

for (const route of ROUTES) {
  const { html, seo } = render(route.path, siteUrl);
  if (!html || html.length < 2000) {
    fail(`SSR output for ${route.path} looks empty (${html?.length ?? 0} chars).`);
  }

  const head = renderSeoHead(seo);
  if (head.includes(HEAD_MARKER) || html.includes(HTML_MARKER)) {
    fail(`Markers collided with rendered content for ${route.path}.`);
  }

  const documentHtml = template
    .replace(HEAD_MARKER, () => head)
    .replace(HTML_MARKER, () => html);

  const outPath = path.join(ROOT, route.outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, documentHtml, 'utf8');
  if (route.aliasFile) {
    fs.writeFileSync(path.join(ROOT, route.aliasFile), documentHtml, 'utf8');
  }

  results.push({
    label: route.label,
    path: route.path,
    file: route.outFile,
    title: seo.title,
    canonical: seo.canonical,
    htmlChars: html.length,
    documentBytes: Buffer.byteLength(documentHtml, 'utf8'),
  });
}

// Re-write crawler files with the same resolved origin and build date.
fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), renderRobots(siteUrl), 'utf8');
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), renderSitemap(siteUrl), 'utf8');

// The SSR bundle is a build-time artefact only; deployment uses dist/.
fs.rmSync(SSR_DIR, { recursive: true, force: true });

console.log(`\n[prerender] Site URL: ${siteUrl}`);
for (const result of results) {
  console.log(
    `[prerender] ${result.label.padEnd(7)} ${result.path.padEnd(5)} → ${result.file} ` +
      `(${result.documentBytes.toLocaleString('en-US')} bytes, root HTML ${result.htmlChars.toLocaleString('en-US')} chars)`,
  );
}
console.log('[prerender] robots.txt + sitemap.xml written. SSR bundle removed.');
