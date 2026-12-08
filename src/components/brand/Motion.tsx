import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion, useScroll } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Uncovers its content from left to right, like a sheet being unrolled.
 * The outer element is observed because a fully clipped element never
 * counts as "in view".
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
        animate={inView || reduce ? { clipPath: 'inset(0 0% 0 0)' } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/** A ruled line that draws itself, as on a drawing board. */
export function DrawLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} aria-hidden="true" className={`h-px w-full ${className}`}>
      <motion.div
        className="h-full w-full origin-left bg-graphite"
        initial={reduce ? false : { scaleX: 0 }}
        animate={inView || reduce ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
      />
    </div>
  );
}

/** Reading progress along the bottom edge of the header. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-20 z-40 h-[3px] origin-left bg-terracotta"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
