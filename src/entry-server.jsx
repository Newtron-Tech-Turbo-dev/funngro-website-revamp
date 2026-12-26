import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { getSeo } from './seo/metadata.js';
import { SITE_URL } from './config/site.js';

/**
 * Renders a route to static HTML. Called at build time by
 * scripts/prerender.mjs for `/` and `/teen`.
 */
export function render(url, siteUrl = SITE_URL) {
  const seo = getSeo(url, siteUrl);
  const html = renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );

  return { html, seo };
}
