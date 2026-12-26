import {
  ArrowRight,
  BadgeCheck,
  MessageSquareText,
  Rocket,
  Target,
} from 'lucide-react';
import { COMPANY_STEPS } from '../../data/company.js';
import { SectionIntro } from '../ui/SectionIntro.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const ICONS = {
  brief: MessageSquareText,
  match: Target,
  action: Rocket,
  review: BadgeCheck,
};

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionIntro
            id="how-it-works-title"
            eyebrow="How it works"
            title={
              <>
                From brief to <span className="text-leaf-700">verified action</span> in four steps.
              </>
            }
            description="A simple engagement model built around your goal — not a one-size-fits-all media plan."
          />
        </Reveal>

        <div className="relative mt-11">
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-[2.65rem] hidden h-px bg-gradient-to-r from-transparent via-leaf-300 to-transparent lg:block"
          />

          <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {COMPANY_STEPS.map((step, index) => {
              const Icon = ICONS[step.icon];
              return (
                <Reveal
                  as="li"
                  key={step.number}
                  delay={index * 0.06}
                  y={22}
                  className="h-full"
                >
                  <div className="group card-lift flex h-full flex-col rounded-[1.75rem] border border-ink/[0.07] bg-white p-5 shadow-[0_14px_36px_-32px_rgba(11,31,23,0.35)] sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-50 text-leaf-700 ring-1 ring-leaf-100 transition-colors duration-300 group-hover:bg-leaf-700 group-hover:text-white">
                        <Icon className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" strokeWidth={2.2} />
                      </span>
                      <span className="font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] text-ink/55">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[1.28rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.93rem] leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-6 flex flex-col gap-3 rounded-[1.5rem] border border-ink/[0.06] bg-mist px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
            <p className="text-sm leading-relaxed text-muted">
              <strong className="font-bold text-ink">Not sure which work type fits?</strong> Start
              with your goal — the Funngro team recommends the cohort and format.
            </p>
            <a
              href="#contact"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full bg-white px-4 py-2.5 text-sm font-bold text-leaf-700 ring-1 ring-ink/10 transition-colors duration-200 hover:bg-leaf-50 hover:ring-leaf-300 sm:self-auto"
            >
              Talk to us
              <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
