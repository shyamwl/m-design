import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../lib/cx';

export type IconButtonShape = 'square' | 'round' | 'tiny';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** `square` 32px/8px radius · `round` 32px circle · `tiny` 24px/4px radius (header chrome). */
  shape?: IconButtonShape;
  /** Required — the button has no visible label. */
  'aria-label': string;
  type?: 'button' | 'submit' | 'reset';
  children?: ReactNode;
}

/**
 * A square, round, or tiny icon-only control. Pass an `<Icon>` as the child;
 * it inherits `currentColor` from the button.
 *
 * @example
 * <IconButton aria-label="Notifications" shape="tiny"><Icon name="bell" /></IconButton>
 */
export function IconButton({
  shape = 'square',
  type = 'button',
  className,
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cx('mds-icon-btn', `mds-icon-btn--${shape}`, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
