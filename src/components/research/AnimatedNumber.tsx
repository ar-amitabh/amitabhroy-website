type AnimatedNumberProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

/**
 * Renders the final value immediately on mount. There is deliberately no
 * count-up animation: intermediate values (29, 3.01, 3.93, +21.1%) shown
 * while scrolling were wrong numbers, and a reader must never see them.
 * `duration` is accepted for API compatibility and ignored.
 */
export default function AnimatedNumber({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className,
}: AnimatedNumberProps) {
  return (
    <span className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
