import { Building2, CalendarDays, Info, Sparkles } from 'lucide-react';
import { FUNNGRO_STATS, RESEARCH_NOTE } from '../../data/site.js';
import { Reveal } from '../ui/Reveal.jsx';

const STATS = [
  FUNNGRO_STATS.users,
  FUNNGRO_STATS.brands,
  FUNNGRO_STATS.projects,
  FUNNGRO_STATS.categories,
];

export function CompanyIntro() {
  return (
    <section
      id="company"
      aria-labelledby="company-intro-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
            Who we are
          </p>
          <h2
            id="company-intro-title"
            className="mt-4 max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.5rem] lg:text-[3rem]"
          >
            A youth-first platform, built for brand outcomes.
          </h2>
          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted sm:text-[1.075rem]">
            Funngro is a youth-focused platform from Wishbanc Technologies Private Limited, founded
            in 2022 by Payal Jain and Anik Jain. It connects brands with young Indians for real
            projects — and gives young Indians practical work to learn from and earn from.
          </p>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-muted sm:text-[1.075rem]">
            For brands, Funngro is a flexible partner across 12+ work types: from brand promotion
            and product sampling to UGC, referrals, surveys and app testing. For young Indians, it’s
            a place to pick up real projects, build skills and get paid after approval.
          </p>

          <ul className="mt-7 grid gap-3 text-[0.93rem] text-ink-soft sm:grid-cols-2">
            <li className="flex items-start gap-2.5 rounded-2xl border border-ink/[0.07] bg-mist/70 px-4 py-3">
              <CalendarDays
                className="mt-0.5 h-4 w-4 shrink-0 text-leaf-700"
                aria-hidden="true"
                strokeWidth={2.3}
              />
              <span>
                <strong className="font-bold text-ink">Founded in 2022</strong> by Payal Jain and
                Anik Jain
              </span>
            </li>
            <li className="flex items-start gap-2.5 rounded-2xl border border-ink/[0.07] bg-mist/70 px-4 py-3">
              <Building2
                className="mt-0.5 h-4 w-4 shrink-0 text-leaf-700"
                aria-hidden="true"
                strokeWidth={2.3}
              />
              <span>
                A brand of{' '}
                <strong className="font-bold text-ink">
                  Wishbanc Technologies Private Limited
                </strong>
              </span>
            </li>
          </ul>

          <a
            href="#what-is-funngro"
            className="mt-6 inline-flex min-h-10 items-center gap-2 rounded-full text-[0.92rem] font-bold text-leaf-700 underline decoration-lime-400 decoration-2 underline-offset-[6px] transition-colors hover:text-leaf-900"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" strokeWidth={2.3} />
            New here? Start with what Funngro is
          </a>
        </Reveal>

        <Reveal delay={0.1} y={26}>
          <div className="relative overflow-hidden rounded-[2.25rem] border border-ink/[0.07] bg-mist p-4 sm:p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-300/60 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="bg-dot-grid pointer-events-none absolute bottom-6 left-4 h-24 w-24 opacity-40 [mask-image:radial-gradient(circle,black,transparent_72%)]"
            />

            <dl className="relative grid grid-cols-2 gap-3 sm:gap-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse gap-1.5 rounded-[1.4rem] border border-ink/[0.06] bg-white p-4 shadow-[0_16px_36px_-30px_rgba(11,31,23,0.3)] sm:p-5"
                >
                  <dt className="text-[0.8rem] leading-snug text-muted sm:text-[0.86rem]">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-[2.05rem] font-semibold leading-none tracking-[-0.045em] text-ink sm:text-[2.6rem]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="relative mt-4 flex items-start gap-2 rounded-2xl bg-white/75 px-4 py-3 text-[0.8rem] leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-leaf-700" aria-hidden="true" />
              {RESEARCH_NOTE}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
