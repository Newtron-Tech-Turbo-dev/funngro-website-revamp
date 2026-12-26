import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../../lib/cn.js';

/**
 * Accessible accordion. Every answer stays in the DOM (good for crawlers)
 * and expands with a CSS grid-row transition, so it works without JS.
 */
export function Accordion({ items, defaultOpen = 0, idPrefix }) {
  const reactId = useId();
  const baseId = idPrefix || `faq-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={item.question}
            className={cn(
              'rounded-[1.4rem] border transition-[border-color,background-color,box-shadow] duration-200',
              isOpen
                ? 'border-leaf-300 bg-white shadow-[0_18px_44px_-30px_rgba(11,31,23,0.28)]'
                : 'border-ink/[0.08] bg-white/60 hover:border-leaf-200 hover:bg-white',
            )}
          >
            <h3>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex min-h-[4.25rem] w-full items-center justify-between gap-4 rounded-[1.4rem] px-5 py-4 text-left font-display text-[1.04rem] font-semibold leading-snug tracking-[-0.015em] text-ink sm:px-6 sm:text-[1.14rem]"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300',
                    isOpen
                      ? 'rotate-45 border-leaf-700 bg-leaf-700 text-white'
                      : 'border-ink/10 bg-mist text-ink',
                  )}
                >
                  <Plus className="h-4 w-4" strokeWidth={2.4} />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pr-8 text-[0.965rem] leading-relaxed text-muted sm:px-6 sm:pb-6 sm:pr-16 sm:text-[1rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
