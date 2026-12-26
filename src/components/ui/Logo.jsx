import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn.js';

export function Logo({ tone = 'light', className, onClick }) {
  const isDark = tone === 'dark';
  return (
    <Link
      to="/"
      aria-label="Funngro home"
      onClick={onClick}
      className={cn(
        'inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-[3px] focus-visible:outline-offset-4',
        isDark ? 'focus-visible:outline-lime-300' : 'focus-visible:outline-leaf-600',
        className,
      )}
    >
      <img
        src="/brand/funngro-mark.png"
        alt="Funngro logo"
        width="40"
        height="40"
        className="h-9 w-9 rounded-[11px] shadow-[0_6px_16px_-8px_rgba(11,31,23,0.5)] sm:h-10 sm:w-10"
      />
      <span
        className={cn(
          'font-display text-[1.65rem] font-extrabold leading-none tracking-[-0.055em] sm:text-[1.75rem]',
          isDark ? 'text-white' : 'text-ink',
        )}
      >
        funngro
      </span>
    </Link>
  );
}
