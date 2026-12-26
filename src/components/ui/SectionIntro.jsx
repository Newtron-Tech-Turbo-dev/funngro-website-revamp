import { cn } from '../../lib/cn.js';

export function SectionIntro({
  id,
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className,
  descriptionClassName,
}) {
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex max-w-3xl flex-col',
        centered ? 'mx-auto items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn('eyebrow', dark && 'eyebrow-dark')}>
          <span
            aria-hidden="true"
            className={cn('h-1.5 w-1.5 rounded-full', dark ? 'bg-lime-300' : 'bg-leaf-600')}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          'mt-4 text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[2.5rem] lg:text-[3rem]',
          dark ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 max-w-2xl text-[1rem] leading-relaxed sm:text-[1.075rem]',
            centered && 'mx-auto',
            dark ? 'text-white/70' : 'text-muted',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
