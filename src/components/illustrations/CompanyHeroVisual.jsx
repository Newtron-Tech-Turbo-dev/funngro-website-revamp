import {
  BadgeCheck,
  Clapperboard,
  Megaphone,
  PackageCheck,
  Share2,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';

const ACTIONS = [
  {
    icon: PackageCheck,
    tint: 'bg-sun-100 text-ink',
    title: 'Product sampling',
    detail: 'Proof: photo + review',
    status: 'Verified',
    statusTone: 'bg-leaf-50 text-leaf-700',
  },
  {
    icon: Clapperboard,
    tint: 'bg-peach-100 text-ink',
    title: 'Reel for launch',
    detail: 'Brief-led · before publish',
    status: 'In review',
    statusTone: 'bg-sun-100 text-ink-soft',
  },
  {
    icon: Share2,
    tint: 'bg-sky-100 text-ink',
    title: 'Peer referral',
    detail: 'Proof: sign-up link',
    status: 'Verified',
    statusTone: 'bg-leaf-50 text-leaf-700',
  },
];

export function CompanyHeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[35rem] select-none">
      <div className="relative h-[29.5rem] sm:h-[33.5rem]">
        {/* Decorative shapes */}
        <div className="absolute right-0 top-2 h-52 w-52 rounded-full bg-lime-300/70 blur-2xl sm:h-64 sm:w-64" />
        <div className="absolute -bottom-4 left-2 h-44 w-44 rounded-full bg-leaf-200/60 blur-2xl" />
        <div className="bg-dot-grid absolute left-0 top-4 h-28 w-28 opacity-70 [mask-image:linear-gradient(to_bottom_right,black,transparent)]" />
        <div className="absolute -bottom-2 right-2 h-28 w-28 rounded-full border-[12px] border-leaf-200/70 sm:h-36 sm:w-36" />

        {/* Main campaign board */}
        <div className="absolute left-0 top-9 w-[87%] rounded-[1.75rem] border border-ink/[0.07] bg-white p-4 shadow-card sm:left-3 sm:top-11 sm:w-[84%] sm:rounded-[2rem] sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-leaf-100 text-leaf-800">
                <Megaphone className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-[0.92rem] font-bold tracking-[-0.02em] text-ink sm:text-[1rem]">
                  Campaign control room
                </p>
                <p className="text-[0.68rem] font-semibold text-muted">For brands · Youth actions</p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-leaf-50 px-2.5 py-1 text-[0.64rem] font-bold uppercase tracking-[0.1em] text-leaf-700">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-leaf-500 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-leaf-600" />
              </span>
              Live
            </span>
          </div>

          <div className="mt-5">
            <p className="font-display text-[1.65rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-[1.9rem]">
              Try. Share. Refer.
            </p>
            <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted sm:text-[0.82rem]">
              One brief, many real actions from young India.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {['Sampling', 'Content', 'Referrals'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink/[0.08] bg-mist px-2.5 py-1 text-[0.68rem] font-bold text-ink-soft"
              >
                {tag}
              </span>
            ))}
            <span className="rounded-full bg-lime-300 px-2.5 py-1 text-[0.68rem] font-bold text-ink">
              + 9 more
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <div
                  key={action.title}
                  className="flex items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white px-2.5 py-2.5 shadow-[0_10px_22px_-20px_rgba(11,31,23,0.45)] sm:px-3"
                >
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${action.tint}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.78rem] font-bold tracking-[-0.01em] text-ink sm:text-[0.82rem]">
                      {action.title}
                    </p>
                    <p className="truncate text-[0.65rem] text-muted sm:text-[0.68rem]">
                      {action.detail}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[0.61rem] font-bold sm:text-[0.63rem] ${action.statusTone}`}
                  >
                    {action.status === 'Verified' ? (
                      <BadgeCheck className="h-3 w-3" strokeWidth={2.4} />
                    ) : null}
                    {action.status}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-2 border-t border-ink/[0.07] pt-3 text-[0.68rem] font-semibold text-muted sm:text-[0.72rem]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-leaf-700" strokeWidth={2.2} />
            Submissions are reviewed before payout.
          </div>
        </div>

        {/* Floating verification card */}
        <div className="absolute right-0 top-0 z-10 flex animate-float items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white px-3 py-2.5 shadow-chip sm:right-1 sm:top-1 sm:px-3.5 sm:py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-300 text-ink">
            <BadgeCheck className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.4} />
          </span>
          <div>
            <p className="text-[0.76rem] font-bold leading-tight text-ink sm:text-[0.82rem]">
              Action verified
            </p>
            <p className="text-[0.64rem] leading-tight text-muted">Checked against the brief</p>
          </div>
        </div>

        {/* Floating work-types card */}
        <div className="absolute bottom-0 left-2 z-10 flex animate-float-slow items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white px-3 py-2.5 shadow-chip sm:bottom-2 sm:left-6 sm:px-3.5 sm:py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf-700 text-white">
            <UsersRound className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.2} />
          </span>
          <div>
            <p className="font-display text-[1.15rem] font-bold leading-none tracking-[-0.03em] text-ink">
              12+ ways
            </p>
            <p className="mt-1 text-[0.64rem] leading-none text-muted">to work with young India</p>
          </div>
        </div>

        {/* Small sparkle note */}
        <div className="absolute bottom-[8.5rem] right-0 z-10 hidden items-center gap-2 rounded-2xl border border-ink/[0.06] bg-ink px-3.5 py-2.5 text-white shadow-chip sm:flex">
          <Sparkles className="h-4 w-4 text-lime-300" strokeWidth={2.2} />
          <p className="text-[0.72rem] font-semibold">New brief: UGC reel</p>
        </div>
      </div>
    </div>
  );
}
