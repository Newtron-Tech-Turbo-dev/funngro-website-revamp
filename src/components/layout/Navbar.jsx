import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo.jsx';
import { Button } from '../ui/Button.jsx';
import { cn } from '../../lib/cn.js';

export function Navbar({ nav, variant = 'company' }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef(null);
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Close the menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock the page, trap focus inside the menu, close on Escape and restore focus.
  useEffect(() => {
    if (!open) return undefined;

    const root = document.getElementById('root');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    root?.setAttribute('inert', '');

    const trigger = triggerRef.current;
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll('a[href], button:not([disabled])'),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      root?.removeAttribute('inert');
      if (trigger && document.contains(trigger)) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleAnchorClick = (event, href) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', href);
      }
    }, 90);
  };

  const mobileLinks = [
    ...nav.links,
    { label: nav.routeLink.label, to: nav.routeLink.to, route: true },
  ];

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
          scrolled
            ? 'border-ink/[0.07] bg-white/88 shadow-[0_14px_36px_-28px_rgba(11,31,23,0.45)] backdrop-blur-xl'
            : 'border-transparent bg-white/70 backdrop-blur-md',
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-3 lg:h-[4.75rem]">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-[0.85rem] font-semibold tracking-[-0.005em] text-ink-soft transition-colors duration-200 hover:bg-leaf-50 hover:text-leaf-800 xl:px-3.5 xl:text-[0.885rem]"
              >
                {link.label}
              </a>
            ))}
            <Link
              to={nav.routeLink.to}
              className={cn(
                'ml-1 inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.85rem] font-bold tracking-[-0.005em] transition-colors duration-200 xl:px-3.5 xl:text-[0.885rem]',
                pathname === nav.routeLink.to
                  ? 'bg-leaf-50 text-leaf-800 underline decoration-lime-400 decoration-2 underline-offset-[9px]'
                  : 'text-leaf-700 hover:bg-leaf-50 hover:text-leaf-900',
              )}
            >
              {nav.routeLink.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.4} />
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              href={nav.cta.href}
              size="sm"
              variant={variant === 'teen' ? 'dark' : 'primary'}
              icon={ArrowRight}
              className="hidden px-5 md:inline-flex lg:ml-1"
            >
              {nav.cta.label}
            </Button>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-[0_8px_20px_-14px_rgba(11,31,23,0.4)] transition-colors duration-200 hover:border-leaf-300 hover:bg-leaf-50 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" strokeWidth={2.3} />
            </button>
          </div>
        </div>
      </header>

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <m.div
                  key="mobile-navigation"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="fixed inset-0 z-[70] bg-white lg:hidden"
                >
                  <m.div
                    ref={panelRef}
                    id="mobile-navigation"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Site navigation"
                    initial={reduceMotion ? false : { y: -14 }}
                    animate={{ y: 0 }}
                    exit={reduceMotion ? { y: 0 } : { y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full min-h-0 flex-col"
                    style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
                  >
                    <div className="container-page flex h-[4.5rem] shrink-0 items-center justify-between border-b border-ink/[0.07]">
                      <Logo onClick={closeMenu} />
                      <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                        className="grid h-11 w-11 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-colors duration-200 hover:border-leaf-300 hover:bg-leaf-50"
                      >
                        <X className="h-5 w-5" aria-hidden="true" strokeWidth={2.3} />
                      </button>
                    </div>

                    <nav
                      aria-label="Mobile primary"
                      className="container-page flex min-h-0 flex-1 flex-col overflow-y-auto py-5"
                    >
                      <ul className="space-y-1">
                        {mobileLinks.map((link, index) =>
                          link.route ? (
                            <li key={link.to}>
                              <Link
                                to={link.to}
                                onClick={closeMenu}
                                className="flex min-h-[3.4rem] items-center justify-between gap-3 rounded-2xl bg-leaf-50 px-4 py-3 font-display text-[1.3rem] font-semibold tracking-[-0.025em] text-leaf-800 transition-colors hover:bg-leaf-100"
                              >
                                <span className="flex items-baseline gap-3">
                                  <span className="text-[0.68rem] font-bold tracking-[0.12em] text-leaf-700">
                                    {String(index + 1).padStart(2, '0')}
                                  </span>
                                  {link.label}
                                </span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-leaf-700">
                                  {variant === 'company' ? 'Teen page' : 'Company'}
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                    strokeWidth={2.4}
                                  />
                                </span>
                              </Link>
                            </li>
                          ) : (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                onClick={(event) => handleAnchorClick(event, link.href)}
                                className="flex min-h-[3.4rem] items-center justify-between gap-3 rounded-2xl px-4 py-3 font-display text-[1.3rem] font-semibold tracking-[-0.025em] text-ink transition-colors hover:bg-mist"
                              >
                                <span className="flex items-baseline gap-3">
                                  <span className="text-[0.68rem] font-bold tracking-[0.12em] text-muted">
                                    {String(index + 1).padStart(2, '0')}
                                  </span>
                                  {link.label}
                                </span>
                                <ArrowRight
                                  className="h-4 w-4 shrink-0 text-muted/70"
                                  aria-hidden="true"
                                  strokeWidth={2.2}
                                />
                              </a>
                            </li>
                          ),
                        )}
                      </ul>

                      <div className="mt-5 border-t border-ink/[0.07] pt-5">
                        <Button
                          href={nav.menuCta.href}
                          onClick={(event) => handleAnchorClick(event, nav.menuCta.href)}
                          size="lg"
                          variant={variant === 'teen' ? 'dark' : 'primary'}
                          icon={ArrowRight}
                          className="w-full"
                        >
                          {nav.menuCta.label}
                        </Button>
                        <p className="mt-4 text-center text-sm leading-relaxed text-muted">
                          {variant === 'company'
                            ? 'Brand briefs, teen projects and everything in between.'
                            : 'Free to join. No joining fee. Real brand projects.'}
                        </p>
                      </div>
                    </nav>
                  </m.div>
                </m.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
