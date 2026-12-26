import { SITE_URL, SITE_NAME, LEGAL_NAME } from '../config/site.js';
import { SOCIAL_LINKS, CONTACT, RESEARCH_NOTE } from '../data/site.js';
import { COMPANY_FAQS } from '../data/company.js';
import { TEEN_FAQS } from '../data/teen.js';

const ORGANIZATION_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress:
    '2105 Wing F, Fantacy Land, CTS No 1, Opp Majas Depot, Jogeshwari E, J V Link Road',
  addressLocality: 'Mumbai',
  addressRegion: 'Maharashtra',
  postalCode: '400060',
  addressCountry: 'IN',
};

export function normalizePath(pathname = '/') {
  const clean = (pathname || '/').split(/[?#]/)[0];
  if (clean === '/teen' || clean.startsWith('/teen/')) return '/teen';
  return '/';
}

function buildFaqSchema(faqs, pageUrl, webPageId) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    isPartOf: { '@id': webPageId },
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/**
 * Single source of truth for per-page metadata and JSON-LD.
 * `siteUrl` can be overridden at build time so canonical, Open Graph,
 * sitemap and structured-data URLs all follow VITE_SITE_URL.
 */
export function getSeo(pathname = '/', siteUrl = SITE_URL) {
  const base = siteUrl.replace(/\/+$/, '');
  const path = normalizePath(pathname);
  const isTeen = path === '/teen';
  const pageUrl = isTeen ? `${base}/teen` : `${base}/`;
  const imagePath = isTeen ? '/images/og-teen.jpg' : '/images/og-company.jpg';

  const title = isTeen
    ? 'Funngro for Teens | Earn From Real Brand Projects'
    : 'Funngro for Brands | Real Youth Action, Not Just Reach';

  const description = isTeen
    ? 'Become a Teenlancer with Funngro. Pick real brand projects, build practical skills and get paid via UPI or bank after approval — with zero joining fee.'
    : 'Partner with Funngro to turn young India’s attention into verified brand action — promotion, sampling, referrals, content, surveys and more.';

  const imageAlt = isTeen
    ? 'Funngro for Teens — Earn from real brand projects and build skills as you go.'
    : 'Funngro for Brands — Young India doesn’t just scroll. They act.';

  const organizationId = `${base}/#organization`;
  const websiteId = `${base}/#website`;
  const webPageId = `${pageUrl}#webpage`;

  const organization = {
    '@type': 'Organization',
    '@id': organizationId,
    name: SITE_NAME,
    legalName: LEGAL_NAME,
    url: `${base}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${base}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${base}/icon-512.png`,
    email: CONTACT.brandEmail,
    foundingDate: '2022',
    founder: [
      { '@type': 'Person', name: 'Payal Jain' },
      { '@type': 'Person', name: 'Anik Jain' },
    ],
    address: ORGANIZATION_ADDRESS,
    sameAs: SOCIAL_LINKS.map((item) => item.href),
    description:
      'Funngro connects brands with India’s youth for real projects and actions, and gives young Indians practical work to learn from and earn from.',
  };

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${base}/`,
    name: SITE_NAME,
    inLanguage: 'en-IN',
    publisher: { '@id': organizationId },
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': webPageId,
    url: pageUrl,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${base}${imagePath}`,
      width: 1200,
      height: 630,
      caption: imageAlt,
    },
  };

  const graph = [
    organization,
    website,
    webPage,
    buildFaqSchema(isTeen ? TEEN_FAQS : COMPANY_FAQS, pageUrl, webPageId),
  ];

  if (isTeen) {
    webPage.breadcrumb = { '@id': `${pageUrl}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${base}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'For Teens',
          item: `${base}/teen`,
        },
      ],
    });
  }

  return {
    path,
    title,
    description,
    canonical: pageUrl,
    image: `${base}${imagePath}`,
    imageAlt,
    imageWidth: 1200,
    imageHeight: 630,
    siteName: SITE_NAME,
    locale: 'en_IN',
    twitterSite: '@funngroofficial',
    ogType: 'website',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
    researchNote: RESEARCH_NOTE,
  };
}
