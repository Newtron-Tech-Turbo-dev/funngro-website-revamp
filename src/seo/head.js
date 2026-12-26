const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

function jsonForScript(value) {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Renders all head tags for a page. Used by:
 *  - Vite dev server (injects the current route's head into index.html)
 *  - The prerender script (writes static head tags into dist HTML files)
 */
export function renderSeoHead(seo) {
  const e = escapeHtml;
  const tags = [
    `<title>${e(seo.title)}</title>`,
    `<meta name="description" content="${e(seo.description)}" data-seo="description" />`,
    `<meta name="robots" content="${e(seo.robots)}" data-seo="robots" />`,
    `<link rel="canonical" href="${e(seo.canonical)}" data-seo="canonical" />`,
    `<meta property="og:type" content="${e(seo.ogType)}" data-seo="og:type" />`,
    `<meta property="og:site_name" content="${e(seo.siteName)}" data-seo="og:site_name" />`,
    `<meta property="og:locale" content="${e(seo.locale)}" data-seo="og:locale" />`,
    `<meta property="og:title" content="${e(seo.title)}" data-seo="og:title" />`,
    `<meta property="og:description" content="${e(seo.description)}" data-seo="og:description" />`,
    `<meta property="og:url" content="${e(seo.canonical)}" data-seo="og:url" />`,
    `<meta property="og:image" content="${e(seo.image)}" data-seo="og:image" />`,
    `<meta property="og:image:type" content="image/jpeg" data-seo="og:image:type" />`,
    `<meta property="og:image:width" content="${seo.imageWidth}" data-seo="og:image:width" />`,
    `<meta property="og:image:height" content="${seo.imageHeight}" data-seo="og:image:height" />`,
    `<meta property="og:image:alt" content="${e(seo.imageAlt)}" data-seo="og:image:alt" />`,
    `<meta name="twitter:card" content="summary_large_image" data-seo="twitter:card" />`,
    `<meta name="twitter:site" content="${e(seo.twitterSite)}" data-seo="twitter:site" />`,
    `<meta name="twitter:title" content="${e(seo.title)}" data-seo="twitter:title" />`,
    `<meta name="twitter:description" content="${e(seo.description)}" data-seo="twitter:description" />`,
    `<meta name="twitter:image" content="${e(seo.image)}" data-seo="twitter:image" />`,
    `<meta name="twitter:image:alt" content="${e(seo.imageAlt)}" data-seo="twitter:image:alt" />`,
    `<script type="application/ld+json" data-seo="jsonld">${jsonForScript(seo.jsonLd)}</script>`,
  ];

  return tags.join('\n    ');
}

/**
 * Client-side counterpart: keeps head tags in sync during SPA navigation.
 */
export function applySeoToDocument(seo) {
  if (typeof document === 'undefined') return;
  document.title = seo.title;

  const setMeta = (selector, content) => {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      const isProperty = selector.includes('property=');
      const nameMatch = selector.match(/\[(?:property|name)="([^"]+)"\]/);
      if (isProperty) element.setAttribute('property', nameMatch?.[1] ?? '');
      else element.setAttribute('name', nameMatch?.[1] ?? '');
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', seo.description);
  setMeta('meta[name="robots"]', seo.robots);
  setMeta('meta[property="og:type"]', seo.ogType);
  setMeta('meta[property="og:site_name"]', seo.siteName);
  setMeta('meta[property="og:locale"]', seo.locale);
  setMeta('meta[property="og:title"]', seo.title);
  setMeta('meta[property="og:description"]', seo.description);
  setMeta('meta[property="og:url"]', seo.canonical);
  setMeta('meta[property="og:image"]', seo.image);
  setMeta('meta[property="og:image:type"]', 'image/jpeg');
  setMeta('meta[property="og:image:width"]', String(seo.imageWidth));
  setMeta('meta[property="og:image:height"]', String(seo.imageHeight));
  setMeta('meta[property="og:image:alt"]', seo.imageAlt);
  setMeta('meta[name="twitter:card"]', 'summary_large_image');
  setMeta('meta[name="twitter:site"]', seo.twitterSite);
  setMeta('meta[name="twitter:title"]', seo.title);
  setMeta('meta[name="twitter:description"]', seo.description);
  setMeta('meta[name="twitter:image"]', seo.image);
  setMeta('meta[name="twitter:image:alt"]', seo.imageAlt);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', seo.canonical);

  document.head
    .querySelectorAll('script[type="application/ld+json"][data-seo="jsonld"]')
    .forEach((node) => node.remove());

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo', 'jsonld');
  script.textContent = JSON.stringify(seo.jsonLd);
  document.head.appendChild(script);
}
