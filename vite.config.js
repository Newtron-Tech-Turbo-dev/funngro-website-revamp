import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { getSeo } from './src/seo/metadata.js';
import { renderSeoHead } from './src/seo/head.js';
import {
  normalizeSiteUrl,
  renderRobots,
  renderSitemap,
  resolveSiteUrl,
} from './scripts/site-files.mjs';

function funngroSeoPlugin(siteUrl) {
  let outDir = '';
  let isSsrBuild = false;

  return {
    name: 'funngro-seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      isSsrBuild = Boolean(config.build.ssr);
    },
    configureServer(server) {
      // Serve generated SEO files in dev so local checks match production.
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        if (pathname === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(renderRobots(siteUrl));
          return;
        }
        if (pathname === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(renderSitemap(siteUrl));
          return;
        }
        next();
      });
    },
    transformIndexHtml(html, ctx) {
      // In dev, inject route-specific metadata. During the build, the
      // prerender script replaces both markers once SSR HTML is ready.
      if (ctx.server) {
        const requestPath = ctx.path || ctx.originalUrl || '/';
        const head = renderSeoHead(getSeo(requestPath, siteUrl));
        return html
          .replace('<!--app-head-->', head)
          .replace('<!--app-html-->', '');
      }
      return html;
    },
    closeBundle() {
      if (isSsrBuild || !outDir) return;
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'robots.txt'), renderRobots(siteUrl), 'utf8');
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), renderSitemap(siteUrl), 'utf8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const siteUrl = normalizeSiteUrl(resolveSiteUrl(mode));

  return {
    plugins: [react(), tailwindcss(), funngroSeoPlugin(siteUrl)],
    server: {
      port: 5173,
      strictPort: false,
    },
    preview: {
      port: 4173,
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      sourcemap: false,
    },
  };
});
