import {
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Clapperboard,
  ClipboardList,
  Home,
  Megaphone,
  Rocket,
  Sparkles,
  UserRound,
  Wallet,
} from 'lucide-react';

const PICKS = [
  {
    icon: Megaphone,
    tint: 'bg-lime-200 text-ink',
    title: 'Brand promotion',
    meta: 'Share & talk about brands',
  },
  {
    icon: Clapperboard,
    tint: 'bg-peach-100 text-ink',
    title: 'Content creation',
    meta: 'Reels, posts & photos',
  },
  {
    icon: ClipboardList,
    tint: 'bg-sun-100 text-ink',
    title: 'Surveys & sampling',
    meta: 'Try products, share views',
  },
];

export function TeenHeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[29rem] select-none">
      <div className="relative h-[36.5rem] sm:h-[38rem]">
        {/* Decorative backdrop */}
        <div className="absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-lime-300/75 blur-2xl sm:h-80 sm:w-80" />
        <div className="absolute -bottom-2 left-0 h-48 w-48 rounded-full bg-peach-100 blur-2xl" />
        <div className="bg-dot-grid absolute right-0 top-6 h-32 w-32 opacity-70 [mask-image:linear-gradient(to_bottom_left,black,transparent)]" />
        <div className="absolute -bottom-2 right-4 h-28 w-28 rounded-full border-[12px] border-leaf-200/70 sm:h-36 sm:w-36" />

        {/* Phone */}
        <div className="absolute left-1/2 top-12 z-10 w-[15.25rem] -translate-x-1/2 sm:top-14 sm:w-[16.75rem]">
          <div className="rounded-[2.75rem] border border-white/10 bg-ink p-2 shadow-card">
            <div className="overflow-hidden rounded-[2.3rem] bg-[#f7faf6]">
              {/* Status bar */}
              <div className="flex items-center justify-between px-5 pb-1 pt-3.5">
                <span className="text-[0.68rem] font-bold tracking-[-0.01em] text-ink">9:41</span>
                <span className="h-4 w-16 rounded-full bg-ink" />
                <span className="flex items-center gap-1">
                  <span className="flex items-end gap-[2px]">
                    <span className="h-1.5 w-[2.5px] rounded-sm bg-ink" />
                    <span className="h-2 w-[2.5px] rounded-sm bg-ink" />
                    <span className="h-2.5 w-[2.5px] rounded-sm bg-ink" />
                    <span className="h-3 w-[2.5px] rounded-sm bg-ink" />
                  </span>
                  <span className="ml-0.5 h-2.5 w-4 rounded-[3px] border border-ink/70 p-[1.5px]">
                    <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
                  </span>
                </span>
              </div>

              <div className="px-3.5 pb-3 pt-2">
                {/* App header */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[0.64rem] font-semibold text-muted">Hi there,</p>
                    <p className="font-display text-[1.02rem] font-bold leading-tight tracking-[-0.025em] text-ink">
                      Find your next project
                    </p>
                  </div>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/[0.07] bg-white text-ink shadow-[0_6px_14px_-10px_rgba(11,31,23,0.4)]">
                    <Bell className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                </div>

                {/* Payout card */}
                <div className="relative mt-3.5 overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-leaf-700 via-leaf-800 to-leaf-950 p-3.5 text-white">
                  <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-lime-300/20 blur-xl" />
                  <p className="text-[0.58rem] font-bold uppercase tracking-[0.14em] text-lime-200">
                    Payouts after approval
                  </p>
                  <p className="mt-1 font-display text-[1.25rem] font-semibold leading-none tracking-[-0.03em]">
                    UPI or bank
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <p className="text-[0.63rem] leading-tight text-white/70">
                      Within 24 hours of approval
                    </p>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-lime-300 text-ink">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                  </div>
                </div>

                {/* Project picks */}
                <div className="mt-3.5 flex items-center justify-between">
                  <p className="font-display text-[0.82rem] font-bold tracking-[-0.02em] text-ink">
                    Today’s picks
                  </p>
                  <p className="text-[0.6rem] font-bold text-leaf-700">Explore</p>
                </div>

                <div className="mt-2 space-y-1.5">
                  {PICKS.map((pick) => {
                    const Icon = pick.icon;
                    return (
                      <div
                        key={pick.title}
                        className="flex items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white px-2.5 py-2 shadow-[0_8px_18px_-16px_rgba(11,31,23,0.4)]"
                      >
                        <span
                          className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${pick.tint}`}
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={2.3} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[0.72rem] font-bold leading-tight tracking-[-0.01em] text-ink">
                            {pick.title}
                          </p>
                          <p className="truncate text-[0.6rem] leading-tight text-muted">
                            {pick.meta}
                          </p>
                        </div>
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mist text-ink">
                          <ArrowUpRight className="h-3 w-3" strokeWidth={2.3} />
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom nav */}
                <div className="mt-3.5 flex items-center justify-around rounded-2xl border border-ink/[0.06] bg-white px-3 py-2">
                  <span className="flex flex-col items-center gap-0.5 text-leaf-700">
                    <Home className="h-4 w-4" strokeWidth={2.4} />
                    <span className="h-1 w-1 rounded-full bg-leaf-600" />
                  </span>
                  <Wallet className="h-4 w-4 text-muted/60" strokeWidth={2.2} />
                  <UserRound className="h-4 w-4 text-muted/60" strokeWidth={2.2} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payout floating card */}
        <div className="absolute left-0 top-0 z-20 flex animate-float items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white px-3 py-2.5 shadow-chip sm:left-1 sm:gap-3 sm:px-3.5 sm:py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime-300 text-ink">
            <BadgeCheck className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.4} />
          </span>
          <div>
            <p className="text-[0.76rem] font-bold leading-tight text-ink sm:text-[0.82rem]">
              Payout approved
            </p>
            <p className="text-[0.64rem] leading-tight text-muted">Sent to UPI or bank</p>
          </div>
        </div>

        {/* Growth path chip */}
        <div className="absolute right-0 top-16 z-20 hidden items-center gap-2 rounded-2xl border border-ink/[0.06] bg-ink px-3.5 py-2.5 text-white shadow-chip sm:flex">
          <Rocket className="h-4 w-4 text-lime-300" strokeWidth={2.2} />
          <p className="text-[0.72rem] font-semibold">Start → Grow → Build</p>
        </div>

        {/* Skills floating card */}
        <div className="absolute bottom-0 right-0 z-20 flex animate-float-slow items-center gap-2.5 rounded-2xl border border-ink/[0.06] bg-white px-3 py-2.5 shadow-chip sm:gap-3 sm:px-3.5 sm:py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-peach-100 text-ink">
            <Sparkles className="h-[1.05rem] w-[1.05rem]" strokeWidth={2.3} />
          </span>
          <div>
            <p className="text-[0.76rem] font-bold leading-tight text-ink sm:text-[0.82rem]">
              Skills in practice
            </p>
            <p className="text-[0.64rem] leading-tight text-muted">
              Communication · Creativity · Leadership
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
