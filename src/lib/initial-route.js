/**
 * Normalises the URL before hydration so the client always hydrates against
 * the prerendered document that was actually served:
 *
 *   /                      → /            (dist/index.html)
 *   /teen, /teen/,         → /teen        (dist/teen/index.html or dist/teen.html)
 *   /teen.html, /teen/index.html → /teen
 *   /company, /index.html, any unknown path → /
 *
 * Static hosts already redirect /company and /teen.html (see vercel.json and
 * netlify.toml). This guard covers local `vite preview`, plain static file
 * servers and SPA fallbacks for unknown URLs so React never has to recover
 * from a hydration mismatch caused by a redirecting URL.
 */
export function resolveInitialPath(pathname) {
  if (pathname === '/teen' || pathname === '/teen/' || pathname === '/teen.html' || pathname === '/teen/index.html') {
    return '/teen';
  }
  return '/';
}

export function normalizeInitialLocation() {
  if (typeof window === 'undefined') return;
  const { pathname, search, hash } = window.location;
  const target = resolveInitialPath(pathname);
  if (target !== pathname) {
    window.history.replaceState(null, '', `${target}${search}${hash}`);
  }
}
