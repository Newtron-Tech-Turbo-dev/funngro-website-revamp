import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Megaphone,
  Wallet,
} from 'lucide-react';
import { SectionIntro } from '../ui/SectionIntro.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const BRAND_POINTS = [
  'Reach an opted-in audience of young Indians across India',
  'Choose from 12+ work types, from sampling to UGC and surveys',
  'Review submitted proof before work is approved',
];

const TEEN_POINTS = [
  'Pick real brand projects across 12+ work categories',
  'Build practical skills while you complete the work',
  'Get paid via UPI or bank within 24 hours of approval',
];

export function WhatIsFunngro() {
  return (
    <section
      id="what-is-funngro"
      aria-labelledby="what-is-funngro-title"
      className="relative overflow-hidden bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionIntro
            id="what-is-funngro-title"
            eyebrow="What is Funngro?"
            title={
              <>
                One platform.{' '}
                <span className="text-leaf-700">Two sides</span> of the same opportunity.
              </>
            }
            description="Funngro is a two-sided platform for youth-powered brand work. Brands get real actions from an opted-in young audience. Teenlancers get practical projects and a way to earn after approval."
          />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* For brands */}
          <Reveal delay={0.04} y={26}>
            <article className="theme-dark relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-ink p-6 text-white sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-leaf-600/40 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-8 h-48 w-48 rounded-full bg-lime-400/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="bg-dot-grid-light pointer-events-none absolute right-5 top-5 h-28 w-28 opacity-50 [mask-image:radial-gradient(circle,black,transparent_74%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 top-4 font-display text-[5.5rem] font-bold leading-none tracking-[-0.06em] text-white/[0.045]"
              >
                01
              </span>

              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-lime-300">
                  <Megaphone className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.3} />
                  For brands
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime-300 text-ink">
                  <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" strokeWidth={2.2} />
                </span>
              </div>

              <h3 className="relative mt-6 max-w-md text-balance font-display text-[1.7rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.05rem]">
                Turn a brief into real youth action.
              </h3>
              <p className="relative mt-4 max-w-lg text-[0.98rem] leading-relaxed text-white/70">
                Work with young Indians on the things brands actually need — promotion, sampling,
                referrals, content, surveys, app testing and more.
              </p>

              <ul className="relative mt-6 space-y-3">
                {BRAND_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[0.93rem] text-white/82">
                    <CheckCircle2
                      className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-lime-300"
                      aria-hidden="true"
                      strokeWidth={2.3}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 pt-1 lg:mt-auto lg:pt-8">
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold text-ink transition-colors duration-200 hover:bg-lime-300"
                >
                  See how brands work with us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
                </a>
                <span className="text-xs font-semibold text-white/55">
                  90 lakh+ registered users
                </span>
              </div>
            </article>
          </Reveal>

          {/* For Teenlancers */}
          <Reveal delay={0.1} y={26}>
            <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-leaf-200 bg-white p-6 sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-lime-300/60 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="bg-dot-grid pointer-events-none absolute right-5 top-5 h-28 w-28 opacity-45 [mask-image:radial-gradient(circle,black,transparent_74%)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-7 top-4 font-display text-[5.5rem] font-bold leading-none tracking-[-0.06em] text-ink/[0.04]"
              >
                02
              </span>

              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50 px-3.5 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-leaf-700">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.3} />
                  For Teenlancers
                </span>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-700 text-white">
                  <Wallet className="h-5 w-5" aria-hidden="true" strokeWidth={2.2} />
                </span>
              </div>

              <h3 className="relative mt-6 max-w-md text-balance font-display text-[1.7rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.05rem]">
                Turn your time online into real experience.
              </h3>
              <p className="relative mt-4 max-w-lg text-[0.98rem] leading-relaxed text-muted">
                Teenlancers are Funngro’s young earners. Pick projects that suit your interests,
                learn how real work works and earn after your work is approved.
              </p>

              <ul className="relative mt-6 space-y-3">
                {TEEN_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[0.93rem] text-ink-soft">
                    <CheckCircle2
                      className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-leaf-700"
                      aria-hidden="true"
                      strokeWidth={2.3}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 pt-1 lg:mt-auto lg:pt-8">
                <Link
                  to="/teen"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-leaf-900"
                >
                  Explore the Teenlancer experience
                  <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <BadgeCheck className="h-4 w-4 text-leaf-700" aria-hidden="true" />
                  Free to join · No joining fee
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
