import { Play, Smartphone } from 'lucide-react';
import { STORE_LINKS } from '../../data/site.js';
import { cn } from '../../lib/cn.js';

export function StoreButtons({ tone = 'light', className }) {
  const isDark = tone === 'dark';

  const primary = isDark
    ? 'bg-lime-400 text-ink hover:bg-lime-300'
    : 'bg-ink text-white hover:bg-leaf-900';

  const secondary = isDark
    ? 'border-white/20 bg-white/[0.06] text-white hover:border-lime-300/60 hover:bg-white/10'
    : 'border-ink/10 bg-white text-ink hover:border-leaf-300 hover:bg-leaf-50';

  const base =
    'group inline-flex min-h-[3.5rem] w-full items-center justify-start gap-3 rounded-2xl px-4 py-2.5 pr-6 text-left transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] min-[400px]:w-auto';

  return (
    <div className={cn('flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap', className)}>
      <a
        href={STORE_LINKS.playStore}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play — download Funngro (opens in a new tab)"
        className={cn(base, primary)}
      >
        <span
          aria-hidden="true"
          className={cn(
            'grid h-10 w-10 shrink-0 place-items-center rounded-full',
            isDark ? 'bg-ink text-lime-300' : 'bg-lime-400 text-ink',
          )}
        >
          <Play className="h-4 w-4 fill-current" strokeWidth={2} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[0.64rem] font-bold uppercase tracking-[0.14em] opacity-70">
            Get it on
          </span>{' '}
          <span className="font-display text-[1.05rem] font-bold tracking-[-0.02em]">
            Google Play
          </span>
        </span>
      </a>

      <a
        href={STORE_LINKS.appStore}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store — get Funngro (opens in a new tab)"
        className={cn(base, secondary)}
      >
        <span
          aria-hidden="true"
          className={cn(
            'grid h-10 w-10 shrink-0 place-items-center rounded-full',
            isDark ? 'bg-white/10 text-lime-300' : 'bg-mist text-leaf-700',
          )}
        >
          <Smartphone className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.2} />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-[0.64rem] font-bold uppercase tracking-[0.14em] opacity-70">
            Download on the
          </span>{' '}
          <span className="font-display text-[1.05rem] font-bold tracking-[-0.02em]">
            App Store
          </span>
        </span>
      </a>
    </div>
  );
}
