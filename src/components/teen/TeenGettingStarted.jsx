import { ArrowUpRight, BadgeCheck, Download, ShieldCheck } from 'lucide-react';
import { TEEN_GETTING_STARTED } from '../../data/teen.js';
import { StoreButtons } from '../ui/StoreButtons.jsx';
import { Reveal } from '../ui/Reveal.jsx';

export function TeenGettingStarted() {
  return (
    <section
      id="get-started"
      aria-labelledby="get-started-title"
      className="theme-dark relative overflow-hidden bg-ink py-16 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-leaf-600/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-96 w-96 rounded-full bg-lime-400/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_62%)]"
      />

      <div className="container-page relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-14">
        <div>
          <Reveal>
            <p className="eyebrow eyebrow-dark">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              Get started
            </p>
            <h2
              id="get-started-title"
              className="mt-4 max-w-xl text-balance font-display text-[2.1rem] font-semibold leading-[1.03] tracking-[-0.04em] text-white sm:text-[2.65rem] lg:text-[3.15rem]"
            >
              Your first project in{' '}
              <span className="text-lime-300">four simple steps.</span>
            </h2>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-white/70 sm:text-[1.075rem]">
              Download the Funngro app, sign up and pick a project that suits you. Joining is free —
              no registration or joining fees, and no investment required.
            </p>
          </Reveal>

          <ol className="mt-9 grid gap-4 sm:grid-cols-2">
            {TEEN_GETTING_STARTED.map((step, index) => (
              <Reveal
                as="li"
                key={step.step}
                delay={index * 0.05}
                y={20}
                className="h-full"
              >
                <div className="flex h-full flex-col rounded-[1.6rem] border border-white/12 bg-white/[0.055] p-5 backdrop-blur-sm sm:p-6">
                  <span className="font-display text-[0.8rem] font-bold uppercase tracking-[0.16em] text-lime-300">
                    Step {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-[1.18rem] font-semibold leading-snug tracking-[-0.02em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-white/65">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.1} y={26}>
          <div className="rounded-[2rem] border border-white/12 bg-white/[0.07] p-5 shadow-[0_36px_80px_-46px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-lime-300 text-ink">
                <Download className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.3} />
              </span>
              <div>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-lime-300">
                  The Funngro app
                </p>
                <p className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.03em] text-white">
                  Download and start exploring
                </p>
              </div>
            </div>

            <p className="mt-4 text-[0.94rem] leading-relaxed text-white/70">
              The app is where live projects, briefs, proof submissions and payouts come together.
              Available on Android and iOS.
            </p>

            <StoreButtons tone="dark" className="mt-6" />

            <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-[0.88rem] text-white/72">
              <li className="flex items-center gap-2.5">
                <BadgeCheck className="h-4 w-4 shrink-0 text-lime-300" aria-hidden="true" />
                Free to download and free to join
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-lime-300" aria-hidden="true" />
                Payouts to UPI or bank within 24 hours of approval
              </li>
            </ul>

            <a
              href="#faq"
              className="mt-6 inline-flex min-h-10 items-center gap-1.5 rounded-full text-sm font-bold text-lime-300 underline decoration-lime-300/40 decoration-2 underline-offset-4 transition-colors hover:text-lime-200"
            >
              Questions before you start? Read the FAQs
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
