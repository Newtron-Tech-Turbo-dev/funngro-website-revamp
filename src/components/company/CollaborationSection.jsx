import { ArrowRight, CheckCircle2, FileCheck2, Send, UsersRound } from 'lucide-react';
import { Reveal } from '../ui/Reveal.jsx';

const STEPS = [
  {
    icon: Send,
    label: 'Brands bring the brief',
    copy: 'A clear goal, a simple brief and the proof you want back — no complicated media plan needed.',
  },
  {
    icon: UsersRound,
    label: 'Teenlancers bring the action',
    copy: 'Opted-in young Indians pick up the project, follow the brief and share it in their own circles.',
  },
  {
    icon: FileCheck2,
    label: 'Proof closes the loop',
    copy: 'Submitted work is reviewed for approval, so brands see what actually happened — not just what was posted.',
  },
];

export function CollaborationSection() {
  return (
    <section
      id="collaborate"
      aria-labelledby="collaborate-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
            How businesses and teens connect
          </p>
          <h2
            id="collaborate-title"
            className="mt-4 max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.5rem] lg:text-[3rem]"
          >
            Two sides of one <span className="text-leaf-700">shared brief.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-muted sm:text-[1.075rem]">
            Funngro works as a loop, not a hand-off. A brand sets the goal, Teenlancers turn it into
            real activity, and verified proof comes back to the brand.
          </p>

          <ol className="mt-8 space-y-4">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.label} className="flex items-start gap-4">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-leaf-50 text-leaf-700 ring-1 ring-leaf-100">
                    <Icon className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
                    <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[0.6rem] font-bold text-lime-300">
                      {index + 1}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-display text-[1.16rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                      {step.label}
                    </h3>
                    <p className="mt-1 text-[0.94rem] leading-relaxed text-muted">{step.copy}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-leaf-700 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-leaf-800"
            >
              Talk about your brief
              <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
            </a>
            <p className="inline-flex items-center gap-2 text-[0.82rem] font-semibold text-ink-soft">
              <CheckCircle2 className="h-4 w-4 text-leaf-700" aria-hidden="true" strokeWidth={2.3} />
              Review happens before payout.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={26}>
          <figure className="relative overflow-hidden rounded-[2.25rem] border border-ink/[0.07] bg-mist p-3 shadow-[0_28px_70px_-46px_rgba(11,31,23,0.35)] sm:p-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-300/60 blur-3xl"
            />
            <img
              src="/images/company-collab.svg"
              alt="Illustration of a brand brief passing from a brand team to three young Funngro Teenlancers, who complete actions and return verified proof through the Funngro app."
              width="640"
              height="520"
              loading="lazy"
              decoding="async"
              className="relative h-auto w-full rounded-[1.6rem]"
            />
            <figcaption className="relative px-2 pb-1 pt-2 text-center text-xs font-semibold text-muted">
              Brand brief → Teenlancer action → Verified proof
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
