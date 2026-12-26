import { ArrowRight, BadgeIndianRupee, Clock3, Wallet } from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { TeenHeroVisual } from '../illustrations/TeenHeroVisual.jsx';

const TRUST = [
  { icon: Wallet, label: 'No joining fee' },
  { icon: Clock3, label: 'Paid within 24 hrs of approval' },
  { icon: BadgeIndianRupee, label: 'UPI or bank payouts' },
];

export function TeenHero() {
  return (
    <section aria-labelledby="teen-hero-title" className="hero-teen relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-stripe-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />

      <div className="container-page relative grid items-center gap-8 pb-16 pt-10 sm:gap-10 sm:pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
                For teens · Become a Teenlancer
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/75 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.11em] text-ink-soft">
                <BadgeIndianRupee className="h-3.5 w-3.5 text-leaf-700" aria-hidden="true" />
                Real brands. Real projects.
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="teen-hero-title"
              className="mt-6 text-balance font-display text-[2.55rem] font-bold leading-[0.98] tracking-[-0.05em] text-ink sm:text-[3.45rem] lg:text-[4.15rem] xl:text-[4.7rem]"
            >
              Earn from{' '}
              <span className="relative inline-block whitespace-nowrap text-leaf-700">
                real brand
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-2.5 w-full text-lime-400 sm:-bottom-3 sm:h-3.5"
                >
                  <path
                    d="M4 8.5C40 3 82 2.5 118 6.2C153 9.8 186 8.2 216 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              projects. Build skills as you go.
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-[1.04rem] leading-relaxed text-ink-soft sm:text-[1.14rem]">
              Funngro gives young Indians real work to learn from — pick a brand project that fits
              your interests, complete it, submit proof and get paid after approval. Joining is
              completely free.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href="#get-started" size="lg" icon={ArrowRight}>
                Get the Funngro app
              </Button>
              <Button href="#how-it-works" size="lg" variant="secondary" icon={ArrowRight}>
                See how it works
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-[0.86rem] font-semibold text-ink-soft">
              {TRUST.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.label} className="inline-flex items-center gap-2">
                    <Icon className="h-4 w-4 text-leaf-700" aria-hidden="true" strokeWidth={2.3} />
                    {item.label}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={28} className="relative z-0">
          <TeenHeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
