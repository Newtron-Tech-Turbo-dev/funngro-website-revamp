import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { StoreButtons } from '../ui/StoreButtons.jsx';
import { Reveal } from '../ui/Reveal.jsx';

export function TeenFinalCta() {
  return (
    <section aria-labelledby="teen-cta-title" className="relative bg-white py-16 sm:py-20 lg:py-24">
      <div className="container-page">
        <Reveal y={26}>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-lime-500/30 bg-gradient-to-br from-lime-200 via-lime-300 to-leaf-100 px-6 py-10 sm:px-10 sm:py-12 lg:rounded-[2.75rem] lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="bg-dot-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_20%_20%,black,transparent_62%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/45 blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-ink-soft">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.3} />
                  Your move
                </p>
                <h2
                  id="teen-cta-title"
                  className="mt-4 max-w-xl text-balance font-display text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[2.8rem] lg:text-[3.3rem]"
                >
                  Your first project starts with{' '}
                  <span className="text-leaf-800">one tap.</span>
                </h2>
                <p className="mt-4 max-w-lg text-[1rem] leading-relaxed text-ink-soft sm:text-[1.06rem]">
                  Download the Funngro app, pick a project and start building real experience. No
                  joining fee. No investment. Just work that counts.
                </p>
              </div>

              <div className="rounded-[1.85rem] border border-ink/[0.08] bg-white/80 p-5 shadow-[0_24px_60px_-40px_rgba(11,31,23,0.45)] backdrop-blur-sm sm:p-6">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-leaf-700">
                  Download the app
                </p>
                <StoreButtons tone="light" className="mt-4" />
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Earnings depend on the projects you complete and get approved, and are not
                  guaranteed.
                </p>
                <div className="mt-5 border-t border-ink/[0.08] pt-4">
                  <Link
                    to="/"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full text-sm font-bold text-leaf-700 transition-colors hover:text-leaf-900"
                  >
                    Here for a brand? See the Company page
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
