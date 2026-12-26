import { useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { cn } from '../../lib/cn.js';

/**
 * Slow, pausable ticker of Funngro's work types.
 * The second list is a visual duplicate hidden from assistive tech.
 */
export function WorkMarquee({
  items = [],
  label = '12+ ways to work with young India',
  ariaLabel = '12+ ways brands work with young India',
  className,
}) {
  const [paused, setPaused] = useState(false);

  const renderList = (duplicate = false) => (
    <ul
      className={cn('marquee-list', duplicate && 'marquee-dup')}
      aria-hidden={duplicate ? 'true' : undefined}
    >
      {items.map((item) => (
        <li key={item} className="marquee-item">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-500" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        'relative border-y border-ink/[0.06] bg-white/85 py-3.5 backdrop-blur-sm',
        className,
      )}
    >
      <div className="container-page flex items-center gap-3 sm:gap-4">
        <p className="hidden shrink-0 items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-leaf-700 xl:flex">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {label}
        </p>

        <div className="marquee-viewport min-w-0 flex-1">
          <div className="marquee-track" style={paused ? { animationPlayState: 'paused' } : undefined}>
            {renderList()}
            {renderList(true)}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Play project ticker' : 'Pause project ticker'}
          aria-pressed={paused}
          className="motion-control grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 bg-white text-ink transition-colors duration-200 hover:border-leaf-300 hover:bg-leaf-50"
        >
          {paused ? (
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
          ) : (
            <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
