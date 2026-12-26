import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn.js';

const BASE =
  'group inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold leading-none tracking-[-0.01em] transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60';

const VARIANTS = {
  primary:
    'bg-leaf-700 text-white shadow-[0_14px_30px_-16px_rgba(25,107,61,0.8)] hover:bg-leaf-800',
  secondary:
    'border border-ink/10 bg-white text-ink shadow-[0_1px_0_rgba(11,31,23,0.03)] hover:border-leaf-300 hover:bg-leaf-50',
  dark: 'bg-ink text-white hover:bg-leaf-900',
  lime: 'bg-lime-400 text-ink shadow-[0_14px_30px_-18px_rgba(11,31,23,0.55)] hover:bg-lime-300',
  outlineLight:
    'border border-white/25 bg-white/[0.06] text-white hover:border-lime-300/70 hover:bg-white/10',
  ghost: 'text-ink hover:bg-ink/[0.06]',
};

const SIZES = {
  sm: 'min-h-10 px-4 py-2.5 text-[0.83rem]',
  md: 'min-h-12 px-5 py-3 text-sm sm:text-[0.95rem]',
  lg: 'min-h-[3.25rem] px-6 py-3.5 text-[0.95rem] sm:text-base',
};

export function Button({
  children,
  href,
  to,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  external = false,
  className,
  ...rest
}) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], className);

  const iconNode = Icon ? (
    <Icon
      aria-hidden="true"
      strokeWidth={2.3}
      className={cn(
        'h-[1.15em] w-[1.15em] shrink-0',
        iconPosition === 'right' && 'transition-transform duration-200 group-hover:translate-x-0.5',
      )}
    />
  ) : null;

  const content = (
    <>
      {iconPosition === 'left' ? iconNode : null}
      <span>{children}</span>
      {iconPosition === 'right' ? iconNode : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
