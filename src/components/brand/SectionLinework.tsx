import { motion, useReducedMotion } from 'framer-motion';

/**
 * Subtle courtyard-plan divider: thin Ink hairlines — an outer square with an
 * inner courtyard square and axis lines, flanked by long hairlines. Strokes
 * draw themselves once, on scroll into view. Fully opaque at rest; reduced
 * motion renders the final state immediately.
 */
export default function SectionLinework({ className = '' }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  const drawProps = (delay: number) => ({
    initial: reduceMotion ? false : { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.9, delay, ease: 'easeOut' as const },
  });

  return (
    <div aria-hidden="true" className={className}>
      <svg
        viewBox="0 0 320 48"
        fill="none"
        role="presentation"
        className="mx-auto h-12 w-full max-w-xl text-graphite/50"
      >
        <motion.path d="M0 24 H120" stroke="currentColor" strokeWidth="1" {...drawProps(0)} />
        <motion.path d="M200 24 H320" stroke="currentColor" strokeWidth="1" {...drawProps(0)} />
        <motion.path d="M140 4 H180 V44 H140 Z" stroke="currentColor" strokeWidth="1" {...drawProps(0.15)} />
        <motion.path d="M152 16 H168 V32 H152 Z" stroke="currentColor" strokeWidth="1" {...drawProps(0.3)} />
        <motion.path d="M160 4 V44" stroke="currentColor" strokeWidth="1" {...drawProps(0.45)} />
        <motion.path d="M140 24 H180" stroke="currentColor" strokeWidth="1" {...drawProps(0.45)} />
        <motion.circle
          cx="160"
          cy="24"
          r="1.5"
          fill="currentColor"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.6 }}
        />
      </svg>
    </div>
  );
}
