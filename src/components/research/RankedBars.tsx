import { motion, useReducedMotion } from 'framer-motion';

export type RankedRow = {
  label: string;
  value: number;
  meta?: string;
};

type RankedBarsProps = {
  rows: RankedRow[];
  max: number;
  from: string;
  to: string;
  showRank?: boolean;
};

/**
 * Accessible ranked bar list. The bars are decorative; every value is also
 * printed as text, so the chart is readable without colour or motion.
 * Bar shapes grow 0 → final width when scrolled into view; the numeric
 * labels are static text and never change. Visitors who prefer reduced
 * motion see the final widths immediately.
 */
export default function RankedBars({ rows, max, from, to, showRank = false }: RankedBarsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <ul className="space-y-3.5">
      {rows.map((row, index) => (
        <li key={row.label} className="group">
          <div className="flex items-baseline justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2">
              {showRank && (
                <span aria-hidden="true" className="w-4 shrink-0 font-mono text-[11px] text-graphite-soft">
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}
              <span className="truncate text-sm text-graphite">{row.label}</span>
            </div>
            <div className="shrink-0 font-mono text-xs tabular-nums text-graphite font-medium">
              {row.value}
              {row.meta && (
                <span className="ml-1.5 font-sans text-[11px] font-normal text-graphite-soft">{row.meta}</span>
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className={`mt-1.5 h-2 overflow-hidden rounded-pill bg-stone/35 ${showRank ? 'ml-6' : ''}`}
          >
            <motion.div
              className="h-full rounded-pill transition-[filter] duration-300 group-hover:brightness-95"
              style={{
                backgroundImage: `linear-gradient(90deg, ${from}, ${to})`,
              }}
              initial={reduceMotion ? false : { width: 0 }}
              whileInView={{ width: `${Math.max((row.value / max) * 100, 3)}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
