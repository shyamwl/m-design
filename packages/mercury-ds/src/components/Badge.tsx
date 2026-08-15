import type { ReactNode } from 'react';
import { cx } from '../lib/cx';

export type BadgeTone = 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'brand';
/** `status` 20px pill · `role` 10px uppercase · `count` 24px pill · `tag` 18px · `channel` 4px radius. */
export type BadgeVariant = 'status' | 'role' | 'count' | 'tag' | 'channel';

export interface BadgeProps {
  tone?: BadgeTone;
  variant?: BadgeVariant;
  children?: ReactNode;
  className?: string;
}

/**
 * Status pills, role chips, count bubbles and channel tags — the small tinted
 * labels from 04 §Badges. Each tone pairs a translucent background with the
 * matching `magic` text colour, so it stays legible on both themes.
 *
 * @example
 * <Badge tone="success">Completed</Badge>
 * <Badge variant="count">12</Badge>
 */
export function Badge({ tone = 'neutral', variant = 'status', children, className }: BadgeProps) {
  return (
    <span
      className={cx(
        'mds-badge',
        variant === 'status' && `mds-badge--${tone}`,
        variant !== 'status' && `mds-badge--${variant}`,
        className,
      )}
    >
      {children}
    </span>
  );
}
