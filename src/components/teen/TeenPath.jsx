import { ArrowRight } from 'lucide-react';
import { TEEN_STAGES } from '../../data/teen.js';
import { Reveal } from '../ui/Reveal.jsx';

const ACCENTS = [
  'bg-lime-200 text-ink',
  'bg-peach-100 text-ink',
  'bg-leaf-700 text-white',
];

export function TeenPath() {
  return (
    <section
      id="path"
      aria-labelledby="path-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
              The Teenlancer path
            </p>
            <h2
              id="path-title"
              className="mt-4 max-w-xl text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.5rem] lg:text-[3rem]"
            >
              Start small. Grow your influence.{' '}
              <span className="text-leaf-700">Build something of your own.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-muted sm:text-[1.075rem]">
              Funngro describes a three-stage journey for Teenlancers — from your first projects to
              leading campaigns and teams. What you reach depends on the work you complete.
            </p>

            <div className="relative mt-8">
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-gradient-to-b from-lime-400 via-peach-300 to-leaf-300"
              />
              <ol className="relative space-y-4">
                {TEEN_STAGES.map((stage, index) => (
                  <Reveal
                    as="li"
                    key={stage.stage}
                    delay={index * 0.06}
                    y={20}
                    className="relative flex gap-4 sm:gap-5"
                  >
                    <span
                      className={`relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-[0.95rem] font-bold shadow-[0_10px_22px_-14px_rgba(11,31,23,0.5)] ring-4 ring-white ${ACCENTS[index]}`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 rounded-[1.6rem] border border-ink/[0.07] bg-white p-5 shadow-[0_16px_40px_-36px_rgba(11,31,23,0.4)] sm:p-6">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-leaf-700">
                        {stage.stage}
                      </p>
                      <h3 className="mt-1.5 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                        {stage.title}
                      </h3>
                      <p className="mt-2 text-[0.94rem] leading-relaxed text-muted">
                        {stage.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1} y={26}>
            <figure className="relative overflow-hidden rounded-[2.25rem] border border-ink/[0.07] bg-gradient-to-b from-leaf-50 to-mist p-3 shadow-[0_28px_70px_-46px_rgba(11,31,23,0.35)] sm:p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-300/55 blur-3xl"
              />
              <img
                src="/images/teen-journey.svg"
                alt="Illustration of a Teenlancer climbing three steps labelled Start, Grow and Build, with a flag at the top and a rising growth arrow."
                width="640"
                height="520"
                loading="lazy"
                decoding="async"
                className="relative h-auto w-full rounded-[1.6rem]"
              />
              <figcaption className="relative px-2 pb-1 pt-2 text-center text-xs font-semibold text-muted">
                Start with a first project · Grow your influence · Build with bigger roles
              </figcaption>
            </figure>

            <div className="mt-5 flex flex-col gap-3 rounded-[1.5rem] border border-ink/[0.06] bg-mist px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
              <p className="text-sm leading-relaxed text-muted">
                Ready to take the first step? Your first project is in the app.
              </p>
              <a
                href="#get-started"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white transition-colors duration-200 hover:bg-leaf-900 sm:self-auto"
              >
                Get started
                <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
