import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo } from './metadata.js';
import { applySeoToDocument } from './head.js';

/**
 * Keeps <head> in sync during client-side route changes. The initial HTML
 * for each route is already rendered with its metadata by scripts/prerender.mjs.
 */
export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeoToDocument(getSeo(pathname));
  }, [pathname]);

  return null;
}
