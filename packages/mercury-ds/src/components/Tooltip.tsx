import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export interface TooltipProps {
  children?: ReactNode;
  className?: string;
}

/**
 * The inverted tooltip surface. Like `Menu`, it renders in place and owns only
 * the surface — position it with whatever popover primitive your app uses.
 *
 * @example
 * <Tooltip>Balances are hidden until you unlock the session.</Tooltip>
 */
export function Tooltip({ children, className }: TooltipProps) {
  return (
    <span className={cx('mds-tooltip', className)} role="tooltip">
      {children}
    </span>
  );
}
