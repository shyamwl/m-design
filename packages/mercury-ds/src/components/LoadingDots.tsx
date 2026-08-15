import { cx } from '../lib/cx';

export interface LoadingDotsProps {
  /** Accessible label announced while loading. */
  label?: string;
  className?: string;
}

/**
 * Three 6px brand dots on a staggered opacity pulse — the DS's loading
 * indicator, centred in whatever content area is waiting.
 *
 * @example
 * <LoadingDots label="Loading arrivals" />
 */
export function LoadingDots({ label = 'Loading', className }: LoadingDotsProps) {
  return (
    <span className={cx('mds-dots', className)} role="status" aria-label={label}>
      <span />
      <span />
      <span />
    </span>
  );
}
