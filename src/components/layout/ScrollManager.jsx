import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SPA scroll handling:
 *  - route change without hash → top of page
 *  - route change or link with hash → scroll to the matching section
 *    (offset handled by CSS `scroll-margin-top`)
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const first = isFirstRender.current;
    isFirstRender.current = false;

    if (hash) {
      let frameA = 0;
      let frameB = 0;
      frameA = requestAnimationFrame(() => {
        frameB = requestAnimationFrame(() => {
          const id = decodeURIComponent(hash.slice(1));
          const target = document.getElementById(id);
          if (target) {
            target.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        });
      });
      return () => {
        cancelAnimationFrame(frameA);
        cancelAnimationFrame(frameB);
      };
    }

    if (!first) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    return undefined;
  }, [pathname, hash, key]);

  return null;
}
