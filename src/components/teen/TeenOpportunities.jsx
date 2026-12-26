import {
  ArrowRight,
  Clapperboard,
  ClipboardList,
  FlaskConical,
  Megaphone,
  Share2,
  UsersRound,
} from 'lucide-react';
import { TEEN_OPPORTUNITIES } from '../../data/teen.js';
import { Reveal } from '../ui/Reveal.jsx';
import { SectionIntro } from '../ui/SectionIntro.jsx';

const ICONS = {
  promote: Megaphone,
  content: Clapperboard,
  referral: Share2,
  survey: ClipboardList,
  testing: FlaskConical,
  community: UsersRound,
};

const TONES = {
  lime: 'bg-lime-200 text-ink',
  peach: 'bg-peach-100 text-ink',
  sky: 'bg-sky-100 text-ink',
  sun: 'bg-sun-100 text-ink',
  blush: 'bg-blush-100 text-ink',
  mint: 'bg-leaf-100 text-leaf-800',
};

export function TeenOpportunities() {
  return (
    <section
      id="opportunities"
      aria-labelledby="opportunities-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionIntro
            id="opportunities-title"
            eyebrow="Projects & skills"
            title={
              <>
                Try different kinds of work.{' '}
                <span className="text-leaf-700">Find what clicks.</span>
              </>
            }
            description="From your first survey to a campaign you lead — explore projects that match your interests and practise skills you’ll use everywhere."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {TEEN_OPPORTUNITIES.map((item, index) => {
            const Icon = ICONS[item.icon] || SparkleFallback;
            return (
              <Reveal key={item.title} delay={(index % 3) * 0.05} y={24} className="h-full">
                <article className="card-lift flex h-full flex-col rounded-[1.85rem] border border-ink/[0.07] bg-white p-6 shadow-[0_16px_40px_-34px_rgba(11,31,23,0.35)]">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl ${TONES[item.tone] || TONES.mint}`}
                    >
                      <Icon className="h-[1.3rem] w-[1.3rem]" aria-hidden="true" strokeWidth={2.2} />
                    </span>
                    <span className="rounded-full border border-ink/[0.08] bg-mist px-3 py-1.5 text-[0.68rem] font-bold text-ink-soft">
                      Practise: {item.skill}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.32rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08} y={20}>
          <p className="mt-6 flex flex-col items-start gap-2 rounded-[1.4rem] bg-mist px-5 py-4 text-sm leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
            <span>
              <strong className="font-bold text-ink">Project availability changes.</strong> These are
              the kinds of work Funngro lists — open the app to see what’s live right now.
            </span>
            <a
              href="#get-started"
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full text-sm font-bold text-leaf-700 transition-colors hover:text-leaf-900"
            >
              Get the app
              <ArrowRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function SparkleFallback(props) {
  return <Megaphone {...props} />;
}
