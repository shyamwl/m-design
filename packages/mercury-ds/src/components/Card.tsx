import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export type CardElevation = 'flat' | 'raised' | 'highlighted';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** `flat` is the default — in dark mode elevation reads as the lighter surface plus its border. */
  elevation?: CardElevation;
  /** 20px (`sm`, default) or 24px (`md`) surface inset. */
  padding?: 'sm' | 'md';
  /** Optional heading rendered above the children. */
  title?: ReactNode;
  children?: ReactNode;
}

/**
 * The standard surface: 12px radius on `--ds-background-surface-raised` with a
 * 1px border. Dark mode carries no shadow by design — the lighter surface and
 * the border *are* the elevation. `raised` and `highlighted` add the measured
 * shadow and glow when you need a promo or focal card.
 *
 * @example
 * <Card title="Operating account"><Money cents={2843150} size="md" /></Card>
 */
export function Card({
  elevation = 'flat',
  padding = 'sm',
  title,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cx(
        'mds-card',
        padding === 'md' && 'mds-card--md',
        elevation !== 'flat' && `mds-card--${elevation}`,
        className,
      )}
      {...rest}
    >
      {title ? <div className="mds-card__title">{title}</div> : null}
      {children}
    </div>
  );
}
