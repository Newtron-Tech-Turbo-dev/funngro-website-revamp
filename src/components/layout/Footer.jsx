import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '../ui/Logo.jsx';
import {
  CONTACT,
  FOOTER_DISCLAIMER,
  SOCIAL_LINKS,
  STORE_LINKS,
} from '../../data/site.js';

const COMPANY_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'What is Funngro?', href: '#what-is-funngro' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Why Funngro', href: '#features' },
      { label: 'The Shark Tank pitch', href: '#shark-tank' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'For teens', to: '/teen' },
      { label: 'Start a brand conversation', href: '#contact' },
      { label: 'The Teenlancer experience', to: '/teen#why-funngro' },
      { label: 'Teen FAQs', to: '/teen#faq' },
    ],
  },
  {
    title: 'Reach us',
    links: [
      { label: CONTACT.brandEmail, href: CONTACT.brandEmailHref },
      { label: 'Get the app for Android', href: STORE_LINKS.playStore, external: true },
      { label: 'Get the app for iOS', href: STORE_LINKS.appStore, external: true },
    ],
  },
];

const TEEN_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Who is a Teenlancer?', href: '#why-funngro' },
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Projects & skills', href: '#opportunities' },
      { label: 'The Teenlancer path', href: '#path' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Start here',
    links: [
      { label: 'Getting started', href: '#get-started' },
      { label: 'For brands', to: '/' },
      { label: 'How Funngro works for brands', to: '/#how-it-works' },
      { label: 'Brand FAQs', to: '/#faq' },
    ],
  },
  {
    title: 'Reach us',
    links: [
      { label: CONTACT.teenEmail, href: CONTACT.teenEmailHref },
      { label: 'Get the app for Android', href: STORE_LINKS.playStore, external: true },
      { label: 'Get the app for iOS', href: STORE_LINKS.appStore, external: true },
    ],
  },
];

export function Footer({ variant = 'company' }) {
  const isTeen = variant === 'teen';
  const columns = isTeen ? TEEN_COLUMNS : COMPANY_COLUMNS;

  return (
    <footer className="theme-dark relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-leaf-700/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/4 h-[24rem] w-[24rem] rounded-full bg-lime-400/[0.08] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-dot-grid-light pointer-events-none absolute inset-x-0 top-0 h-40 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="container-page relative py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1.95fr] lg:gap-14">
          <div>
            <Logo tone="dark" />
            <p className="mt-5 max-w-sm text-[0.97rem] leading-relaxed text-white/65">
              {isTeen
                ? 'Real brand projects, practical skills and a community that learns by doing. Your first project starts here.'
                : 'Real projects. Real actions. A platform built for India’s youth and the brands that want to earn their attention.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Funngro on ${item.label} (opens in a new tab)`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white/80 transition-colors duration-200 hover:border-lime-300/50 hover:bg-white/10 hover:text-lime-200"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.3} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-white/55">
                  {column.title}
                </p>
                <ul className="mt-3.5 space-y-0.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className="inline-flex min-h-9 items-center py-1 text-[0.9rem] leading-snug text-white/72 transition-colors duration-200 hover:text-lime-200"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          {...(link.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="inline-flex min-h-9 items-center gap-1 py-1 text-[0.9rem] leading-snug text-white/72 transition-colors duration-200 hover:text-lime-200"
                        >
                          {link.label}
                          {link.external ? (
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                              strokeWidth={2.3}
                            />
                          ) : null}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <p className="text-[0.83rem] leading-relaxed text-white/55">
            © 2026 Wishbanc Technologies Private Limited · Brand: Funngro
          </p>
          <p className="max-w-xl text-xs leading-relaxed text-white/55 sm:text-right">
            {FOOTER_DISCLAIMER}
          </p>
        </div>
      </div>
    </footer>
  );
}
