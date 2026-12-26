import { BriefcaseBusiness, Sparkles, UsersRound, Wallet } from 'lucide-react';
import { FUNNGRO_STATS } from '../../data/site.js';
import { Reveal } from '../ui/Reveal.jsx';
import { SectionIntro } from '../ui/SectionIntro.jsx';
import { StatsStrip } from '../ui/StatsStrip.jsx';

const PILLARS = [
  {
    icon: BriefcaseBusiness,
    tint: 'bg-leaf-50 text-leaf-700 ring-leaf-100',
    title: 'Real projects, not theory',
    copy: 'Work on live brand briefs across promotion, content, referrals, sampling, surveys and more.',
  },
  {
    icon: Sparkles,
    tint: 'bg-peach-100 text-ink ring-peach-100',
    title: 'Skills you actually use',
    copy: 'Every project practises something real — communication, creativity, problem solving and leadership.',
  },
  {
    icon: Wallet,
    tint: 'bg-lime-200 text-ink ring-lime-200',
    title: 'Paid after approval',
    copy: 'Submit your proof, get reviewed and receive your payout by UPI or bank within 24 hours of approval.',
  },
  {
    icon: UsersRound,
    tint: 'bg-sky-100 text-ink ring-sky-100',
    title: 'A community that gets it',
    copy: 'Funngro’s support, QA, content and community teams include young Indians who started as users.',
  },
];

const STATS = [
  FUNNGRO_STATS.users,
  FUNNGRO_STATS.brands,
  FUNNGRO_STATS.projects,
];

export function TeenWhy() {
  return (
    <section
      id="why-funngro"
      aria-labelledby="why-funngro-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal>
          <SectionIntro
            id="why-funngro-title"
            eyebrow="Who is a Teenlancer?"
            title={
              <>
                A Teenlancer is a young Indian{' '}
                <span className="text-leaf-700">learning by doing</span> real work.
              </>
            }
            description="Teenlancers are Funngro’s young earners — students and first-time workers who take on brand projects and build practical skills while they figure out what they enjoy."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={index * 0.05} y={22} className="h-full">
                <article className="card-lift flex h-full flex-col rounded-[1.85rem] border border-ink/[0.07] bg-white p-6 shadow-[0_16px_40px_-34px_rgba(11,31,23,0.35)] sm:p-7">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl ring-1 ${pillar.tint}`}
                  >
                    <Icon className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" strokeWidth={2.2} />
                  </span>
                  <h3 className="mt-5 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{pillar.copy}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.08} y={22} className="mt-8">
          <StatsStrip items={STATS} />
        </Reveal>
      </div>
    </section>
  );
}
