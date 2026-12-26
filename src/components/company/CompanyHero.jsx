import { ArrowRight, BadgeCheck, ShieldCheck, Star } from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { Reveal } from '../ui/Reveal.jsx';
import { CompanyHeroVisual } from '../illustrations/CompanyHeroVisual.jsx';
import { CONTACT } from '../../data/site.js';

export function CompanyHero() {
  return (
    <section aria-labelledby="company-hero-title" className="hero-company relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-stripe-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
      />

      <div className="container-page relative grid items-center gap-10 pb-16 pt-10 sm:gap-12 sm:pt-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
                For brands · India’s youth
              </span>
              <a
                href="#shark-tank"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/75 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.11em] text-ink-soft transition-colors duration-200 hover:border-leaf-300 hover:bg-white"
              >
                <Star className="h-3.5 w-3.5 fill-sun-300 text-ink" aria-hidden="true" />
                Featured on Shark Tank India · S2
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="company-hero-title"
              className="mt-6 text-balance font-display text-[2.65rem] font-bold leading-[0.97] tracking-[-0.05em] text-ink sm:text-[3.6rem] lg:text-[4.35rem] xl:text-[4.9rem]"
            >
              Young India doesn’t just scroll.{' '}
              <span className="relative inline-block whitespace-nowrap text-leaf-700">
                They act.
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
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-[1.04rem] leading-relaxed text-ink-soft sm:text-[1.14rem]">
              Funngro connects brands with <strong className="font-bold text-ink">90 lakh+</strong>{' '}
              registered young Indians who promote, sample, refer, create and share honest feedback —
              turning youth attention into verified action.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={CONTACT.brandEnquiryHref} size="lg" icon={ArrowRight}>
                Plan a brand campaign
              </Button>
              <Button to="/teen" size="lg" variant="secondary" icon={ArrowRight}>
                See the Teenlancer side
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-[0.86rem] font-semibold text-ink-soft">
              {[
                { icon: BadgeCheck, label: '12+ work categories' },
                { icon: ShieldCheck, label: 'Proof reviewed before payout' },
                { icon: Star, label: 'Built for India’s youth' },
              ].map((item) => {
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
          <CompanyHeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
