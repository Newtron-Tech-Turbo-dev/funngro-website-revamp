import { ArrowRight, BadgeIndianRupee, FileCheck2, MousePointerClick } from 'lucide-react';
import { TEEN_HOW_STEPS } from '../../data/teen.js';
import { Reveal } from '../ui/Reveal.jsx';
import { SectionIntro } from '../ui/SectionIntro.jsx';

const ICONS = {
  pick: MousePointerClick,
  submit: FileCheck2,
  paid: BadgeIndianRupee,
};

const TONES = [
  'bg-lime-200 text-ink',
  'bg-peach-100 text-ink',
  'bg-leaf-700 text-white',
];

export function TeenHowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative overflow-hidden bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full bg-lime-300/45 blur-3xl"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionIntro
            id="how-it-works-title"
            align="center"
            eyebrow="How it works"
            title={
              <>
                From “I’ll try it” to{' '}
                <span className="text-leaf-700">“I got paid for it.”</span>
              </>
            }
            description="Three simple steps stand between you and your first brand project. No complicated process, no joining fee."
          />
        </Reveal>

        <ol className="relative mt-11 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {TEEN_HOW_STEPS.map((step, index) => {
            const Icon = ICONS[step.icon];
            return (
              <Reveal
                as="li"
                key={step.step}
                delay={index * 0.07}
                y={24}
                className="h-full"
              >
                <article className="card-lift relative flex h-full flex-col rounded-[1.85rem] border border-ink/[0.07] bg-white p-6 shadow-[0_18px_44px_-36px_rgba(11,31,23,0.4)] sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`grid h-[3.25rem] w-[3.25rem] place-items-center rounded-2xl ${TONES[index]}`}
                    >
                      <Icon className="h-[1.4rem] w-[1.4rem]" aria-hidden="true" strokeWidth={2.2} />
                    </span>
                    <span className="font-display text-[2.3rem] font-semibold leading-none tracking-[-0.05em] text-ink/55">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.38rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={0.08} y={20}>
          <div className="mt-6 flex flex-col gap-3 rounded-[1.5rem] border border-ink/[0.06] bg-white/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
            <p className="text-sm leading-relaxed text-muted">
              <strong className="font-bold text-ink">Good to know:</strong> review time varies by
              project. Funngro’s FAQ says most projects are reviewed in under 10 days, and payouts
              go out within 24 hours of approval.
            </p>
            <a
              href="#faq"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-sm font-bold text-leaf-700 ring-1 ring-ink/10 transition-colors duration-200 hover:bg-leaf-50 hover:ring-leaf-300 sm:self-auto"
            >
              Read payout FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
