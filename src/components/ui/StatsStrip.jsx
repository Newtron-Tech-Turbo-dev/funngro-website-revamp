import { RESEARCH_NOTE } from '../../data/site.js';
import { cn } from '../../lib/cn.js';

export function StatsStrip({ items, className }) {
  return (
    <div className={cn('text-center', className)}>
      <dl className="grid grid-cols-1 divide-y divide-ink/[0.08] overflow-hidden rounded-[1.75rem] border border-ink/[0.08] bg-white shadow-[0_20px_50px_-36px_rgba(11,31,23,0.3)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col-reverse gap-1 px-5 py-6 sm:py-7">
            <dt className="text-sm leading-snug text-muted">{item.label}</dt>
            <dd className="font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] text-ink sm:text-[2.35rem]">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-muted/90">{RESEARCH_NOTE}</p>
    </div>
  );
}
