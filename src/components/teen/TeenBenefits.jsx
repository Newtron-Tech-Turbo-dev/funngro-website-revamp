import {
  BadgeIndianRupee,
  FileCheck2,
  Layers,
  ShieldAlert,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { Reveal } from '../ui/Reveal.jsx';

const BENEFITS = [
  {
    icon: Smartphone,
    title: 'Your phone is your classroom',
    copy: 'Real briefs from real brands, completed from your phone. You learn how work works by doing it — not by watching someone else.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'No joining fee. No investment.',
    copy: 'Funngro has no registration or joining fees. Download the app, sign up and explore the projects that are open to you.',
  },
  {
    icon: Layers,
    title: 'Variety while you figure things out',
    copy: 'Try promotion, content, referrals, surveys, sampling, testing and more across 12+ work categories before deciding what you enjoy.',
  },
  {
    icon: FileCheck2,
    title: 'Clear proof. Clear approvals.',
    copy: 'You know what the brief asks for and what proof to submit. Work is reviewed for approval before any payout is processed.',
  },
  {
    icon: TrendingUp,
    title: 'Grow at your own pace',
    copy: 'Start with accessible tasks like surveys and simple promotion, then take on bigger campaigns and leadership as you complete work.',
  },
];

export function TeenBenefits() {
  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="relative overflow-hidden border-y border-ink/[0.06] bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-peach-100/80 blur-3xl"
      />
      <div className="container-page relative grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
              Why teens stay
            </p>
            <h2
              id="benefits-title"
              className="mt-4 max-w-md text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.5rem] lg:text-[2.9rem]"
            >
              Built to fit your life.{' '}
              <span className="text-leaf-700">Not the other way around.</span>
            </h2>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-muted">
              School, hobbies, exams, time online — Funngro is designed around how young Indians
              actually spend their day.
            </p>

            <div className="mt-7 flex items-start gap-3 rounded-[1.5rem] border border-sun-300/70 bg-sun-100/70 px-5 py-4">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-ink-soft"
                aria-hidden="true"
                strokeWidth={2.2}
              />
              <p className="text-[0.9rem] leading-relaxed text-ink-soft">
                <strong className="font-bold text-ink">An honest note:</strong> there’s no fixed
                income promise. What you earn depends on the projects you complete and get approved.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} y={24}>
          <ul className="divide-y divide-ink/[0.08] overflow-hidden rounded-[2rem] border border-ink/[0.07] bg-white shadow-[0_26px_60px_-44px_rgba(11,31,23,0.4)]">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <li key={benefit.title} className="flex gap-4 p-5 sm:gap-5 sm:p-7">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf-50 text-leaf-700 ring-1 ring-leaf-100">
                    <Icon className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-[1.22rem] font-semibold leading-snug tracking-[-0.025em] text-ink sm:text-[1.32rem]">
                        {benefit.title}
                      </h3>
                      <span className="font-display text-[0.8rem] font-bold text-ink/65">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{benefit.copy}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
