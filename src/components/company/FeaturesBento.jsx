import {
  Clapperboard,
  Layers,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { SectionIntro } from '../ui/SectionIntro.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const WORK_CHIPS = [
  'Brand promotion',
  'Product sampling',
  'Referral programs',
  'Influencer campaigns',
  'UGC & content',
  'Brand surveys',
  'App testing',
  'Product ideation',
];

const AUDIENCE_CHIPS = [
  '90 lakh+ registered users',
  '5,000+ brands working with users',
  '1,000+ live projects',
];

export function FeaturesBento() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative overflow-hidden bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-lime-300/35 blur-3xl"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionIntro
            id="features-title"
            eyebrow="Features & benefits"
            title={
              <>
                Built for <span className="text-leaf-700">real actions</span>, not just impressions.
              </>
            }
            description="Everything about Funngro is designed around participation: an opted-in youth audience, clear project briefs and verification before payout."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Audience */}
          <Reveal delay={0.04} y={24} className="lg:col-span-7">
            <article className="card-lift flex h-full flex-col rounded-[1.9rem] border border-ink/[0.07] bg-white p-6 shadow-[0_14px_36px_-32px_rgba(11,31,23,0.35)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-700 text-white shadow-[0_12px_26px_-16px_rgba(25,107,61,0.8)]">
                  <UsersRound className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" strokeWidth={2.2} />
                </span>
                <span className="rounded-full bg-leaf-50 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-leaf-700">
                  The audience
                </span>
              </div>

              <h3 className="mt-6 max-w-md text-balance font-display text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[1.7rem]">
                A cohort that’s already opted in.
              </h3>
              <p className="mt-3 max-w-xl text-[0.96rem] leading-relaxed text-muted">
                Funngro’s registered community is 90 lakh+ young Indians, described on its For
                Brands page as aged 14–25. They’re already on the platform to try, share and refer —
                so your campaign starts with interest, not interruption.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {AUDIENCE_CHIPS.map((chip, index) => (
                  <li
                    key={chip}
                    className={
                      index === 0
                        ? 'rounded-full bg-leaf-700 px-3.5 py-2 text-[0.78rem] font-bold text-white'
                        : 'rounded-full border border-ink/[0.08] bg-mist px-3.5 py-2 text-[0.78rem] font-semibold text-ink-soft'
                    }
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-[0.74rem] leading-relaxed text-muted">
                Figures as reported on funngro.com and funngro.com/for-brands in December 2026.
              </p>
            </article>
          </Reveal>

          {/* Built by young India */}
          <Reveal delay={0.09} y={24} className="lg:col-span-5">
            <article className="theme-dark card-lift relative flex h-full flex-col overflow-hidden rounded-[1.9rem] bg-ink p-6 text-white shadow-[0_24px_60px_-36px_rgba(11,31,23,0.55)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-lime-400/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="bg-dot-grid-light pointer-events-none absolute right-5 top-5 h-28 w-28 opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime-300 text-ink">
                  <Sparkles className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.14em] text-lime-300">
                  The difference
                </span>
              </div>

              <h3 className="relative mt-6 max-w-sm text-balance font-display text-[1.45rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[1.7rem]">
                Built by young India, for young India.
              </h3>
              <p className="relative mt-3 text-[0.96rem] leading-relaxed text-white/70">
                Support, QA, content, community and product research are staffed by young Indians
                who started as users. The people building the platform understand the people using
                it.
              </p>

              <div className="relative mt-auto flex items-center gap-3 pt-7">
                <div className="flex -space-x-2.5" aria-hidden="true">
                  {['bg-lime-300 text-ink', 'bg-peach-300 text-ink', 'bg-sky-300 text-ink', 'bg-leaf-300 text-ink'].map(
                    (tone, index) => (
                      <span
                        key={tone}
                        className={`grid h-9 w-9 place-items-center rounded-full border-2 border-ink font-display text-[0.72rem] font-bold ${tone}`}
                      >
                        {['S', 'A', 'R', 'K'][index]}
                      </span>
                    ),
                  )}
                </div>
                <p className="text-[0.8rem] font-semibold leading-snug text-white/65">
                  Teenlancers grow into
                  <br />
                  platform roles
                </p>
              </div>
            </article>
          </Reveal>

          {/* Brief-led creator work */}
          <Reveal delay={0.04} y={24} className="lg:col-span-4">
            <article className="card-lift flex h-full flex-col rounded-[1.9rem] border border-ink/[0.07] bg-white p-6 shadow-[0_14px_36px_-32px_rgba(11,31,23,0.35)] sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach-100 text-ink">
                <Clapperboard className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-display text-[1.32rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                Brief-led creator work
              </h3>
              <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted">
                Micro and nano creators work from briefs that are approved before publishing, so
                your guidelines and messaging stay intact.
              </p>
            </article>
          </Reveal>

          {/* 12+ work types */}
          <Reveal delay={0.08} y={24} className="lg:col-span-4">
            <article className="card-lift relative flex h-full flex-col overflow-hidden rounded-[1.9rem] border border-lime-500/30 bg-lime-200 p-6 shadow-[0_14px_36px_-32px_rgba(11,31,23,0.35)] sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/45 blur-2xl"
              />
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/75 text-ink">
                <Layers className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="relative mt-5 font-display text-[1.32rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                12+ ways to plug in
              </h3>
              <p className="relative mt-2.5 text-[0.94rem] leading-relaxed text-ink-soft">
                Pick the format that fits your goal, not the other way around.
              </p>
              <ul className="relative mt-5 flex flex-wrap gap-1.5">
                {WORK_CHIPS.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-ink/[0.07] bg-white/70 px-2.5 py-1 text-[0.7rem] font-semibold text-ink-soft"
                  >
                    {chip}
                  </li>
                ))}
                <li className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-bold text-lime-300">
                  + 4 more
                </li>
              </ul>
            </article>
          </Reveal>

          {/* Reviewed before payout */}
          <Reveal delay={0.12} y={24} className="lg:col-span-4">
            <article className="card-lift flex h-full flex-col rounded-[1.9rem] border border-ink/[0.07] bg-white p-6 shadow-[0_14px_36px_-32px_rgba(11,31,23,0.35)] sm:p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-ink">
                <ShieldCheck className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
              </span>
              <h3 className="mt-5 font-display text-[1.32rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                Reviewed before payout
              </h3>
              <p className="mt-2.5 text-[0.94rem] leading-relaxed text-muted">
                Teenlancers submit proof for each task. Work is reviewed for approval before any
                payout is processed — so approved actions are what count.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
