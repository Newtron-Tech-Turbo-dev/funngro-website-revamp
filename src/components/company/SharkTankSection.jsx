import { ArrowUpRight, BadgeCheck, Play, Tv } from 'lucide-react';
import { SHARK_TANK_VIDEO } from '../../data/site.js';
import { Reveal } from '../ui/Reveal.jsx';

const FACTS = [
  { label: 'The show', value: 'Shark Tank India · Season 2' },
  { label: 'The outcome', value: 'Investment from Amit Jain via SucSEED Indovation' },
  { label: 'The source', value: 'Official Shark Tank India YouTube channel' },
];

export function SharkTankSection() {
  return (
    <section
      id="shark-tank"
      aria-labelledby="shark-tank-title"
      className="relative overflow-hidden border-y border-ink/[0.06] bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute -left-8 top-10 h-40 w-40 opacity-50 [mask-image:radial-gradient(circle,black,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-lime-300/45 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
            As seen on national television
          </p>
          <h2
            id="shark-tank-title"
            className="mt-4 text-balance font-display text-[2.05rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.5rem] lg:text-[3rem]"
          >
            The Funngro pitch.{' '}
            <span className="relative inline-block text-leaf-700">
              In full.
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.28em] -rotate-1 rounded-full bg-lime-300/85"
              />
            </span>
          </h2>
          <p className="mt-4 max-w-lg text-[1rem] leading-relaxed text-muted sm:text-[1.075rem]">
            Funngro’s founders took the platform to Shark Tank India Season 2. Watch the full pitch
            from the official Shark Tank India YouTube channel and see the story behind the
            platform.
          </p>

          <ul className="mt-7 space-y-3">
            {FACTS.map((fact) => (
              <li
                key={fact.label}
                className="flex items-start gap-3 rounded-2xl border border-ink/[0.07] bg-white/75 px-4 py-3"
              >
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf-100 text-leaf-800">
                  {fact.label === 'The show' ? (
                    <Tv className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.3} />
                  ) : (
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.3} />
                  )}
                </span>
                <div>
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.14em] text-muted">
                    {fact.label}
                  </p>
                  <p className="mt-0.5 text-[0.92rem] font-semibold leading-snug text-ink">
                    {fact.value}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} y={26}>
          <div className="rounded-[2rem] border border-ink/[0.08] bg-white p-2.5 shadow-card sm:p-3.5">
            <div className="relative aspect-video w-full overflow-hidden rounded-[1.4rem] bg-ink">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={SHARK_TANK_VIDEO.embedUrl}
                title="Full pitch: Funngro on Shark Tank India Season 2 — official video by Shark Tank India"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col gap-2 px-2 pb-1 pt-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-3">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-leaf-100 text-leaf-800">
                  <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                Full pitch · Shark Tank India Season 2
              </p>
              <a
                href={SHARK_TANK_VIDEO.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full px-3 py-2 text-sm font-bold text-leaf-700 transition-colors hover:bg-leaf-50 hover:text-leaf-900 sm:self-auto"
              >
                Watch on YouTube
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
