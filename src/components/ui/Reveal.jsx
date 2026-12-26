import { m } from 'framer-motion';

/**
 * Subtle slide-up reveal that never hides content before hydration.
 * Only transform is animated (opacity stays 1), so copy stays visible even if
 * JavaScript fails. Reduced-motion preferences are handled globally through
 * <MotionConfig reducedMotion="user"> in App.jsx.
 */
export function Reveal({
  as = 'div',
  children,
  className,
  delay = 0,
  y = 22,
  once = true,
  amount = 0.2,
  ...rest
}) {
  const MotionTag = m[as] || m.div;

  return (
    <MotionTag
      className={className}
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
